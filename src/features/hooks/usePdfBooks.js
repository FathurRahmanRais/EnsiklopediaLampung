import { useState, useEffect, useCallback } from 'react';
import { PERPUSTAKAAN_DIGITAL_DATA } from '@/data/ensiklopediaData';
import { savePdfFileToDB, deletePdfFileFromDB } from '@/utils/pdfStorage';

// Base API endpoints (supports Vite proxy, relative path, and direct Laragon Apache)
const API_ENDPOINTS = [
  '/api/books.php',
  'http://localhost/ensiklopedialampung/api/books.php',
  '/api/books'
];

// Helper to make API calls with fallback across candidate endpoints
const callApi = async (path, options = {}) => {
  for (const endpoint of API_ENDPOINTS) {
    try {
      const url = path ? `${endpoint}${path}` : endpoint;
      const res = await fetch(url, options);
      if (res.ok) {
        const json = await res.json();
        return json;
      }
    } catch {
      // Try next endpoint candidate
    }
  }
  return null;
};

// Helper to sort books deterministically by LIFO (Highest numeric ID / latest timestamp first)
const sortBooksLIFO = (bookList) => {
  return [...bookList].sort((a, b) => {
    // 1. Extract numeric ID if format is pdf-X or contrib-pdf-X
    const matchA = String(a.id).match(/\d+/);
    const matchB = String(b.id).match(/\d+/);
    const numA = matchA ? parseInt(matchA[0], 10) : 0;
    const numB = matchB ? parseInt(matchB[0], 10) : 0;

    // If both have valid numeric IDs, sort DESCENDING (e.g. pdf-45 > pdf-44 > ... > pdf-1)
    if (numA !== numB) {
      return numB - numA;
    }

    // 2. Fallback to createdAt timestamp if available
    const timeA = a.createdAt || 0;
    const timeB = b.createdAt || 0;
    if (timeA !== timeB) {
      return timeB - timeA;
    }

    return 0;
  });
};

export const usePdfBooks = () => {
  const [isDbConnected, setIsDbConnected] = useState(false);
  const [loading, setLoading] = useState(false);

  const getDeletedBookIds = () => {
    try {
      const stored = localStorage.getItem('deleted_pdf_book_ids');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error('Failed to parse deleted PDF book IDs:', e);
    }
    return [];
  };

  const getInitialBooks = () => {
    const deletedIds = new Set(getDeletedBookIds());
    let customBooks = [];
    try {
      const stored = localStorage.getItem('pdf_reference_books');
      if (stored) {
        customBooks = JSON.parse(stored);
      }
    } catch (e) {
      console.error('Failed to parse stored PDF books:', e);
    }

    const bookMap = new Map();

    // 1. Initial base dataset (pdf-17 down to pdf-1)
    PERPUSTAKAAN_DIGITAL_DATA.forEach(b => {
      if (!deletedIds.has(b.id)) {
        bookMap.set(b.id, b);
      }
    });

    // 2. Custom books from localStorage (overrides or adds to base)
    if (Array.isArray(customBooks)) {
      customBooks.forEach(b => {
        if (!deletedIds.has(b.id)) {
          bookMap.set(b.id, b);
        }
      });
    }

    // 3. Merged contributor submission PDF files
    try {
      const storedContribs = localStorage.getItem('contributor_articles');
      if (storedContribs) {
        const contribs = JSON.parse(storedContribs);
        if (Array.isArray(contribs)) {
          contribs.forEach(c => {
            if (c.filePdf || c.namaPdf) {
              const contribBookId = `contrib-pdf-${c.id}`;
              if (!deletedIds.has(contribBookId) && !deletedIds.has(c.id) && !bookMap.has(contribBookId)) {
                bookMap.set(contribBookId, {
                  id: contribBookId,
                  judul: c.judul,
                  penulis: c.penulis || 'Kontributor Literasi Lampung',
                  tahun: c.tanggal ? parseInt(c.tanggal.split('-')[0]) || 2026 : 2026,
                  kategori: c.kategori || 'Masyarakat & Adat',
                  penerbit: c.institusi || 'Portal Kontributor Ensiklopedia',
                  ukuran: c.ukuranPdf || '2.5 MB',
                  filePdf: c.filePdf || '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf',
                  ringkasan: c.ringkasan || (c.konten ? c.konten.substring(0, 160) + '...' : 'Dokumen PDF kontribusi komunitas.')
                });
              }
            }
          });
        }
      }
    } catch (e) {
      console.error('Failed to parse contributor articles for PDF books:', e);
    }

    return sortBooksLIFO(Array.from(bookMap.values()));
  };

  const [books, setBooks] = useState(getInitialBooks);

  const saveBooks = useCallback((newBooksList) => {
    const sortedList = sortBooksLIFO(newBooksList);
    try {
      localStorage.setItem('pdf_reference_books', JSON.stringify(sortedList));
    } catch (e) {
      console.warn('localStorage quota hit, saving optimized metadata:', e);
      try {
        const lightweightList = sortedList.map(b => {
          if (b.filePdf && b.filePdf.startsWith('data:')) {
            return { ...b, filePdf: `/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf`, hasIndexedDB: true };
          }
          return b;
        });
        localStorage.setItem('pdf_reference_books', JSON.stringify(lightweightList));
      } catch (innerErr) {
        console.error('Failed to save lightweight PDF list to localStorage:', innerErr);
      }
    }

    setBooks(sortedList);
    window.dispatchEvent(new Event('pdf_books_changed'));
  }, []);

  // Fetch from MySQL Database & Synchronize
  const fetchFromDatabase = useCallback(async () => {
    setLoading(true);
    try {
      const result = await callApi();
      if (result && result.success && Array.isArray(result.data) && result.data.length > 0) {
        setIsDbConnected(true);

        const dbBooks = result.data;
        const dbMap = new Map();
        const deletedIds = new Set(getDeletedBookIds());

        // 1. Add all books from MySQL database
        dbBooks.forEach(b => {
          if (!deletedIds.has(b.id)) {
            dbMap.set(b.id, b);
          }
        });

        // 2. Include any local contributor articles
        try {
          const storedContribs = localStorage.getItem('contributor_articles');
          if (storedContribs) {
            const contribs = JSON.parse(storedContribs);
            if (Array.isArray(contribs)) {
              contribs.forEach(c => {
                if (c.filePdf || c.namaPdf) {
                  const contribBookId = `contrib-pdf-${c.id}`;
                  if (!deletedIds.has(contribBookId) && !deletedIds.has(c.id) && !dbMap.has(contribBookId)) {
                    dbMap.set(contribBookId, {
                      id: contribBookId,
                      judul: c.judul,
                      penulis: c.penulis || 'Kontributor Literasi Lampung',
                      tahun: c.tanggal ? parseInt(c.tanggal.split('-')[0]) || 2026 : 2026,
                      kategori: c.kategori || 'Masyarakat & Adat',
                      penerbit: c.institusi || 'Portal Kontributor Ensiklopedia',
                      ukuran: c.ukuranPdf || '2.5 MB',
                      filePdf: c.filePdf || '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf',
                      ringkasan: c.ringkasan || (c.konten ? c.konten.substring(0, 160) + '...' : 'Dokumen PDF kontribusi komunitas.')
                    });
                  }
                }
              });
            }
          }
        } catch { }

        const mergedList = sortBooksLIFO(Array.from(dbMap.values()));
        saveBooks(mergedList);
      } else {
        setIsDbConnected(false);
      }
    } catch (err) {
      console.warn('Gagal memuat buku dari database MySQL, menggunakan cache lokal:', err);
      setIsDbConnected(false);
    } finally {
      setLoading(false);
    }
  }, [saveBooks]);

  useEffect(() => {
    fetchFromDatabase();

    const handleStorageChange = () => {
      setBooks(getInitialBooks());
    };

    window.addEventListener('pdf_books_changed', handleStorageChange);
    window.addEventListener('contributor_articles_changed', handleStorageChange);
    return () => {
      window.removeEventListener('pdf_books_changed', handleStorageChange);
      window.removeEventListener('contributor_articles_changed', handleStorageChange);
    };
  }, [fetchFromDatabase]);

  const addBook = async (newBook, pdfFileObject = null) => {
    let createdBook = null;

    // 1. Simpan ke Database MySQL melalui API
    try {
      const formData = new FormData();
      formData.append('judul', newBook.judul);
      formData.append('penulis', newBook.penulis || 'Tim Administrasi Ensiklopedia');
      formData.append('tahun', newBook.tahun || new Date().getFullYear());
      formData.append('kategori', newBook.kategori || 'Sejarah & Peninggalan');
      formData.append('penerbit', newBook.penerbit || 'Pustaka Ensiklopedia Lampung Press');
      formData.append('ukuran', newBook.ukuran || '3.5 MB');
      formData.append('ringkasan', newBook.ringkasan || '');

      if (pdfFileObject) {
        formData.append('pdf_file', pdfFileObject);
      } else if (newBook.filePdf) {
        formData.append('filePdf', newBook.filePdf);
      }

      const apiRes = await callApi('', {
        method: 'POST',
        body: formData
      });

      if (apiRes && apiRes.success && apiRes.data) {
        createdBook = apiRes.data;
        setIsDbConnected(true);
      }
    } catch (apiErr) {
      console.warn('Gagal simpan ke database MySQL, menggunakan penyimpanan lokal:', apiErr);
    }

    // Fallback ID jika server offline
    if (!createdBook) {
      const numericIds = books.map(b => {
        const match = String(b.id).match(/\d+/);
        const val = match ? parseInt(match[0], 10) : 0;
        return val < 100000 ? val : 0;
      });
      const maxNum = numericIds.length > 0 ? Math.max(...numericIds) : 45;
      const nextNum = maxNum >= 17 ? maxNum + 1 : 46;
      const bookId = `pdf-${nextNum}`;

      createdBook = {
        id: bookId,
        judul: newBook.judul,
        penulis: newBook.penulis || 'Tim Administrasi Ensiklopedia',
        tahun: newBook.tahun || new Date().getFullYear(),
        kategori: newBook.kategori,
        penerbit: newBook.penerbit || 'Pustaka Ensiklopedia Lampung',
        ukuran: newBook.ukuran || '3.5 MB',
        filePdf: newBook.filePdf || '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf',
        ringkasan: newBook.ringkasan,
        hasIndexedDB: !!(pdfFileObject || (newBook.filePdf && newBook.filePdf.startsWith('data:'))),
        createdAt: Date.now()
      };
    }

    // Simpan berkas ke IndexedDB browser
    if (pdfFileObject) {
      await savePdfFileToDB(createdBook.id, pdfFileObject);
    } else if (newBook.filePdf && newBook.filePdf.startsWith('data:')) {
      await savePdfFileToDB(createdBook.id, newBook.filePdf);
    }

    const updated = sortBooksLIFO([createdBook, ...books.filter(b => b.id !== createdBook.id)]);
    saveBooks(updated);
    return createdBook;
  };

  const updateBook = async (id, updatedFields, pdfFileObject = null) => {
    // 1. Perbarui di Database MySQL melalui API
    try {
      const formData = new FormData();
      formData.append('_method', 'PUT');
      formData.append('action', 'update');
      formData.append('id', id);
      formData.append('judul', updatedFields.judul);
      formData.append('penulis', updatedFields.penulis);
      formData.append('tahun', updatedFields.tahun);
      formData.append('kategori', updatedFields.kategori);
      formData.append('penerbit', updatedFields.penerbit);
      formData.append('ukuran', updatedFields.ukuran);
      formData.append('ringkasan', updatedFields.ringkasan);

      if (pdfFileObject) {
        formData.append('pdf_file', pdfFileObject);
      } else if (updatedFields.filePdf) {
        formData.append('filePdf', updatedFields.filePdf);
      }

      const apiRes = await callApi('', {
        method: 'POST',
        body: formData
      });

      if (apiRes && apiRes.success) {
        setIsDbConnected(true);
      }
    } catch (apiErr) {
      console.warn('Gagal perbarui di database MySQL, memperbarui secara lokal:', apiErr);
    }

    if (pdfFileObject) {
      await savePdfFileToDB(id, pdfFileObject);
    } else if (updatedFields.filePdf && updatedFields.filePdf.startsWith('data:')) {
      await savePdfFileToDB(id, updatedFields.filePdf);
    }

    const updated = books.map(book => {
      if (book.id === id) {
        return {
          ...book,
          ...updatedFields,
          hasIndexedDB: pdfFileObject || (updatedFields.filePdf && updatedFields.filePdf.startsWith('data:')) ? true : book.hasIndexedDB
        };
      }
      return book;
    });
    saveBooks(updated);
  };

  const deleteBook = async (id) => {
    // 1. Hapus dari Database MySQL melalui API
    try {
      const formData = new FormData();
      formData.append('_method', 'DELETE');
      formData.append('action', 'delete');
      formData.append('id', id);

      const apiRes = await callApi(`?id=${encodeURIComponent(id)}`, {
        method: 'POST',
        body: formData
      });

      if (apiRes && apiRes.success) {
        setIsDbConnected(true);
      }
    } catch (apiErr) {
      console.warn('Gagal hapus dari database MySQL, menghapus secara lokal:', apiErr);
    }

    await deletePdfFileFromDB(id);
    const deletedIds = getDeletedBookIds();
    if (!deletedIds.includes(id)) {
      deletedIds.push(id);
      try {
        localStorage.setItem('deleted_pdf_book_ids', JSON.stringify(deletedIds));
      } catch (e) { }
    }
    const updated = books.filter(book => book.id !== id);
    saveBooks(updated);
  };

  return {
    books,
    addBook,
    updateBook,
    deleteBook,
    syncWithDatabase: fetchFromDatabase,
    isDbConnected,
    loading
  };
};

export default usePdfBooks;

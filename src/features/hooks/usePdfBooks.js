import { useState, useEffect } from 'react';
import { PERPUSTAKAAN_DIGITAL_DATA } from '@/data/ensiklopediaData';
import { savePdfFileToDB, deletePdfFileFromDB } from '@/utils/pdfStorage';

// Helper to sort books deterministically by LIFO (Highest numeric ID / latest timestamp first)
const sortBooksLIFO = (bookList) => {
  return [...bookList].sort((a, b) => {
    // 1. Extract numeric ID if format is pdf-X or contrib-pdf-X
    const matchA = String(a.id).match(/\d+/);
    const matchB = String(b.id).match(/\d+/);
    const numA = matchA ? parseInt(matchA[0], 10) : 0;
    const numB = matchB ? parseInt(matchB[0], 10) : 0;

    // If both have valid numeric IDs, sort DESCENDING (e.g. pdf-18 > pdf-17 > pdf-16 ...)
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

  useEffect(() => {
    const handleStorageChange = () => {
      setBooks(getInitialBooks());
    };

    window.addEventListener('pdf_books_changed', handleStorageChange);
    window.addEventListener('contributor_articles_changed', handleStorageChange);
    return () => {
      window.removeEventListener('pdf_books_changed', handleStorageChange);
      window.removeEventListener('contributor_articles_changed', handleStorageChange);
    };
  }, []);

  const saveBooks = (newBooksList) => {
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
  };

  const addBook = async (newBook, pdfFileObject = null) => {
    // Generate sequential ID: find highest numeric ID in current catalog (e.g. pdf-17 -> next is pdf-18)
    const numericIds = books.map(b => {
      const match = String(b.id).match(/\d+/);
      const val = match ? parseInt(match[0], 10) : 0;
      // Filter out raw timestamp IDs > 100000 for sequential numbering
      return val < 100000 ? val : 0;
    });
    const maxNum = numericIds.length > 0 ? Math.max(...numericIds) : 17;
    const nextNum = maxNum >= 17 ? maxNum + 1 : 18;
    const bookId = `pdf-${nextNum}`;

    if (pdfFileObject) {
      await savePdfFileToDB(bookId, pdfFileObject);
    } else if (newBook.filePdf && newBook.filePdf.startsWith('data:')) {
      await savePdfFileToDB(bookId, newBook.filePdf);
    }

    const createdBook = {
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

    const updated = sortBooksLIFO([createdBook, ...books]);
    saveBooks(updated);
    return createdBook;
  };

  const updateBook = async (id, updatedFields, pdfFileObject = null) => {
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
    deleteBook
  };
};

export default usePdfBooks;

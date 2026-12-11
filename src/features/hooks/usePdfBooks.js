import { useState, useEffect, useCallback } from 'react';
import { PERPUSTAKAAN_DIGITAL_DATA } from '@/data/ensiklopediaData';
import {
  savePdfFileToDB,
  getPdfFileFromDB,
  findPdfFileInDB,
  deletePdfFileFromDB,
  dataURLtoBlob
} from '@/utils/pdfStorage';

// Storage keys
const STORAGE_BOOKS_KEY = 'pdf_reference_books';
const STORAGE_SYNCED_FLAG = 'pdf_books_db_synced';
const STORAGE_PENDING_OPS_KEY = 'pdf_books_pending_ops';
const LEGACY_DELETED_IDS_KEY = 'deleted_pdf_book_ids';

// Base API endpoints (supports Vite proxy, relative path, and direct Laragon Apache)
const API_ENDPOINTS = [
  '/api/books.php',
  'http://localhost/ensiklopedialampung/api/books.php',
  '/api/books'
];

// Deduplicate concurrent DB fetches when multiple components mount usePdfBooks simultaneously
let activeSyncPromise = null;
let sharedDbConnected = false;
let sharedActiveDatabase = '';

/**
 * Helper to call the PHP REST API with structured error reporting across candidate endpoints.
 * Stops immediately on HTTP 4xx client validation errors instead of masking them.
 */
const callApi = async (path = '', options = {}) => {
  let lastError = 'Server API / Apache tidak dapat dihubungi.';

  for (const endpoint of API_ENDPOINTS) {
    try {
      const url = path ? `${endpoint}${path}` : endpoint;
      const res = await fetch(url, options);

      let json = null;
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        json = await res.json();
      } else {
        const text = await res.text();
        try {
          json = JSON.parse(text);
        } catch {
          json = null;
        }
      }

      if (res.ok && json && typeof json.success === 'boolean') {
        return { ok: true, status: res.status, data: json, error: null };
      }

      // If API explicitly returned a JSON 4xx validation error, stop trying fallbacks
      if (res.status >= 400 && res.status < 500 && json && json.message) {
        return { ok: false, status: res.status, data: json, error: json.message, isValidationError: true };
      }

      if (json && json.message) {
        lastError = json.message;
      } else {
        lastError = `HTTP ${res.status} dari ${endpoint}`;
      }
    } catch (err) {
      lastError = err?.message || 'Gagal terhubung ke server API.';
    }
  }

  return { ok: false, status: 0, data: null, error: lastError, isValidationError: false };
};

// Deterministic LIFO sort (highest numeric ID first, e.g. pdf-46 > pdf-45 > ... > pdf-1)
const sortBooksLIFO = (bookList) => {
  return [...bookList].sort((a, b) => {
    const matchA = String(a?.id || '').match(/\d+/);
    const matchB = String(b?.id || '').match(/\d+/);
    const numA = matchA ? parseInt(matchA[0], 10) : 0;
    const numB = matchB ? parseInt(matchB[0], 10) : 0;

    if (numA !== numB) {
      return numB - numA;
    }

    const timeA = a?.createdAt || 0;
    const timeB = b?.createdAt || 0;
    if (timeA !== timeB) {
      return timeB - timeA;
    }

    return String(b?.id || '').localeCompare(String(a?.id || ''));
  });
};

// Pending offline operations queue helpers
const getPendingOps = () => {
  try {
    const raw = localStorage.getItem(STORAGE_PENDING_OPS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.error('Failed to read pending PDF ops:', e);
  }
  return [];
};

const savePendingOps = (ops) => {
  try {
    localStorage.setItem(STORAGE_PENDING_OPS_KEY, JSON.stringify(ops));
  } catch (e) {
    console.warn('Failed to save pending PDF ops:', e);
  }
};

const queuePendingOp = (newOp) => {
  const ops = getPendingOps();
  if (newOp.type === 'delete') {
    // If the book was added offline and never synced yet, just cancel the pending add/update
    const wasUnsyncedAdd = ops.some(o => o.id === newOp.id && o.type === 'add');
    const filtered = ops.filter(o => o.id !== newOp.id);
    if (!wasUnsyncedAdd) {
      filtered.push(newOp);
    }
    savePendingOps(filtered);
    return filtered;
  }

  // Merge add/update for the same ID
  const existingIdx = ops.findIndex(o => o.id === newOp.id);
  if (existingIdx >= 0) {
    const existing = ops[existingIdx];
    ops[existingIdx] = {
      ...existing,
      type: existing.type === 'add' ? 'add' : newOp.type,
      book: { ...(existing.book || {}), ...(newOp.book || {}) }
    };
  } else {
    ops.push(newOp);
  }
  savePendingOps(ops);
  return ops;
};

// Convert Blob/DataURL from IndexedDB into a proper File for FormData upload
const preparePdfBlobForUpload = (blobOrDataUrl, judul) => {
  if (!blobOrDataUrl) return null;
  const safeName = (judul || 'dokumen')
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .replace(/_+/g, '_')
    .slice(0, 60) + '.pdf';

  if (blobOrDataUrl instanceof File) {
    return blobOrDataUrl;
  }
  if (blobOrDataUrl instanceof Blob) {
    return new File([blobOrDataUrl], safeName, { type: 'application/pdf' });
  }
  if (typeof blobOrDataUrl === 'string' && blobOrDataUrl.startsWith('data:')) {
    const converted = dataURLtoBlob(blobOrDataUrl);
    if (converted) {
      return new File([converted], safeName, { type: 'application/pdf' });
    }
  }
  return null;
};

// Build FormData payload cleanly (never sending huge Base64 strings if a File is attached)
const buildBookFormData = (bookData, pdfFileObject = null, extraFields = {}) => {
  const formData = new FormData();
  Object.entries(extraFields).forEach(([k, v]) => {
    if (v !== undefined && v !== null) formData.append(k, String(v));
  });

  formData.append('judul', bookData.judul || '');
  formData.append('penulis', bookData.penulis || 'Tim Administrasi Ensiklopedia');
  formData.append('tahun', String(bookData.tahun || new Date().getFullYear()));
  formData.append('kategori', bookData.kategori || 'Sejarah & Peninggalan');
  formData.append('penerbit', bookData.penerbit || 'Pustaka Ensiklopedia Lampung Press');
  formData.append('ukuran', bookData.ukuran || '3.5 MB');
  formData.append('ringkasan', bookData.ringkasan || '');

  if (pdfFileObject) {
    formData.append('pdf_file', pdfFileObject);
  } else if (bookData.filePdf && !String(bookData.filePdf).startsWith('data:')) {
    formData.append('filePdf', bookData.filePdf);
  }

  return formData;
};

// Read cached books from localStorage without resurrecting deleted DB rows
const readBooksFromStorage = () => {
  let storedBooks = null;
  try {
    const raw = localStorage.getItem(STORAGE_BOOKS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        storedBooks = parsed;
      }
    }
  } catch (e) {
    console.error('Failed to parse stored PDF books:', e);
  }

  const isSyncedWithDb = localStorage.getItem(STORAGE_SYNCED_FLAG) === '1';

  // Once synced with MySQL, localStorage holds the exact authoritative DB snapshot (+ pending offline edits)
  if (isSyncedWithDb && storedBooks !== null) {
    return sortBooksLIFO(storedBooks);
  }

  // Fallback only when database has never been reached yet
  const bookMap = new Map();
  PERPUSTAKAAN_DIGITAL_DATA.forEach(b => bookMap.set(b.id, b));
  if (Array.isArray(storedBooks)) {
    storedBooks.forEach(b => {
      if (b && b.id) bookMap.set(b.id, b);
    });
  }

  return sortBooksLIFO(Array.from(bookMap.values()));
};

const writeBooksToStorage = (newBooksList, markDbSynced = null) => {
  const sortedList = sortBooksLIFO(newBooksList);

  // Strip any accidental huge Base64 Data URLs before saving to localStorage
  const sanitizedList = sortedList.map(b => {
    if (b.filePdf && String(b.filePdf).startsWith('data:')) {
      return {
        ...b,
        filePdf: `/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf`,
        hasIndexedDB: true
      };
    }
    return b;
  });

  try {
    localStorage.setItem(STORAGE_BOOKS_KEY, JSON.stringify(sanitizedList));
    if (markDbSynced === true) {
      localStorage.setItem(STORAGE_SYNCED_FLAG, '1');
      // Remove legacy delete blocklist so reused MySQL IDs are never hidden
      localStorage.removeItem(LEGACY_DELETED_IDS_KEY);
    }
  } catch (e) {
    console.warn('localStorage quota warning while caching PDF books:', e);
  }

  window.dispatchEvent(new Event('pdf_books_changed'));
  return sanitizedList;
};

/**
 * Shared two-way synchronization routine:
 * 1. Push any queued offline adds/updates/deletes (with real PDF Blobs from IndexedDB) to MySQL.
 * 2. Detect & push any pre-existing local-only books (uploaded before this fix) that aren't in MySQL yet.
 * 3. Heal any MySQL book whose file_pdf does not exist on disk if the browser's IndexedDB has the real PDF Blob.
 * 4. Fetch the final authoritative list from MySQL so Perpustakaan Digital matches the database 1:1.
 */
const runDatabaseSync = async () => {
  const initialRes = await callApi();
  if (!initialRes.ok || !initialRes.data || !initialRes.data.success || !Array.isArray(initialRes.data.data)) {
    sharedDbConnected = false;
    return {
      connected: false,
      books: readBooksFromStorage(),
      pendingCount: getPendingOps().length,
      error: initialRes.error
    };
  }

  sharedDbConnected = true;
  sharedActiveDatabase = initialRes.data.database || '';

  let dbBooks = initialRes.data.data;
  const dbIdSet = new Set(dbBooks.map(b => b.id));
  let didMutateServer = false;

  // Step 1: Replay queued offline operations
  const pendingOps = getPendingOps();
  if (pendingOps.length > 0) {
    const remainingOps = [];
    for (const op of pendingOps) {
      try {
        if (op.type === 'delete') {
          const delForm = new FormData();
          delForm.append('_method', 'DELETE');
          delForm.append('action', 'delete');
          delForm.append('id', op.id);
          const delRes = await callApi(`?id=${encodeURIComponent(op.id)}`, {
            method: 'POST',
            body: delForm
          });
          if (delRes.ok && delRes.data?.success) {
            await deletePdfFileFromDB(op.id);
            didMutateServer = true;
          } else {
            remainingOps.push(op);
          }
        } else if ((op.type === 'add' || op.type === 'update') && op.book) {
          const blob = await getPdfFileFromDB(op.id);
          const fileObj = preparePdfBlobForUpload(blob, op.book.judul);
          const extra = op.type === 'update'
            ? { _method: 'PUT', action: 'update', id: op.id }
            : (op.id && !op.isTempOfflineId ? { id: op.id } : {});
          const fd = buildBookFormData(op.book, fileObj, extra);
          const pushRes = await callApi('', { method: 'POST', body: fd });
          if (pushRes.ok && pushRes.data?.success) {
            if (pushRes.data.data?.fileExistsOnServer) {
              await deletePdfFileFromDB(op.id);
            }
            didMutateServer = true;
          } else {
            remainingOps.push(op);
          }
        }
      } catch {
        remainingOps.push(op);
      }
    }
    savePendingOps(remainingOps);
  }

  // Step 2: Rescue pre-existing local-only books uploaded before this fix (not in MySQL & not static base)
  try {
    const baseIds = new Set(PERPUSTAKAAN_DIGITAL_DATA.map(b => b.id));
    const localCached = JSON.parse(localStorage.getItem(STORAGE_BOOKS_KEY) || '[]');
    if (Array.isArray(localCached)) {
      for (const localBook of localCached) {
        if (!localBook || !localBook.id || !localBook.judul) continue;
        if (String(localBook.id).startsWith('contrib-pdf-')) continue;
        if (dbIdSet.has(localBook.id) || baseIds.has(localBook.id)) continue;

        // Only auto-push if it has a local IndexedDB blob or was explicitly marked pendingSync
        const localBlob = await getPdfFileFromDB(localBook.id);
        if (localBlob || localBook.pendingSync) {
          const fileObj = preparePdfBlobForUpload(localBlob, localBook.judul);
          const fd = buildBookFormData(localBook, fileObj, {});
          const pushRes = await callApi('', { method: 'POST', body: fd });
          if (pushRes.ok && pushRes.data?.success) {
            if (pushRes.data.data?.fileExistsOnServer) {
              await deletePdfFileFromDB(localBook.id);
            }
            didMutateServer = true;
          }
        }
      }
    }
  } catch (e) {
    console.warn('Error checking pre-existing local uploads:', e);
  }

  // Step 3: Heal MySQL rows whose PDF file does not exist on server disk but DOES exist in IndexedDB
  for (const book of dbBooks) {
    if (!book.fileExistsOnServer) {
      try {
        const localBlob = await findPdfFileInDB(book);
        if (localBlob) {
          const fileObj = preparePdfBlobForUpload(localBlob, book.judul);
          if (fileObj) {
            const fd = buildBookFormData(book, fileObj, {
              _method: 'PUT',
              action: 'update',
              id: book.id
            });
            const healRes = await callApi('', { method: 'POST', body: fd });
            if (healRes.ok && healRes.data?.success && healRes.data.data?.fileExistsOnServer) {
              await deletePdfFileFromDB(book.id);
              didMutateServer = true;
            }
          }
        }
      } catch {
        // Ignore single-item heal failure
      }
    }
  }

  // Step 4: Re-fetch authoritative snapshot if we pushed/healed anything
  if (didMutateServer) {
    const refreshed = await callApi();
    if (refreshed.ok && refreshed.data?.success && Array.isArray(refreshed.data.data)) {
      dbBooks = refreshed.data.data;
    }
  }

  const finalBooks = writeBooksToStorage(dbBooks, true);
  return {
    connected: true,
    database: sharedActiveDatabase,
    books: finalBooks,
    pendingCount: getPendingOps().length,
    error: null
  };
};

export const usePdfBooks = () => {
  const [books, setBooks] = useState(readBooksFromStorage);
  const [isDbConnected, setIsDbConnected] = useState(sharedDbConnected);
  const [activeDatabase, setActiveDatabase] = useState(sharedActiveDatabase);
  const [pendingCount, setPendingCount] = useState(() => getPendingOps().length);
  const [loading, setLoading] = useState(false);

  const fetchFromDatabase = useCallback(async () => {
    setLoading(true);
    try {
      if (!activeSyncPromise) {
        activeSyncPromise = runDatabaseSync().finally(() => {
          activeSyncPromise = null;
        });
      }
      const syncResult = await activeSyncPromise;
      setIsDbConnected(syncResult.connected);
      if (syncResult.database) setActiveDatabase(syncResult.database);
      setPendingCount(syncResult.pendingCount);
      setBooks(syncResult.books);
      return syncResult;
    } catch (err) {
      console.warn('Gagal menyinkronkan buku dengan database MySQL:', err);
      setIsDbConnected(false);
      return { connected: false, books: readBooksFromStorage(), error: err?.message };
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFromDatabase();

    const handleStorageChange = () => {
      setBooks(readBooksFromStorage());
      setIsDbConnected(sharedDbConnected);
      setActiveDatabase(sharedActiveDatabase);
      setPendingCount(getPendingOps().length);
    };

    window.addEventListener('pdf_books_changed', handleStorageChange);
    return () => {
      window.removeEventListener('pdf_books_changed', handleStorageChange);
    };
  }, [fetchFromDatabase]);

  const addBook = async (newBook, pdfFileObject = null) => {
    const formData = buildBookFormData(newBook, pdfFileObject);
    const apiRes = await callApi('', {
      method: 'POST',
      body: formData
    });

    // Validation error from server (e.g. non-PDF or upload failed): surface error immediately
    if (!apiRes.ok && apiRes.isValidationError) {
      return {
        success: false,
        syncedToDb: false,
        book: null,
        error: apiRes.error
      };
    }

    if (apiRes.ok && apiRes.data?.success && apiRes.data?.data) {
      const createdBook = apiRes.data.data;
      sharedDbConnected = true;
      sharedActiveDatabase = apiRes.data.database || sharedActiveDatabase;
      setIsDbConnected(true);
      setActiveDatabase(sharedActiveDatabase);

      // Clean up any stale IndexedDB blob if the server saved the real PDF to disk
      if (createdBook.fileExistsOnServer) {
        await deletePdfFileFromDB(createdBook.id);
      } else if (pdfFileObject) {
        await savePdfFileToDB(createdBook.id, pdfFileObject);
      }

      const current = readBooksFromStorage();
      const updated = writeBooksToStorage([createdBook, ...current.filter(b => b.id !== createdBook.id)], true);
      setBooks(updated);

      return {
        success: true,
        syncedToDb: true,
        book: createdBook,
        error: null
      };
    }

    // Server unreachable / offline -> save locally and queue for automatic sync when DB reconnects
    sharedDbConnected = false;
    setIsDbConnected(false);

    const current = readBooksFromStorage();
    const numericIds = current.map(b => {
      const match = String(b.id).match(/\d+/);
      const val = match ? parseInt(match[0], 10) : 0;
      return val < 100000 ? val : 0;
    });
    const maxNum = numericIds.length > 0 ? Math.max(...numericIds) : 45;
    const nextNum = maxNum >= 17 ? maxNum + 1 : 46;
    const tempBookId = `pdf-${nextNum}`;

    const offlineBook = {
      id: tempBookId,
      judul: newBook.judul,
      penulis: newBook.penulis || 'Tim Administrasi Ensiklopedia',
      tahun: parseInt(newBook.tahun, 10) || new Date().getFullYear(),
      kategori: newBook.kategori || 'Sejarah & Peninggalan',
      penerbit: newBook.penerbit || 'Pustaka Ensiklopedia Lampung Press',
      ukuran: newBook.ukuran || '3.5 MB',
      filePdf: (newBook.filePdf && !String(newBook.filePdf).startsWith('data:'))
        ? newBook.filePdf
        : '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf',
      fileExistsOnServer: false,
      ringkasan: newBook.ringkasan || '',
      hasIndexedDB: !!pdfFileObject,
      pendingSync: true,
      createdAt: Date.now()
    };

    if (pdfFileObject) {
      await savePdfFileToDB(tempBookId, pdfFileObject);
    }

    const ops = queuePendingOp({
      type: 'add',
      id: tempBookId,
      isTempOfflineId: true,
      book: offlineBook
    });
    setPendingCount(ops.length);

    const updated = writeBooksToStorage([offlineBook, ...current.filter(b => b.id !== tempBookId)]);
    setBooks(updated);

    return {
      success: true,
      syncedToDb: false,
      book: offlineBook,
      error: apiRes.error || 'Database MySQL tidak terhubung.'
    };
  };

  const updateBook = async (id, updatedFields, pdfFileObject = null) => {
    const formData = buildBookFormData(updatedFields, pdfFileObject, {
      _method: 'PUT',
      action: 'update',
      id
    });

    const apiRes = await callApi('', {
      method: 'POST',
      body: formData
    });

    if (!apiRes.ok && apiRes.isValidationError) {
      return {
        success: false,
        syncedToDb: false,
        book: null,
        error: apiRes.error
      };
    }

    if (apiRes.ok && apiRes.data?.success && apiRes.data?.data) {
      const serverBook = apiRes.data.data;
      sharedDbConnected = true;
      sharedActiveDatabase = apiRes.data.database || sharedActiveDatabase;
      setIsDbConnected(true);
      setActiveDatabase(sharedActiveDatabase);

      if (serverBook.fileExistsOnServer) {
        await deletePdfFileFromDB(id);
      } else if (pdfFileObject) {
        await savePdfFileToDB(id, pdfFileObject);
      }

      const current = readBooksFromStorage();
      const updated = writeBooksToStorage(
        current.map(book => (book.id === id ? serverBook : book)),
        true
      );
      setBooks(updated);

      return {
        success: true,
        syncedToDb: true,
        book: serverBook,
        error: null
      };
    }

    // Server unreachable -> update locally and queue for sync
    sharedDbConnected = false;
    setIsDbConnected(false);

    if (pdfFileObject) {
      await savePdfFileToDB(id, pdfFileObject);
    }

    const current = readBooksFromStorage();
    let updatedBookObj = null;
    const updatedList = current.map(book => {
      if (book.id === id) {
        const cleanFilePdf = (updatedFields.filePdf && !String(updatedFields.filePdf).startsWith('data:'))
          ? updatedFields.filePdf
          : book.filePdf;
        updatedBookObj = {
          ...book,
          ...updatedFields,
          filePdf: cleanFilePdf,
          hasIndexedDB: pdfFileObject ? true : book.hasIndexedDB,
          pendingSync: true
        };
        return updatedBookObj;
      }
      return book;
    });

    if (updatedBookObj) {
      const ops = queuePendingOp({ type: 'update', id, book: updatedBookObj });
      setPendingCount(ops.length);
    }

    const saved = writeBooksToStorage(updatedList);
    setBooks(saved);

    return {
      success: true,
      syncedToDb: false,
      book: updatedBookObj,
      error: apiRes.error || 'Database MySQL tidak terhubung.'
    };
  };

  const deleteBook = async (id) => {
    const formData = new FormData();
    formData.append('_method', 'DELETE');
    formData.append('action', 'delete');
    formData.append('id', id);

    const apiRes = await callApi(`?id=${encodeURIComponent(id)}`, {
      method: 'POST',
      body: formData
    });

    await deletePdfFileFromDB(id);

    const current = readBooksFromStorage();
    const filtered = current.filter(book => book.id !== id);

    if (apiRes.ok && apiRes.data?.success) {
      sharedDbConnected = true;
      setIsDbConnected(true);

      // Remove any pending ops for this deleted ID
      const ops = getPendingOps().filter(o => o.id !== id);
      savePendingOps(ops);
      setPendingCount(ops.length);

      const saved = writeBooksToStorage(filtered, true);
      setBooks(saved);
      return { success: true, syncedToDb: true, error: null };
    }

    // Server unreachable -> queue delete so it deletes from MySQL upon reconnect
    sharedDbConnected = false;
    setIsDbConnected(false);
    const ops = queuePendingOp({ type: 'delete', id });
    setPendingCount(ops.length);

    const saved = writeBooksToStorage(filtered);
    setBooks(saved);
    return {
      success: true,
      syncedToDb: false,
      error: apiRes.error || 'Database MySQL tidak terhubung.'
    };
  };

  return {
    books,
    addBook,
    updateBook,
    deleteBook,
    syncWithDatabase: fetchFromDatabase,
    isDbConnected,
    activeDatabase,
    pendingCount,
    loading
  };
};

export default usePdfBooks;

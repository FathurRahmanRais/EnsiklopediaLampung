// Helper utility for storing and retrieving PDF Blobs using IndexedDB
// Serves as offline fallback cache when server storage is unavailable.

const DB_NAME = 'EnsiklopediaPdfDB';
const DB_VERSION = 1;
const STORE_NAME = 'pdf_files';

// Open or initialize IndexedDB
const openDB = () => {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error('IndexedDB tidak didukung di browser ini.'));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = (event) => {
      console.error('IndexedDB error:', event.target.error);
      reject(event.target.error);
    };

    request.onsuccess = (event) => {
      resolve(event.target.result);
    };

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
  });
};

/**
 * Save a PDF File Blob or DataURL to IndexedDB by book ID
 */
export const savePdfFileToDB = async (bookId, fileOrBlob) => {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const request = store.put(fileOrBlob, bookId);

      request.onsuccess = () => resolve(true);
      request.onerror = (err) => reject(err);
    });
  } catch (error) {
    console.error('Gagal menyimpan file PDF ke IndexedDB:', error);
    return false;
  }
};

/**
 * Retrieve a PDF File Blob from IndexedDB by book ID
 */
export const getPdfFileFromDB = async (bookId) => {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const request = store.get(bookId);

      request.onsuccess = () => resolve(request.result || null);
      request.onerror = (err) => reject(err);
    });
  } catch (error) {
    console.error('Gagal mengambil file PDF dari IndexedDB:', error);
    return null;
  }
};

/**
 * Delete a PDF file from IndexedDB by book ID
 */
export const deletePdfFileFromDB = async (bookId) => {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const request = store.delete(bookId);

      request.onsuccess = () => resolve(true);
      request.onerror = (err) => reject(err);
    });
  } catch (error) {
    console.error('Gagal menghapus file PDF dari IndexedDB:', error);
    return false;
  }
};

/**
 * Convert Data URL (Base64) to Blob
 */
export const dataURLtoBlob = (dataurl) => {
  try {
    const arr = dataurl.split(',');
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
  } catch (e) {
    console.error('Failed to convert DataURL to Blob:', e);
    return null;
  }
};

/**
 * Resolve the best available PDF URL for a document:
 * 1. If the document has a verified server file (fileExistsOnServer === true), use it directly.
 * 2. Otherwise check IndexedDB for a local Blob/DataURL (for offline / legacy uploads).
 * 3. Fall back to doc.filePdf URL/DataURL.
 */
const resolvePdfSource = async (docOrUrl) => {
  if (typeof docOrUrl === 'string') {
    if (docOrUrl.startsWith('indexeddb://')) {
      const id = docOrUrl.replace('indexeddb://', '');
      const blob = await getPdfFileFromDB(id);
      if (blob instanceof Blob) return { url: URL.createObjectURL(blob), isObjectUrl: true };
      if (typeof blob === 'string' && blob.startsWith('data:')) {
        const converted = dataURLtoBlob(blob);
        if (converted) return { url: URL.createObjectURL(converted), isObjectUrl: true };
      }
    }
    return { url: docOrUrl, isObjectUrl: false };
  }

  const doc = docOrUrl || {};
  const filePdf = doc.filePdf || doc.file_pdf || '';

  // 1. Prefer verified server file so updated uploads are never shadowed by stale IndexedDB blobs
  if (doc.fileExistsOnServer && filePdf && !filePdf.startsWith('data:') && !filePdf.startsWith('indexeddb://')) {
    return { url: filePdf, isObjectUrl: false };
  }

  // 2. Check IndexedDB by doc.id (or indexeddb:// reference)
  const lookupId = filePdf.startsWith('indexeddb://') ? filePdf.replace('indexeddb://', '') : doc.id;
  if (lookupId) {
    const blobFromDB = await getPdfFileFromDB(lookupId);
    if (blobFromDB) {
      if (blobFromDB instanceof Blob) {
        return { url: URL.createObjectURL(blobFromDB), isObjectUrl: true };
      }
      if (typeof blobFromDB === 'string' && blobFromDB.startsWith('data:')) {
        const convertedBlob = dataURLtoBlob(blobFromDB);
        if (convertedBlob) return { url: URL.createObjectURL(convertedBlob), isObjectUrl: true };
      }
    }
  }

  // 3. Data URL or standard server path fallback
  if (filePdf.startsWith('data:application/pdf')) {
    const convertedBlob = dataURLtoBlob(filePdf);
    if (convertedBlob) {
      return { url: URL.createObjectURL(convertedBlob), isObjectUrl: true };
    }
    return { url: filePdf, isObjectUrl: false };
  }

  return {
    url: filePdf || '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf',
    isObjectUrl: false
  };
};

/**
 * Safe download utility for PDF documents
 */
export const handleDownloadPdf = async (doc) => {
  try {
    const { url: objectUrl, isObjectUrl } = await resolvePdfSource(doc);

    const cleanFileName = ((typeof doc === 'object' && doc?.judul) || 'Dokumen_PDF')
      .replace(/[^a-zA-Z0-9\s-_]/g, '')
      .replace(/\s+/g, '_');

    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = `${cleanFileName}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    if (isObjectUrl && objectUrl.startsWith('blob:')) {
      setTimeout(() => URL.revokeObjectURL(objectUrl), 15000);
    }
  } catch (err) {
    console.error('Error saat mendownload dokumen PDF:', err);
    alert('Terjadi kesalahan saat mendownload PDF. Mencoba membuka dokumen di tab baru...');
    if (doc && doc.filePdf) {
      window.open(doc.filePdf, '_blank');
    }
  }
};

/**
 * Safe preview utility for opening PDF documents in browser viewer tab
 */
export const handlePreviewPdf = async (doc) => {
  try {
    const { url: objectUrl, isObjectUrl } = await resolvePdfSource(doc);
    window.open(objectUrl, '_blank');

    if (isObjectUrl && objectUrl.startsWith('blob:')) {
      setTimeout(() => URL.revokeObjectURL(objectUrl), 60000);
    }
  } catch (err) {
    console.error('Error saat membaca dokumen PDF:', err);
    if (typeof doc === 'string') {
      window.open(doc, '_blank');
    } else if (doc && doc.filePdf) {
      window.open(doc.filePdf, '_blank');
    }
  }
};

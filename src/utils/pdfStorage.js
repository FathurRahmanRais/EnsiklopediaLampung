// Helper utility for storing and retrieving PDF Blobs using IndexedDB
// This prevents localStorage QuotaExceededError when uploading large PDF files.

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
 * Safe download utility for PDF documents
 */
export const handleDownloadPdf = async (doc) => {
  let objectUrl = null;
  try {
    // 1. Try to get Blob from IndexedDB
    const blobFromDB = await getPdfFileFromDB(doc.id);
    if (blobFromDB) {
      if (blobFromDB instanceof Blob) {
        objectUrl = URL.createObjectURL(blobFromDB);
      } else if (typeof blobFromDB === 'string' && blobFromDB.startsWith('data:')) {
        const convertedBlob = dataURLtoBlob(blobFromDB);
        if (convertedBlob) objectUrl = URL.createObjectURL(convertedBlob);
      }
    }

    // 2. If not in IndexedDB, check if filePdf is Data URL or standard path
    if (!objectUrl) {
      if (doc.filePdf && doc.filePdf.startsWith('data:application/pdf')) {
        const convertedBlob = dataURLtoBlob(doc.filePdf);
        if (convertedBlob) {
          objectUrl = URL.createObjectURL(convertedBlob);
        } else {
          objectUrl = doc.filePdf;
        }
      } else {
        objectUrl = doc.filePdf || '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf';
      }
    }

    const cleanFileName = (doc.judul || 'Dokumen_PDF').replace(/[^a-zA-Z0-9\s-_]/g, '').replace(/\s+/g, '_');
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = `${cleanFileName}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    if (objectUrl.startsWith('blob:')) {
      setTimeout(() => URL.revokeObjectURL(objectUrl), 15000);
    }
  } catch (err) {
    console.error('Error saat mendownload dokumen PDF:', err);
    alert('Terjadi kesalahan saat mendownload PDF. Mencoba membuka dokumen di tab baru...');
    if (doc.filePdf) {
      window.open(doc.filePdf, '_blank');
    }
  }
};

/**
 * Safe preview utility for opening PDF documents in browser viewer tab
 */
export const handlePreviewPdf = async (doc) => {
  let objectUrl = null;
  try {
    const blobFromDB = await getPdfFileFromDB(doc.id);
    if (blobFromDB) {
      if (blobFromDB instanceof Blob) {
        objectUrl = URL.createObjectURL(blobFromDB);
      } else if (typeof blobFromDB === 'string' && blobFromDB.startsWith('data:')) {
        const convertedBlob = dataURLtoBlob(blobFromDB);
        if (convertedBlob) objectUrl = URL.createObjectURL(convertedBlob);
      }
    }

    if (!objectUrl) {
      if (doc.filePdf && doc.filePdf.startsWith('data:application/pdf')) {
        const convertedBlob = dataURLtoBlob(doc.filePdf);
        if (convertedBlob) {
          objectUrl = URL.createObjectURL(convertedBlob);
        } else {
          objectUrl = doc.filePdf;
        }
      } else {
        objectUrl = doc.filePdf || '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf';
      }
    }

    window.open(objectUrl, '_blank');
  } catch (err) {
    console.error('Error saat membaca dokumen PDF:', err);
    if (doc.filePdf) {
      window.open(doc.filePdf, '_blank');
    }
  }
};

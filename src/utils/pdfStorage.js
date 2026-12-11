// Helper utility for storing, recovering, previewing, and downloading PDF documents
// Supports server-hosted PDFs (/api/pdf.php & /pdf/*) and IndexedDB offline/legacy recovery.

const DB_NAME = 'EnsiklopediaPdfDB';
const DB_VERSION = 1;
const STORE_NAME = 'pdf_files';

// Open or initialize IndexedDB
const openDB = () => {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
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

const normalizeName = (str) =>
  String(str || '')
    .toLowerCase()
    .replace(/\.pdf$/i, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const parseUkuranToBytes = (ukuranStr) => {
  if (!ukuranStr) return 0;
  const s = String(ukuranStr).trim().toUpperCase();
  const num = parseFloat(s.replace(/[^\d.]/g, '')) || 0;
  if (s.includes('GB')) return num * 1024 * 1024 * 1024;
  if (s.includes('MB')) return num * 1024 * 1024;
  if (s.includes('KB')) return num * 1024;
  return num;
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
 * Retrieve a PDF File Blob from IndexedDB by exact book ID
 */
export const getPdfFileFromDB = async (bookId) => {
  if (!bookId) return null;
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
 * Smart lookup in IndexedDB:
 * 1. Exact match by doc.id
 * 2. Fallback scan across all IndexedDB keys to recover legacy PDFs saved under older IDs
 *    (e.g. pdf-1788...) by matching File.name against doc.judul and/or File.size against doc.ukuran.
 */
export const findPdfFileInDB = async (doc) => {
  if (!doc) return null;
  const targetId = typeof doc === 'string' ? doc : doc.id;

  // 1. Direct lookup by ID
  if (targetId) {
    const exact = await getPdfFileFromDB(targetId);
    if (exact) return exact;
  }

  if (typeof doc !== 'object' || !doc.judul) return null;

  // 2. Scan IndexedDB entries for legacy ID mismatch recovery
  try {
    const db = await openDB();
    const targetTitle = normalizeName(doc.judul);
    const targetTokens = targetTitle.split(' ').filter(t => t.length >= 2);
    const expectedBytes = parseUkuranToBytes(doc.ukuran);

    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.openCursor();

      let bestMatch = null;
      let bestScore = 0;

      req.onsuccess = (event) => {
        const cursor = event.target.result;
        if (!cursor) {
          resolve(bestScore >= 50 ? bestMatch : null);
          return;
        }

        const val = cursor.value;
        if (val && typeof val === 'object' && ('size' in val)) {
          let score = 0;
          const fileNameNorm = val.name ? normalizeName(val.name) : '';

          if (fileNameNorm && targetTitle) {
            if (fileNameNorm === targetTitle) {
              score += 100;
            } else if (fileNameNorm.includes(targetTitle) || targetTitle.includes(fileNameNorm)) {
              score += 75;
            } else if (targetTokens.length > 0) {
              const overlap = targetTokens.filter(t => fileNameNorm.includes(t)).length;
              const ratio = overlap / targetTokens.length;
              if (ratio >= 0.7) score += Math.round(ratio * 70);
            }
          }

          if (expectedBytes > 0 && val.size > 0) {
            const diffRatio = Math.abs(val.size - expectedBytes) / expectedBytes;
            if (diffRatio <= 0.08) {
              score += 35;
            } else if (diffRatio <= 0.15) {
              score += 15;
            }
          }

          if (score > bestScore) {
            bestScore = score;
            bestMatch = val;
          }
        }

        cursor.continue();
      };

      req.onerror = () => resolve(null);
    });
  } catch {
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
 * Convert Data URL (Base64) to Blob with guaranteed application/pdf MIME type
 */
export const dataURLtoBlob = (dataurl) => {
  try {
    const arr = dataurl.split(',');
    const mimeMatch = arr[0].match(/:(.*?);/);
    const mime = (mimeMatch && mimeMatch[1]) || 'application/pdf';
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
      u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime === 'application/octet-stream' ? 'application/pdf' : mime });
  } catch (e) {
    console.error('Failed to convert DataURL to Blob:', e);
    return null;
  }
};

/**
 * Ensure any Blob/File/DataURL becomes a Blob with explicit MIME type `application/pdf`
 * so Chrome/Edge/Firefox always render it inline in a new tab PDF viewer.
 */
const toPdfBlob = (raw) => {
  if (!raw) return null;
  if (raw instanceof Blob) {
    if (raw.type === 'application/pdf') return raw;
    return new Blob([raw], { type: 'application/pdf' });
  }
  if (typeof raw === 'string' && raw.startsWith('data:')) {
    return dataURLtoBlob(raw);
  }
  return null;
};

/**
 * Build backend PDF streaming URL (/api/pdf.php) which always serves real Content-Type: application/pdf
 * and bypasses Vite SPA fallback redirects.
 */
const buildServerPdfEndpointUrl = (doc, download = false) => {
  if (!doc || typeof doc !== 'object') return null;
  const params = new URLSearchParams();
  if (doc.id) {
    params.set('id', String(doc.id));
  } else if (doc.filePdf && !String(doc.filePdf).startsWith('data:') && !String(doc.filePdf).startsWith('indexeddb://')) {
    params.set('file', String(doc.filePdf));
  } else {
    return null;
  }
  if (download) params.set('download', '1');
  return `/api/pdf.php?${params.toString()}`;
};

/**
 * Resolve the best available PDF URL for preview or download:
 * 1. If verified on server disk (fileExistsOnServer === true), stream via /api/pdf.php?id=...
 * 2. Otherwise search IndexedDB (exact ID + legacy filename/size recovery) for full local PDF Blob.
 * 3. If doc has a Data URL, convert to PDF Blob URL.
 * 4. Otherwise fall back to /api/pdf.php?id=... (streams server file or clean generated PDF, never SPA 404).
 */
export const resolvePdfSource = async (docOrUrl, { download = false } = {}) => {
  if (typeof docOrUrl === 'string') {
    if (docOrUrl.startsWith('indexeddb://')) {
      const id = docOrUrl.replace('indexeddb://', '');
      const raw = await getPdfFileFromDB(id);
      const pdfBlob = toPdfBlob(raw);
      if (pdfBlob) return { url: URL.createObjectURL(pdfBlob), isObjectUrl: true, source: 'indexeddb' };
    }
    if (docOrUrl.startsWith('data:')) {
      const pdfBlob = toPdfBlob(docOrUrl);
      if (pdfBlob) return { url: URL.createObjectURL(pdfBlob), isObjectUrl: true, source: 'dataurl' };
    }
    if (docOrUrl.startsWith('/pdf/')) {
      return {
        url: `/api/pdf.php?file=${encodeURIComponent(docOrUrl)}${download ? '&download=1' : ''}`,
        isObjectUrl: false,
        source: 'server'
      };
    }
    return { url: docOrUrl, isObjectUrl: false, source: 'url' };
  }

  const doc = docOrUrl || {};
  const filePdf = doc.filePdf || doc.file_pdf || '';

  // 1. Verified physical file on server -> always serve fresh from /api/pdf.php
  if (doc.fileExistsOnServer) {
    const endpointUrl = buildServerPdfEndpointUrl(doc, download);
    if (endpointUrl) {
      return { url: endpointUrl, isObjectUrl: false, source: 'server' };
    }
  }

  // 2. Check IndexedDB (exact ID or legacy filename/size match) for uploaded PDF blobs
  if (filePdf.startsWith('indexeddb://')) {
    const id = filePdf.replace('indexeddb://', '');
    const raw = await getPdfFileFromDB(id);
    const pdfBlob = toPdfBlob(raw);
    if (pdfBlob) return { url: URL.createObjectURL(pdfBlob), isObjectUrl: true, source: 'indexeddb' };
  } else {
    const raw = await findPdfFileInDB(doc);
    const pdfBlob = toPdfBlob(raw);
    if (pdfBlob) return { url: URL.createObjectURL(pdfBlob), isObjectUrl: true, source: 'indexeddb' };
  }

  // 3. Base64 Data URL fallback
  if (filePdf.startsWith('data:application/pdf')) {
    const pdfBlob = toPdfBlob(filePdf);
    if (pdfBlob) return { url: URL.createObjectURL(pdfBlob), isObjectUrl: true, source: 'dataurl' };
  }

  // 4. External HTTP(S) PDF URL
  if (/^https?:\/\//i.test(filePdf)) {
    return { url: filePdf, isObjectUrl: false, source: 'external' };
  }

  // 5. Stream via backend /api/pdf.php?id=... (never falls through to React Router SPA redirect!)
  const endpointUrl = buildServerPdfEndpointUrl(doc, download);
  if (endpointUrl) {
    return { url: endpointUrl, isObjectUrl: false, source: 'server-fallback' };
  }

  return {
    url: '/api/pdf.php?file=%2Fpdf%2Fradin_intan_ii.pdf',
    isObjectUrl: false,
    source: 'default'
  };
};

/**
 * Helper to resolve a preview URL for embedded iframe viewers inside modals
 */
export const resolvePdfPreviewUrl = async (doc) => {
  return resolvePdfSource(doc, { download: false });
};

/**
 * Safe download utility for PDF documents
 */
export const handleDownloadPdf = async (doc) => {
  try {
    const { url: resolvedUrl, isObjectUrl } = await resolvePdfSource(doc, { download: true });

    const cleanFileName = ((typeof doc === 'object' && doc?.judul) || 'Dokumen_PDF')
      .replace(/[^a-zA-Z0-9\s-_]/g, '')
      .replace(/\s+/g, '_');

    const link = document.createElement('a');
    link.href = resolvedUrl;
    link.download = `${cleanFileName}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    if (isObjectUrl && resolvedUrl.startsWith('blob:')) {
      setTimeout(() => URL.revokeObjectURL(resolvedUrl), 30000);
    }
  } catch (err) {
    console.error('Error saat mendownload dokumen PDF:', err);
    handlePreviewPdf(doc);
  }
};

/**
 * Safe preview utility for opening PDF documents in a new browser tab.
 * Opens the tab SYNCHRONOUSLY before awaiting IndexedDB/API resolution so browser popup blockers
 * never block the tab, and guarantees valid PDF rendering instead of SPA homepage redirects.
 */
export const handlePreviewPdf = async (doc) => {
  // Open new tab synchronously inside the click user-gesture to bypass popup blockers
  let previewTab = null;
  try {
    previewTab = window.open('', '_blank');
    if (previewTab && previewTab.document) {
      const safeTitle = String((typeof doc === 'object' && doc?.judul) || 'Dokumen PDF')
        .replace(/[<>&"]/g, '');
      previewTab.document.open();
      previewTab.document.write(`<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <title>Memuat PDF: ${safeTitle}</title>
  <style>
    body { margin:0; font-family: system-ui, -apple-system, sans-serif; background:#0f172a; color:#f8fafc; display:flex; align-items:center; justify-content:center; min-height:100vh; }
    .box { text-align:center; padding:28px 32px; background:#1e293b; border:1px solid #334155; border-radius:14px; max-width:440px; }
    h2 { margin:0 0 8px; font-size:16px; color:#fef08a; }
    p { margin:0; font-size:13px; color:#cbd5e1; line-height:1.5; }
  </style>
</head>
<body>
  <div class="box">
    <h2>Memuat Dokumen PDF...</h2>
    <p>${safeTitle}</p>
  </div>
</body>
</html>`);
      previewTab.document.close();
    }
  } catch {
    previewTab = null;
  }

  try {
    const { url: resolvedUrl } = await resolvePdfSource(doc, { download: false });

    if (previewTab && !previewTab.closed) {
      previewTab.location.replace(resolvedUrl);
      return;
    }

    // Fallback if window.open('', '_blank') was blocked by strict browser policy
    const link = document.createElement('a');
    link.href = resolvedUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (err) {
    console.error('Error saat membuka dokumen PDF di tab baru:', err);
    if (previewTab && !previewTab.closed) {
      previewTab.close();
    }
    const fallbackUrl = buildServerPdfEndpointUrl(doc, false);
    if (fallbackUrl) {
      window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
    }
  }
};

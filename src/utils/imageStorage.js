// Helper utility for storing and retrieving Image Blobs using IndexedDB
// This prevents localStorage QuotaExceededError when uploading images.

const DB_NAME = 'EnsiklopediaImageDB';
const DB_VERSION = 1;
const STORE_NAME = 'image_blobs';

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

/**
 * Save an Image Blob or File to IndexedDB by article/item ID
 */
export const saveImageFileToDB = async (id, fileOrBlob) => {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const request = store.put(fileOrBlob, id);

      request.onsuccess = () => resolve(true);
      request.onerror = (err) => reject(err);
    });
  } catch (error) {
    console.error('Gagal menyimpan file gambar ke IndexedDB:', error);
    return false;
  }
};

/**
 * Retrieve an Image Blob or File from IndexedDB by ID
 */
export const getImageFileFromDB = async (id) => {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const request = store.get(id);

      request.onsuccess = () => resolve(request.result || null);
      request.onerror = (err) => reject(err);
    });
  } catch (error) {
    console.error('Gagal mengambil file gambar dari IndexedDB:', error);
    return null;
  }
};

/**
 * Delete an Image from IndexedDB by ID
 */
export const deleteImageFileFromDB = async (id) => {
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const request = store.delete(id);

      request.onsuccess = () => resolve(true);
      request.onerror = (err) => reject(err);
    });
  } catch (error) {
    console.error('Gagal menghapus file gambar dari IndexedDB:', error);
    return false;
  }
};

/**
 * Convert a File or Blob to DataURL (Base64)
 */
export const fileToDataURL = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
};

/**
 * Client-side image compression using Canvas
 * Optimizes large phone/camera photos down to reasonable size
 */
export const compressImage = (file, maxWidth = 1200, maxHeight = 1200, quality = 0.85) => {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      resolve(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;

        if (width > maxWidth || height > maxHeight) {
          if (width > height) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          } else {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve(blob);
            } else {
              resolve(file); // fallback to original
            }
          },
          file.type === 'image/png' ? 'image/png' : 'image/jpeg',
          quality
        );
      };
      img.onerror = () => resolve(file);
      img.src = e.target.result;
    };
    reader.onerror = () => resolve(file);
    reader.readAsDataURL(file);
  });
};

/**
 * Resolve an image source (handles IndexedDB URIs, regular URLs, and fallback)
 */
export const resolveImageSource = async (imageSrc, defaultFallback = '/images/siger_lampung.png') => {
  if (!imageSrc) return defaultFallback;

  if (typeof imageSrc === 'string' && imageSrc.startsWith('indexeddb://')) {
    const imageId = imageSrc.replace('indexeddb://', '');
    const blob = await getImageFileFromDB(imageId);
    if (blob) {
      return URL.createObjectURL(blob);
    }
    return defaultFallback;
  }

  return imageSrc;
};

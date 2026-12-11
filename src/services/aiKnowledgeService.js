// AI Knowledge Service & Live RAG Engine for Ensiklopedia Lampung Digital
// Synchronizes ALL uploaded website content (MySQL buku_referensi_pdf, artikel_pengetahuan,
// artikel_kontributor, localStorage caches, and complete static encyclopedia datasets).

import {
  SEJARAH_DATA,
  TENTANG_LAMPUNG_DATA,
  MASYARAKAT_ADAT_DATA,
  BAHASA_AKSARA_DICTIONARY,
  TOKOH_DATA,
  SENI_TRADISI_DATA,
  KULINER_DATA,
  KUDAPAN_MINUMAN_DATA,
  WILAYAH_DATA,
  ALAM_LINGKUNGAN_DATA,
  FLORA_FAUNA_DATA,
  WARISAN_BUDAYA_DATA,
  WISATA_DATA,
  PENDIDIKAN_SAINS_DATA,
  LAMPUNG_MASA_DEPAN_DATA,
  EKONOMI_STATISTICS,
  LAMPUNG_DALAM_DATA,
  PERPUSTAKAAN_DIGITAL_DATA,
  PERIBAHASA_PANTUN_GAUL_DATA,
  AKSARA_KELABAI_SURAT,
  AKSARA_BENAH_SURAT
} from '@/data/ensiklopediaData';
import { SIKLUS_HIDUP_DATA, OLEHOLEH_DATA } from '@/data/moduleExtraData';

// Candidate backend endpoints for live knowledge feed
const KNOWLEDGE_API_ENDPOINTS = [
  '/api/knowledge.php',
  'http://localhost/ensiklopedialampung/api/knowledge.php'
];

const BOOKS_API_ENDPOINTS = [
  '/api/books.php',
  'http://localhost/ensiklopedialampung/api/books.php'
];

const ARTICLES_API_ENDPOINTS = [
  '/api/articles.php',
  'http://localhost/ensiklopedialampung/api/articles.php'
];

// Indonesian & conversational stopwords for cleaner keyword matching
const STOP_WORDS = new Set([
  'yang', 'dan', 'di', 'ke', 'dari', 'adalah', 'tentang', 'apa', 'siapa', 'bagaimana',
  'jelaskan', 'ceritakan', 'dong', 'kak', 'min', 'apakah', 'itu', 'ini', 'pada', 'untuk',
  'dengan', 'bisa', 'tolong', 'mau', 'tanya', 'ada', 'saja', 'atau', 'seperti', 'dalam',
  'oleh', 'karena', 'bila', 'jika', 'hai', 'halo', 'selamat', 'pagi', 'siang', 'sore',
  'malam', 'tabik', 'pun', 'kamu', 'anda', 'saya', 'aku', 'kami', 'kita', 'nya', 'kan',
  'ya', 'tidak', 'nggak', 'gak', 'lebih', 'lanjut', 'sebutkan', 'berikan', 'kasih', 'tahu',
  'info', 'informasi', 'mengenai', 'soal', 'terkait', 'sudah', 'telah', 'yg', 'diupload',
  'upload', 'web', 'website', 'sini', 'disini'
]);

// Helpers to sanitize, strip HTML, and normalize text
const cleanText = (val) => (val !== undefined && val !== null ? String(val).trim() : '');

const stripHtml = (val) => {
  const s = cleanText(val);
  if (!s) return '';
  return s
    .replace(/<\/(p|div|h1|h2|h3|h4|li|br)>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
};

const normalizeText = (text) =>
  cleanText(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const mapCategoryToRoute = (categoryName = '') => {
  const k = categoryName.toLowerCase();
  if (k.includes('sejarah')) return 'sejarah';
  if (k.includes('tentang') || k.includes('masyarakat') || k.includes('adat')) return 'tentang';
  if (k.includes('bahasa') || k.includes('kamus') || k.includes('aksara') || k.includes('sastra')) return 'bahasa';
  if (k.includes('peribahasa') || k.includes('pantun') || k.includes('gaul')) return 'data';
  if (k.includes('tokoh') || k.includes('pahlawan')) return 'tokoh';
  if (k.includes('seni') || k.includes('tradisi') || k.includes('tari') || k.includes('musik')) return 'seni';
  if (k.includes('kudapan') || k.includes('minuman')) return 'ekonomi';
  if (k.includes('kuliner')) return 'kuliner';
  if (k.includes('wilayah') || k.includes('kabupaten') || k.includes('kota')) return 'wilayah';
  if (k.includes('wisata') || k.includes('geowisata')) return 'wisata';
  if (k.includes('kelahiran') || k.includes('perkawinan') || k.includes('kematian') || k.includes('daur hidup')) return 'alam';
  if (k.includes('flora') || k.includes('fauna') || k.includes('satwa')) return 'peta';
  if (k.includes('alam') || k.includes('lingkungan')) return 'alam';
  if (k.includes('oleh') || k.includes('tapis') || k.includes('warisan') || k.includes('cagar')) return 'warisan';
  if (k.includes('pendidikan') || k.includes('sains')) return 'pendidikan';
  if (k.includes('masa depan') || k.includes('ekonomi') || k.includes('pdrb')) return 'data';
  if (k.includes('perpustakaan') || k.includes('pdf') || k.includes('buku')) return 'perpustakaan';
  if (k.includes('kontributor')) return 'kontributor';
  return 'beranda';
};

// Dynamic live store synced from MySQL API + localStorage
const liveKnowledgeState = {
  books: null,
  articles: null,
  contributors: null,
  kamus: null,
  syncedFromDb: false,
  lastSyncedAt: 0,
  syncPromise: null
};

let cachedCorpus = null;
let cachedStats = {
  totalEntries: 0,
  books: 0,
  articles: 0,
  contributors: 0,
  syncedFromDb: false
};

const safeLocalStorageGet = (key) => {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const fetchJsonFirstSuccess = async (endpoints) => {
  if (typeof fetch !== 'function') return null;
  for (const url of endpoints) {
    try {
      const res = await fetch(url);
      if (res.ok) {
        const json = await res.json();
        if (json && json.success) return json;
      }
    } catch {
      // Try next endpoint
    }
  }
  return null;
};

export const invalidateKnowledgeCache = () => {
  cachedCorpus = null;
  liveKnowledgeState.lastSyncedAt = 0;
};

// Automatically refresh knowledge corpus whenever admin/user uploads or modifies content in the web
if (typeof window !== 'undefined') {
  const handleDataChanged = () => {
    invalidateKnowledgeCache();
  };
  window.addEventListener('pdf_books_changed', handleDataChanged);
  window.addEventListener('ensiklopedia_articles_changed', handleDataChanged);
  window.addEventListener('contributor_articles_changed', handleDataChanged);
}

/**
 * Fetch and synchronize latest uploaded books, articles, and contributor entries from MySQL API.
 * Safe to call before every chat turn (cached for 20s unless force=true or invalidated by an upload event).
 */
export const ensureKnowledgeSynced = async (force = false) => {
  const now = Date.now();
  if (!force && liveKnowledgeState.lastSyncedAt > 0 && now - liveKnowledgeState.lastSyncedAt < 20000) {
    return getKnowledgeStats();
  }

  if (liveKnowledgeState.syncPromise) {
    await liveKnowledgeState.syncPromise;
    return getKnowledgeStats();
  }

  liveKnowledgeState.syncPromise = (async () => {
    try {
      // 1. Try unified live knowledge endpoint first
      const unified = await fetchJsonFirstSuccess(KNOWLEDGE_API_ENDPOINTS);
      if (unified && unified.success) {
        liveKnowledgeState.books = Array.isArray(unified.books) ? unified.books : [];
        liveKnowledgeState.articles = Array.isArray(unified.articles) ? unified.articles : [];
        liveKnowledgeState.contributors = Array.isArray(unified.contributors) ? unified.contributors : [];
        liveKnowledgeState.kamus = Array.isArray(unified.kamus) ? unified.kamus : [];
        liveKnowledgeState.syncedFromDb = true;
        liveKnowledgeState.lastSyncedAt = Date.now();
        cachedCorpus = null;
        return;
      }

      // 2. Fallback: fetch books.php & articles.php separately
      const [booksRes, articlesRes] = await Promise.all([
        fetchJsonFirstSuccess(BOOKS_API_ENDPOINTS),
        fetchJsonFirstSuccess(ARTICLES_API_ENDPOINTS)
      ]);

      let anyDb = false;
      if (booksRes && Array.isArray(booksRes.data)) {
        liveKnowledgeState.books = booksRes.data;
        anyDb = true;
      }
      if (articlesRes && Array.isArray(articlesRes.data)) {
        liveKnowledgeState.articles = articlesRes.data;
        anyDb = true;
      }

      liveKnowledgeState.syncedFromDb = anyDb;
      liveKnowledgeState.lastSyncedAt = Date.now();
      cachedCorpus = null;
    } catch (err) {
      console.warn('Gagal menyinkronkan knowledge chatbot dari DB, menggunakan cache lokal:', err);
      liveKnowledgeState.syncedFromDb = false;
      liveKnowledgeState.lastSyncedAt = Date.now();
    } finally {
      liveKnowledgeState.syncPromise = null;
    }
  })();

  await liveKnowledgeState.syncPromise;
  getCorpus();
  return getKnowledgeStats();
};

/**
 * Get current live books list (from MySQL sync -> localStorage -> static fallback)
 */
const getLiveBooksList = () => {
  if (Array.isArray(liveKnowledgeState.books)) {
    return liveKnowledgeState.books;
  }
  const stored = safeLocalStorageGet('pdf_reference_books');
  if (Array.isArray(stored) && stored.length > 0) {
    return stored;
  }
  return Array.isArray(PERPUSTAKAAN_DIGITAL_DATA) ? PERPUSTAKAAN_DIGITAL_DATA : [];
};

/**
 * Get current live articles list (from MySQL sync -> localStorage)
 */
const getLiveArticlesList = () => {
  const byId = new Map();
  if (Array.isArray(liveKnowledgeState.articles)) {
    liveKnowledgeState.articles.forEach((a) => {
      if (a && a.id && a.judul) byId.set(String(a.id), a);
    });
  }
  const localCustom = safeLocalStorageGet('ensiklopedia_custom_articles');
  if (Array.isArray(localCustom)) {
    localCustom.forEach((a) => {
      if (a && a.id && a.judul && (!a.status || a.status === 'Dipublikasi')) {
        if (!byId.has(String(a.id))) {
          byId.set(String(a.id), a);
        }
      }
    });
  }
  return Array.from(byId.values());
};

/**
 * Get current contributor articles (MySQL + localStorage)
 */
const getLiveContributorsList = () => {
  const byTitle = new Map();
  if (Array.isArray(liveKnowledgeState.contributors)) {
    liveKnowledgeState.contributors.forEach((c) => {
      if (c && c.judul) byTitle.set(normalizeText(c.judul), c);
    });
  }
  const localContribs = safeLocalStorageGet('contributor_articles');
  if (Array.isArray(localContribs)) {
    localContribs.forEach((c) => {
      if (c && c.judul && (!c.status || c.status === 'Disetujui')) {
        const key = normalizeText(c.judul);
        if (!byTitle.has(key)) byTitle.set(key, c);
      }
    });
  }
  return Array.from(byTitle.values());
};

// Flatten and index ALL uploaded (DB/local) + static structured knowledge items
const buildKnowledgeCorpus = () => {
  const corpus = [];
  const seenStaticTitles = new Set();

  // =========================================================================
  // A. KONTEN TERUPLOAD & DATABASE LIVE (PRIORITAS UTAMA)
  // =========================================================================

  // A1. Semua Buku Referensi PDF Perpustakaan Digital (MySQL buku_referensi_pdf / localStorage)
  const liveBooks = getLiveBooksList();
  const booksByCategory = new Map();

  liveBooks.forEach((book, idx) => {
    const judul = cleanText(book?.judul);
    if (!judul) return;
    const penulis = cleanText(book?.penulis) || 'Tim Administrasi Ensiklopedia';
    const penerbit = cleanText(book?.penerbit) || 'Pustaka Ensiklopedia Lampung Press';
    const kategori = cleanText(book?.kategori) || 'Perpustakaan Digital';
    const tahun = cleanText(book?.tahun) || '2026';
    const ukuran = cleanText(book?.ukuran) || 'PDF';
    const ringkasan = stripHtml(book?.ringkasan);
    const extractedText = cleanText(book?.extractedText);

    if (!booksByCategory.has(kategori)) booksByCategory.set(kategori, []);
    booksByCategory.get(kategori).push(book);

    const detailParts = [
      `Judul Buku PDF: ${judul}.`,
      `Penulis: ${penulis}. Penerbit: ${penerbit}. Tahun Terbit: ${tahun}.`,
      `Kategori Perpustakaan Digital: ${kategori}. Ukuran File: ${ukuran}.`,
      ringkasan ? `Ringkasan/Abstrak: ${ringkasan}` : '',
      extractedText ? `Kutipan Isi Dokumen PDF: ${extractedText}` : '',
      'Tersedia untuk dibaca dan diunduh secara bebas pada menu Perpustakaan Digital Ensiklopedia Lampung.'
    ].filter(Boolean);

    corpus.push({
      id: `book-${book?.id || idx}`,
      sourceType: 'book',
      isUploaded: true,
      category: `Perpustakaan Digital • ${kategori}`,
      categoryKey: 'perpustakaan',
      bookCategory: kategori,
      title: judul,
      subtitle: `Buku PDF oleh ${penulis} (${tahun}) • ${penerbit} • ${ukuran}`,
      summary: ringkasan || `Buku referensi PDF kategori ${kategori} karya ${penulis} (${tahun}).`,
      content: detailParts.join(' '),
      filePdf: cleanText(book?.filePdf || book?.file_pdf),
      penulis,
      penerbit,
      tahun,
      ukuran,
      tags: [
        'perpustakaan', 'perpustakaan digital', 'buku', 'pdf', 'ebook', 'dokumen', 'referensi',
        'katalog', kategori, penulis, penerbit, tahun, judul
      ].filter(Boolean),
      routeCategory: 'perpustakaan'
    });
  });

  // Auto-generated Live Catalog Summary for Perpustakaan Digital (for list/count queries)
  if (liveBooks.length > 0) {
    const catSummaries = Array.from(booksByCategory.entries())
      .map(([cat, list]) => `- **${cat}** (${list.length} buku): ${list.map(b => b.judul).join('; ')}`)
      .join('\n');

    corpus.push({
      id: 'catalog-perpustakaan-digital-summary',
      sourceType: 'catalog_summary',
      isUploaded: true,
      category: 'Katalog Perpustakaan Digital',
      categoryKey: 'perpustakaan',
      title: `Katalog Lengkap Perpustakaan Digital (${liveBooks.length} Buku PDF)`,
      subtitle: `Tersinkronisasi langsung dengan Database Perpustakaan Digital (${booksByCategory.size} kategori)`,
      summary: `Saat ini Perpustakaan Digital Ensiklopedia Lampung memiliki total ${liveBooks.length} buku referensi & dokumen PDF yang telah diupload dalam ${booksByCategory.size} kategori.`,
      content: `Total koleksi Perpustakaan Digital: ${liveBooks.length} buku PDF.\nRincian koleksi per kategori:\n${catSummaries}`,
      tags: [
        'daftar buku', 'koleksi buku', 'katalog buku', 'perpustakaan digital', 'berapa buku',
        'jumlah buku', 'buku yang diupload', 'semua buku', 'pdf', 'perpustakaan', 'admi syarif'
      ],
      routeCategory: 'perpustakaan'
    });

    // Also create per-category book list entries for categories with 2+ books
    booksByCategory.forEach((list, cat) => {
      if (list.length >= 2) {
        const listLines = list
          .map((b, i) => `${i + 1}. **${b.judul}** — ${b.penulis || 'Tim Redaksi'} (${b.tahun || 2026}, ${b.ukuran || 'PDF'})`)
          .join('\n');
        corpus.push({
          id: `catalog-books-${normalizeText(cat).replace(/\s+/g, '-')}`,
          sourceType: 'catalog_summary',
          isUploaded: true,
          category: `Daftar Buku • ${cat}`,
          categoryKey: 'perpustakaan',
          bookCategory: cat,
          title: `Daftar Buku PDF Kategori ${cat} (${list.length} Buku)`,
          subtitle: `Koleksi Perpustakaan Digital untuk topik ${cat}`,
          summary: `Terdapat ${list.length} buku PDF yang diupload pada kategori ${cat}.`,
          content: `Berikut daftar lengkap ${list.length} buku PDF kategori ${cat} di Perpustakaan Digital:\n${listLines}`,
          tags: ['daftar buku', 'koleksi buku', 'buku', 'pdf', 'perpustakaan', cat, ...list.map(b => b.judul)],
          routeCategory: 'perpustakaan'
        });
      }
    });
  }

  // A2. Semua Artikel Pengetahuan Terkelola dari Database MySQL (artikel_pengetahuan)
  const liveArticles = getLiveArticlesList();
  liveArticles.forEach((art, idx) => {
    const judul = cleanText(art?.judul);
    if (!judul) return;
    const kategori = cleanText(art?.kategori) || 'Ensiklopedia';
    const wilayah = cleanText(art?.wilayah) || 'Provinsi Lampung';
    const penulis = cleanText(art?.penulis) || 'Admin Redaksi Ensiklopedia';
    const tanggal = cleanText(art?.tanggal);
    const ringkasan = stripHtml(art?.ringkasan);
    const konten = stripHtml(art?.konten);
    const referensi = cleanText(art?.referensi);
    const route = mapCategoryToRoute(kategori);

    seenStaticTitles.add(normalizeText(judul));

    corpus.push({
      id: `article-${art?.id || idx}`,
      sourceType: 'article',
      isUploaded: true,
      category: `Artikel • ${kategori}`,
      categoryKey: route,
      title: judul,
      subtitle: `${kategori} • ${wilayah} • Oleh ${penulis}${tanggal ? ` (${tanggal})` : ''}`,
      summary: ringkasan || konten.slice(0, 260),
      content: [
        ringkasan,
        konten && konten !== ringkasan ? konten : '',
        referensi ? `Referensi: ${referensi}` : ''
      ].filter(Boolean).join('\n\n'),
      tags: ['artikel', 'tulisan', 'ensiklopedia', kategori, wilayah, penulis, judul].filter(Boolean),
      routeCategory: route
    });
  });

  // A3. Semua Artikel Portal Kontributor (MySQL + localStorage)
  const liveContributors = getLiveContributorsList();
  liveContributors.forEach((c, idx) => {
    const judul = cleanText(c?.judul);
    if (!judul) return;
    const kategori = cleanText(c?.kategori) || 'Portal Kontributor';
    const penulis = cleanText(c?.penulis) || 'Kontributor Lampung';
    const institusi = cleanText(c?.institusi);
    const ringkasan = stripHtml(c?.ringkasan);
    const konten = stripHtml(c?.konten);
    const referensi = cleanText(c?.referensi);

    corpus.push({
      id: `contrib-${c?.id || idx}`,
      sourceType: 'contributor',
      isUploaded: true,
      category: `Kontributor • ${kategori}`,
      categoryKey: 'kontributor',
      title: judul,
      subtitle: `Kontribusi oleh ${penulis}${institusi ? ` (${institusi})` : ''}`,
      summary: ringkasan || konten.slice(0, 240),
      content: [ringkasan, konten, referensi ? `Referensi: ${referensi}` : ''].filter(Boolean).join('\n\n'),
      tags: ['kontributor', 'artikel kontributor', 'komunitas', kategori, penulis, institusi, judul].filter(Boolean),
      routeCategory: 'kontributor'
    });
  });

  // =========================================================================
  // B. SELURUH DATASET TERSTRUKTUR WEB (DENGAN NAMA FIELD 100% AKURAT)
  // =========================================================================

  // 1. Sejarah Lampung
  if (Array.isArray(SEJARAH_DATA)) {
    SEJARAH_DATA.forEach((item, idx) => {
      const title = cleanText(item?.judul);
      if (!title || seenStaticTitles.has(normalizeText(title))) return;
      corpus.push({
        id: item?.id || `sej-${idx}`,
        sourceType: 'encyclopedia',
        category: 'Sejarah Lampung',
        categoryKey: 'sejarah',
        title,
        subtitle: `${cleanText(item?.era)} (${cleanText(item?.tahun)}) • ${cleanText(item?.wilayah)}`,
        summary: cleanText(item?.ringkasan),
        content: `${cleanText(item?.ringkasan)}\n\n${cleanText(item?.deskripsi)}`,
        tags: [item?.era, item?.tahun, item?.wilayah, 'sejarah', 'peradaban', 'kerajaan', 'kolonial'].filter(Boolean),
        routeCategory: 'sejarah'
      });
    });
  }

  // 2. Masyarakat & Falsafah Adat (Saibatin & Pepadun, Piil Pesenggiri)
  const adatList = Array.isArray(TENTANG_LAMPUNG_DATA)
    ? TENTANG_LAMPUNG_DATA
    : (Array.isArray(MASYARAKAT_ADAT_DATA) ? MASYARAKAT_ADAT_DATA : []);
  adatList.forEach((item, idx) => {
    const title = cleanText(item?.judul);
    if (!title) return;
    const poin = Array.isArray(item?.poinPenting) ? `Poin Penting: ${item.poinPenting.join('; ')}.` : '';
    const content = [
      cleanText(item?.ringkasan),
      cleanText(item?.isi),
      item?.falsafah ? `Falsafah: ${cleanText(item.falsafah)}` : '',
      item?.gelar ? `Gelar Adat: ${cleanText(item.gelar)}` : '',
      poin
    ].filter(Boolean).join('\n\n');

    // Keep static entry even if DB article exists if DB article has shorter text, or deduplicate by preferring richer
    if (seenStaticTitles.has(normalizeText(title))) {
      const existing = corpus.find(c => c.sourceType === 'article' && normalizeText(c.title) === normalizeText(title));
      if (existing && content.length > existing.content.length) {
        existing.content = content;
        existing.tags = [...new Set([...existing.tags, 'adat', 'saibatin', 'pepadun', 'piil pesenggiri', 'nemui nyimah', 'sakai sambayan', 'juluk adok', 'nengah nyappur'])];
      }
      return;
    }

    corpus.push({
      id: item?.id || `adat-${idx}`,
      sourceType: 'encyclopedia',
      category: 'Tentang Lampung & Adat',
      categoryKey: 'tentang',
      title,
      subtitle: cleanText(item?.kategori || item?.falsafah),
      summary: cleanText(item?.ringkasan),
      content,
      tags: ['adat', 'saibatin', 'pepadun', 'piil pesenggiri', 'nemui nyimah', 'sakai sambayan', 'juluk adok', 'nengah nyappur', item?.wilayah].filter(Boolean),
      routeCategory: 'tentang'
    });
  });

  // 3. Tokoh & Pahlawan
  if (Array.isArray(TOKOH_DATA)) {
    TOKOH_DATA.forEach((item, idx) => {
      const title = cleanText(item?.nama);
      if (!title) return;
      const content = `Tokoh: ${title} (${cleanText(item?.gelar)}) dari ${cleanText(item?.asal)}, era ${cleanText(item?.tahun)}.\n\nBiografi: ${cleanText(item?.biografi)}\n\nKontribusi: ${cleanText(item?.kontribusi)}`;
      if (seenStaticTitles.has(normalizeText(title))) return;
      corpus.push({
        id: item?.id || `tokoh-${idx}`,
        sourceType: 'encyclopedia',
        category: 'Tokoh & Pahlawan',
        categoryKey: 'tokoh',
        title,
        subtitle: `${cleanText(item?.gelar)} (${cleanText(item?.asal)}, ${cleanText(item?.tahun)})`,
        summary: cleanText(item?.kontribusi || item?.biografi),
        content,
        tags: ['tokoh', 'pahlawan', 'biografi', item?.kategori, item?.asal, item?.gelar, title].filter(Boolean),
        routeCategory: 'tokoh'
      });
    });
  }

  // 4. Seni Tradisi & Musik (FIXED field names: wilayah, peralatan, maknaBudaya, poinPenting)
  if (Array.isArray(SENI_TRADISI_DATA)) {
    SENI_TRADISI_DATA.forEach((item, idx) => {
      const title = cleanText(item?.nama);
      if (!title) return;
      const poin = Array.isArray(item?.poinPenting) ? `Poin Penting: ${item.poinPenting.join('; ')}.` : '';
      const content = [
        cleanText(item?.ringkasan),
        cleanText(item?.deskripsi),
        item?.wilayah ? `Wilayah: ${cleanText(item.wilayah)}.` : '',
        item?.peralatan ? `Peralatan/Properti: ${cleanText(item.peralatan)}.` : '',
        item?.maknaBudaya ? `Makna Budaya: ${cleanText(item.maknaBudaya)}.` : '',
        poin
      ].filter(Boolean).join('\n\n');

      if (seenStaticTitles.has(normalizeText(title))) return;
      corpus.push({
        id: item?.id || `seni-${idx}`,
        sourceType: 'encyclopedia',
        category: 'Seni & Tradisi',
        categoryKey: 'seni',
        title,
        subtitle: `${cleanText(item?.kategori)} • ${cleanText(item?.wilayah)}`,
        summary: cleanText(item?.ringkasan),
        content,
        tags: ['tari', 'musik', 'seni', 'tradisi', item?.kategori, item?.wilayah, 'gamolan', 'bedana', 'cangget', 'sigeh penguten', 'melinting', 'sekura'].filter(Boolean),
        routeCategory: 'seni'
      });
    });
  }

  // 5. Kuliner Tradisional (FIXED field names: bahan, asal, deskripsi, nilaiBudaya)
  if (Array.isArray(KULINER_DATA)) {
    KULINER_DATA.forEach((item, idx) => {
      const title = cleanText(item?.nama);
      if (!title) return;
      const content = [
        cleanText(item?.deskripsi),
        item?.bahan ? `Bahan Utama: ${cleanText(item.bahan)}.` : '',
        item?.asal ? `Asal Wilayah: ${cleanText(item.asal)}.` : '',
        item?.nilaiBudaya ? `Nilai Budaya: ${cleanText(item.nilaiBudaya)}.` : ''
      ].filter(Boolean).join('\n\n');

      if (seenStaticTitles.has(normalizeText(title))) return;
      corpus.push({
        id: item?.id || `kuliner-${idx}`,
        sourceType: 'encyclopedia',
        category: 'Kuliner Tradisional',
        categoryKey: 'kuliner',
        title,
        subtitle: `${cleanText(item?.kategori)} • ${cleanText(item?.asal)}`,
        summary: cleanText(item?.deskripsi),
        content,
        tags: ['kuliner', 'makanan', 'masakan', 'seruit', 'gulai taboh', 'tempoyak', 'sambal', item?.asal, item?.bahan].filter(Boolean),
        routeCategory: 'kuliner'
      });
    });
  }

  // 6. Kudapan Kue & Minuman Khas Lampung (FIXED field names: kategori, bahan, asal, deskripsi, sejarahTradisi)
  if (Array.isArray(KUDAPAN_MINUMAN_DATA)) {
    KUDAPAN_MINUMAN_DATA.forEach((item, idx) => {
      const title = cleanText(item?.nama);
      if (!title) return;
      const content = [
        cleanText(item?.deskripsi),
        item?.bahan ? `Bahan: ${cleanText(item.bahan)}.` : '',
        item?.asal ? `Asal Daerah: ${cleanText(item.asal)}.` : '',
        item?.sejarahTradisi ? `Sejarah & Tradisi: ${cleanText(item.sejarahTradisi)}.` : ''
      ].filter(Boolean).join('\n\n');

      if (seenStaticTitles.has(normalizeText(title))) return;
      corpus.push({
        id: item?.id || `kudapan-${idx}`,
        sourceType: 'encyclopedia',
        category: 'Kudapan & Minuman Khas',
        categoryKey: 'ekonomi',
        title,
        subtitle: `${cleanText(item?.kategori)} • ${cleanText(item?.asal)}`,
        summary: cleanText(item?.deskripsi),
        content,
        tags: ['kudapan', 'kue', 'minuman', 'kopi', 'robusta', 'kue tat', 'sekubal', 'bebai makhing', 'lempok', 'lapis legit', 'engkak', 'serbat kweni', item?.asal].filter(Boolean),
        routeCategory: 'ekonomi'
      });
    });
  }

  // 7. Wilayah 15 Kabupaten/Kota (FIXED field names: jenis, ibuKota, luas, penduduk, kecamatan, kelurahan, potensi, sejarah)
  if (Array.isArray(WILAYAH_DATA)) {
    WILAYAH_DATA.forEach((item, idx) => {
      const title = cleanText(item?.nama);
      if (!title) return;
      const content = [
        `${title} (${cleanText(item?.jenis)}), Ibu Kota: ${cleanText(item?.ibuKota)}.`,
        `Luas Wilayah: ${cleanText(item?.luas)} | Penduduk: ${cleanText(item?.penduduk)} | Kecamatan: ${cleanText(item?.kecamatan)} | Desa/Kelurahan: ${cleanText(item?.kelurahan)}.`,
        item?.potensi ? `Potensi Utama: ${cleanText(item.potensi)}.` : '',
        item?.sejarah ? `Sejarah Singkat: ${cleanText(item.sejarah)}.` : ''
      ].filter(Boolean).join('\n\n');

      corpus.push({
        id: item?.id || `wil-${idx}`,
        sourceType: 'encyclopedia',
        category: 'Wilayah Administratif',
        categoryKey: 'wilayah',
        title,
        subtitle: `Ibu Kota: ${cleanText(item?.ibuKota)} • Luas: ${cleanText(item?.luas)} • Penduduk: ${cleanText(item?.penduduk)}`,
        summary: cleanText(item?.potensi || item?.sejarah),
        content,
        tags: ['wilayah', 'kabupaten', 'kota', 'daerah', item?.ibuKota, item?.jenis, title].filter(Boolean),
        routeCategory: 'wilayah'
      });
    });
  }

  // 8. Warisan & Cagar Budaya (FIXED field names: periode, lokasi, ringkasan, deskripsi, status, artefakUtama, poinPenting)
  if (Array.isArray(WARISAN_BUDAYA_DATA)) {
    WARISAN_BUDAYA_DATA.forEach((item, idx) => {
      const title = cleanText(item?.nama);
      if (!title) return;
      const poin = Array.isArray(item?.poinPenting) ? `Poin Penting: ${item.poinPenting.join('; ')}.` : '';
      const content = [
        cleanText(item?.ringkasan),
        cleanText(item?.deskripsi),
        item?.lokasi ? `Lokasi: ${cleanText(item.lokasi)}.` : '',
        item?.periode ? `Periode: ${cleanText(item.periode)}.` : '',
        item?.artefakUtama ? `Artefak Utama: ${cleanText(item.artefakUtama)}.` : '',
        item?.status ? `Status: ${cleanText(item.status)}.` : '',
        poin
      ].filter(Boolean).join('\n\n');

      corpus.push({
        id: item?.id || `warisan-${idx}`,
        sourceType: 'encyclopedia',
        category: 'Warisan & Cagar Budaya',
        categoryKey: 'warisan',
        title,
        subtitle: `${cleanText(item?.kategori)} • ${cleanText(item?.lokasi)} (${cleanText(item?.periode)})`,
        summary: cleanText(item?.ringkasan || item?.deskripsi),
        content,
        tags: ['warisan', 'cagar budaya', 'situs', 'megalitikum', 'tapis', 'siger', 'nuwo sesat', 'pugung raharjo', item?.lokasi].filter(Boolean),
        routeCategory: 'warisan'
      });
    });
  }

  // 9. Alam & Lingkungan (FIXED field names: kategori, ringkasan, deskripsi, lokasi, luas, status, floraFauna, poinPenting)
  if (Array.isArray(ALAM_LINGKUNGAN_DATA)) {
    ALAM_LINGKUNGAN_DATA.forEach((item, idx) => {
      const title = cleanText(item?.nama);
      if (!title) return;
      const poin = Array.isArray(item?.poinPenting) ? `Poin Penting: ${item.poinPenting.join('; ')}.` : '';
      const content = [
        cleanText(item?.ringkasan),
        cleanText(item?.deskripsi),
        item?.lokasi ? `Lokasi: ${cleanText(item.lokasi)} (Luas: ${cleanText(item.luas)}).` : '',
        item?.status ? `Status Konservasi: ${cleanText(item.status)}.` : '',
        item?.floraFauna ? `Flora & Fauna: ${cleanText(item.floraFauna)}.` : '',
        poin
      ].filter(Boolean).join('\n\n');

      corpus.push({
        id: item?.id || `alam-${idx}`,
        sourceType: 'encyclopedia',
        category: 'Alam & Lingkungan',
        categoryKey: 'alam',
        title,
        subtitle: `${cleanText(item?.kategori)} • ${cleanText(item?.lokasi)}`,
        summary: cleanText(item?.ringkasan),
        content,
        tags: ['alam', 'lingkungan', 'gunung', 'danau', 'taman nasional', 'krakatau', 'ranau', 'way kambas', 'bukit barisan', item?.lokasi].filter(Boolean),
        routeCategory: 'alam'
      });
    });
  }

  // 10. Flora & Fauna Khas (FIXED field names: taksonomi, statusKonservasi, habitat, ringkasan, deskripsi, peranEkologi, ancaman, poinPenting)
  if (Array.isArray(FLORA_FAUNA_DATA)) {
    FLORA_FAUNA_DATA.forEach((item, idx) => {
      const title = cleanText(item?.nama);
      if (!title || seenStaticTitles.has(normalizeText(title))) return;
      const poin = Array.isArray(item?.poinPenting) ? `Poin Penting: ${item.poinPenting.join('; ')}.` : '';
      const content = [
        cleanText(item?.ringkasan),
        cleanText(item?.deskripsi),
        item?.taksonomi ? `Taksonomi: ${cleanText(item.taksonomi)}.` : '',
        item?.habitat ? `Habitat: ${cleanText(item.habitat)}.` : '',
        item?.statusKonservasi ? `Status Konservasi: ${cleanText(item.statusKonservasi)}.` : '',
        item?.peranEkologi ? `Peran Ekologis: ${cleanText(item.peranEkologi)}.` : '',
        item?.ancaman ? `Ancaman: ${cleanText(item.ancaman)}.` : '',
        poin
      ].filter(Boolean).join('\n\n');

      corpus.push({
        id: item?.id || `fauna-${idx}`,
        sourceType: 'encyclopedia',
        category: 'Flora & Fauna',
        categoryKey: 'peta',
        title,
        subtitle: `${cleanText(item?.taksonomi)} • Status: ${cleanText(item?.statusKonservasi)}`,
        summary: cleanText(item?.ringkasan || item?.peranEkologi),
        content,
        tags: ['flora', 'fauna', 'hewan', 'satwa', 'tumbuhan', 'gajah', 'badak', 'harimau', 'tapir', 'bunga bangkai', 'anggrek', item?.habitat].filter(Boolean),
        routeCategory: 'peta'
      });
    });
  }

  // 11. Wisata & Geowisata (FIXED field names: lokasi, jamOperasional, hargaTiket, deskripsi, fasilitas, poinPenting)
  if (Array.isArray(WISATA_DATA)) {
    WISATA_DATA.forEach((item, idx) => {
      const title = cleanText(item?.nama);
      if (!title) return;
      const poin = Array.isArray(item?.poinPenting) ? `Daya Tarik Utama: ${item.poinPenting.join('; ')}.` : '';
      const content = [
        cleanText(item?.deskripsi),
        `Lokasi: ${cleanText(item?.lokasi)}.`,
        item?.jamOperasional ? `Jam Operasional: ${cleanText(item.jamOperasional)}.` : '',
        item?.hargaTiket ? `Harga Tiket: ${cleanText(item.hargaTiket)}.` : '',
        item?.fasilitas ? `Fasilitas: ${cleanText(item.fasilitas)}.` : '',
        poin
      ].filter(Boolean).join('\n\n');

      if (seenStaticTitles.has(normalizeText(title))) {
        const existing = corpus.find(c => c.sourceType === 'article' && normalizeText(c.title) === normalizeText(title));
        if (existing) existing.content = content;
        return;
      }

      corpus.push({
        id: item?.id || `wisata-${idx}`,
        sourceType: 'encyclopedia',
        category: 'Wisata & Geowisata',
        categoryKey: 'wisata',
        title,
        subtitle: `${cleanText(item?.kategori)} • ${cleanText(item?.lokasi)}`,
        summary: cleanText(item?.deskripsi),
        content,
        tags: ['wisata', 'geowisata', 'pantai', 'pulau', 'pahawang', 'kiluan', 'gigi hiu', 'krui', 'way lalaan', 'puncak mas', item?.lokasi].filter(Boolean),
        routeCategory: 'wisata'
      });
    });
  }

  // 12. Pendidikan & Sains Lampung (PREVIOUSLY MISSING!)
  if (Array.isArray(PENDIDIKAN_SAINS_DATA)) {
    PENDIDIKAN_SAINS_DATA.forEach((item, idx) => {
      const title = cleanText(item?.nama);
      if (!title) return;
      const poin = Array.isArray(item?.poinPenting) ? `Keunggulan: ${item.poinPenting.join('; ')}.` : '';
      const content = [
        cleanText(item?.ringkasan),
        cleanText(item?.deskripsi),
        `Lokasi: ${cleanText(item?.lokasi)} | Berdiri: ${cleanText(item?.tahunBerdiri)}.`,
        item?.status ? `Status: ${cleanText(item.status)}.` : '',
        item?.fakultasRiset ? `Fakultas & Riset: ${cleanText(item.fakultasRiset)}.` : '',
        poin
      ].filter(Boolean).join('\n\n');

      if (seenStaticTitles.has(normalizeText(title))) {
        const existing = corpus.find(c => c.sourceType === 'article' && normalizeText(c.title) === normalizeText(title));
        if (existing && content.length > existing.content.length) existing.content = content;
        return;
      }

      corpus.push({
        id: item?.id || `pen-${idx}`,
        sourceType: 'encyclopedia',
        category: 'Pendidikan & Sains',
        categoryKey: 'pendidikan',
        title,
        subtitle: `${cleanText(item?.kategori)} • Berdiri ${cleanText(item?.tahunBerdiri)}`,
        summary: cleanText(item?.ringkasan),
        content,
        tags: ['pendidikan', 'sains', 'kampus', 'universitas', 'unila', 'itera', 'uin', 'oail', 'kebun raya liwa', 'balai bahasa', item?.lokasi].filter(Boolean),
        routeCategory: 'pendidikan'
      });
    });
  }

  // 13. Lampung Masa Depan (PREVIOUSLY MISSING!)
  if (Array.isArray(LAMPUNG_MASA_DEPAN_DATA)) {
    LAMPUNG_MASA_DEPAN_DATA.forEach((item, idx) => {
      const title = cleanText(item?.judul);
      if (!title) return;
      const poin = Array.isArray(item?.poinStrategis) ? `Poin Strategis: ${item.poinStrategis.join('; ')}.` : '';
      const content = [
        cleanText(item?.ringkasan),
        cleanText(item?.deskripsi),
        `Bidang: ${cleanText(item?.bidang)} | Target: ${cleanText(item?.targetTahun)} | Lokasi: ${cleanText(item?.lokasi)}.`,
        item?.indikatorDampak ? `Indikator Dampak: ${cleanText(item.indikatorDampak)}.` : '',
        poin
      ].filter(Boolean).join('\n\n');

      corpus.push({
        id: item?.id || `fut-${idx}`,
        sourceType: 'encyclopedia',
        category: 'Lampung Masa Depan',
        categoryKey: 'masaDepan',
        title,
        subtitle: `${cleanText(item?.bidang)} (${cleanText(item?.targetTahun)})`,
        summary: cleanText(item?.ringkasan),
        content,
        tags: ['masa depan', '2045', 'bakauheni harbour city', 'bhc', 'way pisang', 'geothermal', 'smart province', 'iot', 'ai', item?.lokasi].filter(Boolean),
        routeCategory: 'data'
      });
    });
  }

  // 14. Statistik Ekonomi & Lampung Dalam Data (PREVIOUSLY MISSING!)
  if (LAMPUNG_DALAM_DATA && LAMPUNG_DALAM_DATA.ringkasan) {
    const r = LAMPUNG_DALAM_DATA.ringkasan;
    const tabelLines = Array.isArray(LAMPUNG_DALAM_DATA.tabelStatistik)
      ? LAMPUNG_DALAM_DATA.tabelStatistik.map(t => `- ${t.indikator} (${t.tahun}): ${t.nilai} ${t.satuan} (${t.sumber})`).join('\n')
      : '';
    const sektorLines = Array.isArray(EKONOMI_STATISTICS)
      ? EKONOMI_STATISTICS.map(s => `- ${s.sektor}: ${s.kontribusi}% (${s.nilai}) — ${s.rincian}`).join('\n')
      : '';

    corpus.push({
      id: 'lampung-dalam-data-statistik',
      sourceType: 'encyclopedia',
      category: 'Lampung Dalam Data & Ekonomi',
      categoryKey: 'data',
      title: 'Statistik Demografi, PDRB, IPM & Ekonomi Provinsi Lampung',
      subtitle: `Penduduk: ${r.penduduk} • PDRB: ${r.pdrbHargaBerlaku} • Pertumbuhan: ${r.pertumbuhanEkonomi}`,
      summary: `Provinsi Lampung memiliki luas ${r.luasWilayah}, ${r.kabupaten} kabupaten dan ${r.kota} kota (${r.kecamatan} kecamatan, ${r.desaKelurahan} desa/kelurahan), penduduk ${r.penduduk}, serta PDRB ${r.pdrbHargaBerlaku}.`,
      content: `Indikator Utama Lampung:\n${tabelLines}\n\nStruktur Sektor Ekonomi Lampung:\n${sektorLines}`,
      tags: ['statistik', 'data', 'pdrb', 'ekonomi', 'penduduk', 'ipm', 'bps', 'kopi', 'padi', 'singkong', 'ekspor', 'pertumbuhan ekonomi'],
      routeCategory: 'data'
    });
  }

  // 15. Adat Daur Hidup: Kelahiran, Perkawinan & Kematian (PREVIOUSLY MISSING!)
  if (SIKLUS_HIDUP_DATA) {
    const groups = [
      { key: 'kelahiran', label: 'Adat Kelahiran' },
      { key: 'perkawinan', label: 'Adat Perkawinan' },
      { key: 'kematian', label: 'Adat Kematian & Waris' }
    ];
    groups.forEach(({ key, label }) => {
      const items = SIKLUS_HIDUP_DATA[key];
      if (!Array.isArray(items)) return;
      items.forEach((item, idx) => {
        const tahapan = Array.isArray(item?.tahapan) ? `Tahapan Prosesi:\n${item.tahapan.map((t, i) => `${i + 1}. ${t}`).join('\n')}` : '';
        corpus.push({
          id: item?.id || `siklus-${key}-${idx}`,
          sourceType: 'encyclopedia',
          category: `Daur Hidup • ${label}`,
          categoryKey: 'kelahiran',
          title: cleanText(item?.ritual),
          subtitle: `${label} (${cleanText(item?.kategori)})`,
          summary: cleanText(item?.deskripsi),
          content: [
            cleanText(item?.deskripsi),
            tahapan,
            item?.simbol ? `Simbol Adat: ${cleanText(item.simbol)}.` : '',
            item?.sumber ? `Sumber: ${cleanText(item.sumber)}` : ''
          ].filter(Boolean).join('\n\n'),
          tags: ['adat', 'daur hidup', 'kelahiran', 'perkawinan', 'pernikahan', 'kematian', 'waris', 'begawi', 'cakak pepadun', 'semanda', 'ngantak balak', 'nganik', label, item?.kategori].filter(Boolean),
          routeCategory: 'alam'
        });
      });
    });
  }

  // 16. Oleh-Oleh Khas Lampung (PREVIOUSLY MISSING!)
  if (OLEHOLEH_DATA) {
    Object.values(OLEHOLEH_DATA).forEach((group) => {
      if (!Array.isArray(group)) return;
      group.forEach((item, idx) => {
        corpus.push({
          id: `oleholeh-${item?.id || idx}`,
          sourceType: 'encyclopedia',
          category: 'Oleh-Oleh Khas Lampung',
          categoryKey: 'olehOleh',
          title: cleanText(item?.nama),
          subtitle: `${cleanText(item?.kategori)} • Kisaran Harga: ${cleanText(item?.harga)}`,
          summary: cleanText(item?.deskripsi),
          content: [
            cleanText(item?.deskripsi),
            item?.ciriKhas ? `Ciri Khas: ${cleanText(item.ciriKhas)}.` : '',
            item?.harga ? `Kisaran Harga: ${cleanText(item.harga)}.` : '',
            item?.lokasiBeli ? `Lokasi Pembelian: ${cleanText(item.lokasiBeli)}.` : '',
            item?.pengakuan ? `Pengakuan: ${cleanText(item.pengakuan)}.` : '',
            item?.tips ? `Tips Membeli: ${cleanText(item.tips)}.` : ''
          ].filter(Boolean).join('\n\n'),
          tags: ['oleh oleh', 'oleh-oleh', 'suvenir', 'belanja', 'tapis', 'keripik pisang', 'kopi robusta', 'lada hitam', 'tempoyak', 'dodol', 'siger', 'batik lampung', 'anyaman', item?.kategori].filter(Boolean),
          routeCategory: 'warisan'
        });
      });
    });
  }

  // 17. Bahasa & Kamus Lampung (merge DB kamus + static dictionary)
  const kamusSource = Array.isArray(liveKnowledgeState.kamus) && liveKnowledgeState.kamus.length > 0
    ? liveKnowledgeState.kamus
    : (Array.isArray(BAHASA_AKSARA_DICTIONARY) ? BAHASA_AKSARA_DICTIONARY : []);

  kamusSource.forEach((item, idx) => {
    corpus.push({
      id: `bahasa-${item?.id || idx}`,
      sourceType: 'encyclopedia',
      category: 'Bahasa & Kamus Lampung',
      categoryKey: 'bahasa',
      title: `Kamus: ${cleanText(item?.ind)} = ${cleanText(item?.lmpA)} / ${cleanText(item?.lmpO)}`,
      subtitle: `Dialek Api (A): ${cleanText(item?.lmpA)} • Dialek Nyow (O): ${cleanText(item?.lmpO)} • Aksara: ${cleanText(item?.aksara)}`,
      summary: `Bahasa Indonesia "${cleanText(item?.ind)}" dalam Bahasa Lampung adalah "${cleanText(item?.lmpA)}" (Dialek Api/A) atau "${cleanText(item?.lmpO)}" (Dialek Nyow/O).`,
      content: `Arti kata "${cleanText(item?.ind)}" dalam Bahasa Lampung:\n- Dialek Api (A): ${cleanText(item?.lmpA)}\n- Dialek Nyow (O): ${cleanText(item?.lmpO)}\n- Aksara Had Lampung: ${cleanText(item?.aksara)}\n- Contoh kalimat: "${cleanText(item?.contoh)}"`,
      tags: ['bahasa', 'kamus', 'aksara', 'kosakata', 'dialek', 'terjemahan', cleanText(item?.ind), cleanText(item?.lmpA), cleanText(item?.lmpO)].filter(Boolean),
      routeCategory: 'bahasa'
    });
  });

  // 18. Peribahasa, Pantun & Bahasa Gaul Lampung (FIXED field names + added Pantun & Bahasa Gaul!)
  if (PERIBAHASA_PANTUN_GAUL_DATA) {
    if (Array.isArray(PERIBAHASA_PANTUN_GAUL_DATA.peribahasa)) {
      PERIBAHASA_PANTUN_GAUL_DATA.peribahasa.forEach((p, idx) => {
        corpus.push({
          id: p?.id || `peribahasa-${idx}`,
          sourceType: 'encyclopedia',
          category: 'Peribahasa Lampung',
          categoryKey: 'data',
          title: cleanText(p?.ungkapan),
          subtitle: `Arti: ${cleanText(p?.artian)} • ${cleanText(p?.kategori)}`,
          summary: cleanText(p?.maknaBudaya),
          content: `Peribahasa Lampung: "${cleanText(p?.ungkapan)}"\nArti: "${cleanText(p?.artian)}"\nMakna Budaya: ${cleanText(p?.maknaBudaya)}\nKategori: ${cleanText(p?.kategori)}`,
          tags: ['peribahasa', 'pepatah', 'sastra', 'falsafah', 'nasihat', cleanText(p?.ungkapan), cleanText(p?.kategori)].filter(Boolean),
          routeCategory: 'data'
        });
      });
    }

    if (Array.isArray(PERIBAHASA_PANTUN_GAUL_DATA.pantun)) {
      PERIBAHASA_PANTUN_GAUL_DATA.pantun.forEach((p, idx) => {
        corpus.push({
          id: p?.id || `pantun-${idx}`,
          sourceType: 'encyclopedia',
          category: 'Pantun & Sastra Lisan',
          categoryKey: 'data',
          title: cleanText(p?.jenis),
          subtitle: 'Sastra Lisan Lampung (Segata / Pisaan / Bandung / Wawancan)',
          summary: cleanText(p?.makna),
          content: `Jenis Pantun: ${cleanText(p?.jenis)}\n\nBait Lampung:\n${cleanText(p?.baitLampung)}\n\nTerjemahan:\n${cleanText(p?.terjemahan)}\n\nMakna: ${cleanText(p?.makna)}`,
          tags: ['pantun', 'segata', 'pisaan', 'bandung', 'wawancan', 'sastra lisan', cleanText(p?.jenis)].filter(Boolean),
          routeCategory: 'data'
        });
      });
    }

    if (Array.isArray(PERIBAHASA_PANTUN_GAUL_DATA.bahasaGaul)) {
      PERIBAHASA_PANTUN_GAUL_DATA.bahasaGaul.forEach((g, idx) => {
        corpus.push({
          id: g?.id || `gaul-${idx}`,
          sourceType: 'encyclopedia',
          category: 'Bahasa Gaul Lampung',
          categoryKey: 'data',
          title: `Bahasa Gaul: ${cleanText(g?.istilah)}`,
          subtitle: `${cleanText(g?.ragam)} • Arti: ${cleanText(g?.arti)}`,
          summary: `"${cleanText(g?.istilah)}" berarti "${cleanText(g?.arti)}". Contoh: "${cleanText(g?.contoh)}"`,
          content: `Istilah Gaul Lampung: ${cleanText(g?.istilah)} (${cleanText(g?.ragam)})\nArti: ${cleanText(g?.arti)}\nContoh: "${cleanText(g?.contoh)}"\nAsal Usul: ${cleanText(g?.asalUsul)}`,
          tags: ['bahasa gaul', 'slank', 'prokem', 'anak muda', cleanText(g?.istilah), cleanText(g?.arti)].filter(Boolean),
          routeCategory: 'data'
        });
      });
    }
  }

  // 19. Aksara Lampung (20 Kelabai Surat + 10 Benah Surat)
  if (Array.isArray(AKSARA_KELABAI_SURAT)) {
    const kelabaiList = AKSARA_KELABAI_SURAT.map(k => `${k.nama} (${k.aksara})`).join(', ');
    const benahList = Array.isArray(AKSARA_BENAH_SURAT)
      ? AKSARA_BENAH_SURAT.map(b => `${b.nama} (${b.simbol}, letak ${b.letak}, bunyi ${b.bunyi}, contoh: ${b.contoh})`).join('; ')
      : '';

    corpus.push({
      id: 'aksara-kelabai-benah-surat',
      sourceType: 'encyclopedia',
      category: 'Aksara Had Lampung',
      categoryKey: 'bahasa',
      title: '20 Kelabai Surat (Induk Huruf) & Benah Surat (Anak Huruf) Aksara Lampung',
      subtitle: 'Standar Resmi Aksara Had Lampung (KaGaNga)',
      summary: `Aksara Lampung (Had Lampung) terdiri dari 20 Induk Huruf (Kelabai Surat) dan ${AKSARA_BENAH_SURAT?.length || 10} Anak Huruf (Benah Surat).`,
      content: `20 Induk Huruf (Kelabai Surat): ${kelabaiList}.\n\nAnak Huruf / Tanda Bunyi (Benah Surat): ${benahList}.`,
      tags: ['aksara', 'had lampung', 'kelabai surat', 'benah surat', 'induk huruf', 'anak huruf', 'kaganga', 'tulisan lampung'],
      routeCategory: 'bahasa'
    });
  }

  cachedStats = {
    totalEntries: corpus.length,
    books: liveBooks.length,
    articles: liveArticles.length,
    contributors: liveContributors.length,
    syncedFromDb: liveKnowledgeState.syncedFromDb
  };

  return corpus;
};

export const getCorpus = () => {
  if (!cachedCorpus) {
    cachedCorpus = buildKnowledgeCorpus();
  }
  return cachedCorpus;
};

export const getKnowledgeStats = () => {
  if (!cachedCorpus) getCorpus();
  return { ...cachedStats };
};

/**
 * Intelligent Retrieval Engine (RAG)
 * Searches across ALL live uploaded books, articles, contributor entries, and static datasets.
 */
export const retrieveKnowledge = (query, limit = 6) => {
  if (!query || typeof query !== 'string') return [];

  const corpus = getCorpus();
  const rawQ = query.trim().toLowerCase();
  const normalizedQ = normalizeText(rawQ);
  if (!normalizedQ) return [];

  // Keep meaningful tokens >= 2 chars (so IPM, OAIL, UIN, BHC, Tat, Bab, AI are preserved)
  const tokens = normalizedQ
    .split(/\s+/)
    .filter(w => w.length >= 2 && !STOP_WORDS.has(w));

  const isBookCatalogQuery = /daftar buku|koleksi buku|katalog|berapa buku|jumlah buku|buku apa saja|buku yang diupload|perpustakaan digital|daftar pdf/i.test(rawQ);
  const isUploadedQuery = /buku|pdf|perpustakaan|bab\s*\d+|cover|kata pengantar|admi syarif|ipm|artikel|kontributor|diupload|upload/i.test(rawQ);

  // Intent category affinities
  const intentBoosts = {
    perpustakaan: /buku|pdf|perpustakaan|pustaka|dokumen|unduh|download|bab\s*\d+|kata pengantar|cover|admi syarif|ipm/i.test(rawQ),
    sejarah: /sejarah|abad|purba|kerajaan|perang|penjajahan|belanda|megalitikum|sekala brak/i.test(rawQ),
    tentang: /adat|saibatin|pepadun|piil|pesenggiri|falsafah|nemui|nyimah|suku|marga|sang bumi/i.test(rawQ),
    tokoh: /tokoh|pahlawan|radin inten|pejuang|gubernur|biografi|admi syarif|zainal abidin|gele harun|sumantri/i.test(rawQ),
    seni: /tari|musik|tarian|alat musik|gamolan|bedana|cangget|melinting|sigeh|sekura|gitar tunggal/i.test(rawQ),
    kuliner: /makan|kuliner|resep|masak|seruit|taboh|tempoyak|sambal|ikan|pandap|umbu/i.test(rawQ),
    ekonomi: /kudapan|kue|minuman|tat|bebai|makhing|maghing|babang|ketimus|sekubal|lempok|juadah|wajik|dodol|sagon|lapis legit|engkak|serbat|kweni|wedang|kopi/i.test(rawQ),
    wilayah: /kabupaten|kota|daerah|ibukota|wilayah|bandar lampung|metro|pesawaran|pringsewu|tanggamus|pesisir barat|way kanan|mesuji|tulang bawang/i.test(rawQ),
    warisan: /tapis|siger|kain|tenun|nuwo sesat|lamban pesagi|arsitektur|cagar budaya|pugung raharjo|batu brak|prasasti/i.test(rawQ),
    alam: /alam|gunung|krakatau|danau|ranau|rajabasa|taman nasional|konservasi|bukit barisan/i.test(rawQ),
    peta: /gajah|badak|harimau|tapir|satwa|fauna|flora|anggrek|bunga bangkai|damar|way kambas/i.test(rawQ),
    wisata: /wisata|geowisata|pantai|pulau|pahawang|kiluan|gigi hiu|krui|tanjung setia|way lalaan|puncak mas|liburan|destinasi/i.test(rawQ),
    pendidikan: /pendidikan|sains|kampus|universitas|unila|itera|uin|oail|observatorium|kebun raya|balai bahasa|ipm/i.test(rawQ),
    masaDepan: /masa depan|2045|bakauheni|harbour city|bhc|way pisang|geothermal|panas bumi|smart province|iot/i.test(rawQ),
    kelahiran: /kelahiran|perkawinan|pernikahan|kematian|waris|daur hidup|begawi|semanda|ngantak|nganik|sedekah kubur|juluk/i.test(rawQ),
    olehOleh: /oleh oleh|oleh-oleh|suvenir|belanja|keripik pisang|lada hitam|batik lampung|anyaman/i.test(rawQ),
    bahasa: /bahasa|aksara|arti kata|kamus|dialek|had lampung|kelabai|benah surat|kaganga/i.test(rawQ),
    data: /pantun|peribahasa|pepatah|gaul|yay|helau|segata|pisaan|statistik|pdrb|penduduk|bps/i.test(rawQ),
    kontributor: /kontributor|kontribusi|nyeser|komunitas/i.test(rawQ)
  };

  const scored = corpus.map((item) => {
    let score = 0;
    const titleNorm = normalizeText(item.title);
    const subtitleNorm = normalizeText(item.subtitle);
    const summaryNorm = normalizeText(item.summary);
    const contentNorm = normalizeText(item.content);
    const categoryNorm = normalizeText(item.category);
    const tagsNorm = (item.tags || []).map(t => normalizeText(t)).join(' ');

    // 1. Exact phrase matches
    if (normalizedQ.length >= 3 && titleNorm.includes(normalizedQ)) score += 95;
    if (normalizedQ.length >= 3 && tagsNorm.includes(normalizedQ)) score += 50;
    if (normalizedQ.length >= 3 && summaryNorm.includes(normalizedQ)) score += 35;
    if (normalizedQ.length >= 4 && contentNorm.includes(normalizedQ)) score += 25;

    // 2. Token-level matching with coverage bonus
    let matchedTokenCount = 0;
    tokens.forEach((tok) => {
      let tokMatched = false;
      const wordBoundaryRegex = new RegExp(`\\b${tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i');

      if (titleNorm === tok) {
        score += 55;
        tokMatched = true;
      } else if (wordBoundaryRegex.test(titleNorm)) {
        score += 32;
        tokMatched = true;
      } else if (titleNorm.includes(tok)) {
        score += 20;
        tokMatched = true;
      }

      if (subtitleNorm.includes(tok) || categoryNorm.includes(tok)) {
        score += 14;
        tokMatched = true;
      }

      if (wordBoundaryRegex.test(tagsNorm)) {
        score += 18;
        tokMatched = true;
      } else if (tagsNorm.includes(tok)) {
        score += 10;
        tokMatched = true;
      }

      if (summaryNorm.includes(tok)) {
        score += 10;
        tokMatched = true;
      } else if (contentNorm.includes(tok)) {
        score += 6;
        tokMatched = true;
      }

      if (tokMatched) matchedTokenCount++;
    });

    // Multi-token coverage bonus (strongly rewards documents matching ALL query keywords)
    if (tokens.length >= 2 && matchedTokenCount === tokens.length) {
      score += 35;
    } else if (tokens.length >= 3 && matchedTokenCount >= tokens.length - 1) {
      score += 18;
    }

    // 3. Category intent boost
    if (item.categoryKey && intentBoosts[item.categoryKey]) {
      score += 22;
    }

    // 4. Boost catalog summaries for list/count queries, and live uploaded items for book/article queries
    if (isBookCatalogQuery && item.sourceType === 'catalog_summary') {
      score += 55;
    }
    if (isUploadedQuery && item.isUploaded) {
      score += 12;
    }

    return { item, score };
  });

  // Sort descending and deduplicate near-identical entries
  const sorted = scored
    .filter(res => res.score > 10)
    .sort((a, b) => b.score - a.score);

  const selected = [];
  const seenKeys = new Set();

  for (const entry of sorted) {
    const dedupeKey = `${entry.item.sourceType}:${normalizeText(entry.item.title)}`;
    if (seenKeys.has(dedupeKey)) continue;
    seenKeys.add(dedupeKey);
    selected.push(entry.item);
    if (selected.length >= limit) break;
  }

  return selected;
};

/**
 * Format retrieved RAG knowledge entries into a rich, structured system prompt context block for the LLM
 */
export const formatRAGContext = (items) => {
  const stats = getKnowledgeStats();
  const header = `[RINGKASAN BASIS DATA WEB SAAT INI]: Total ${stats.totalEntries} entri terindeks (${stats.books} buku PDF Perpustakaan Digital, ${stats.articles} artikel pengetahuan, ${stats.contributors} artikel kontributor, dan dataset lengkap Ensiklopedia Lampung). Status sinkronisasi DB: ${stats.syncedFromDb ? 'Terhubung Live MySQL' : 'Cache Lokal'}.\n\n`;

  if (!items || items.length === 0) {
    return `${header}Tidak ada entri spesifik yang cocok langsung dengan kata kunci di indeks web, namun Anda tetap dapat merujuk pada ringkasan isi web di atas dan pengetahuan budaya Lampung yang akurat.`;
  }

  const docsBlock = items.map((doc, idx) => {
    const sourceLabel = doc.sourceType === 'book'
      ? 'Buku PDF Perpustakaan Digital (Terupload)'
      : doc.sourceType === 'article'
        ? 'Artikel Pengetahuan Web (Database)'
        : doc.sourceType === 'contributor'
          ? 'Artikel Portal Kontributor'
          : doc.sourceType === 'catalog_summary'
            ? 'Katalog Koleksi Terupload'
            : 'Entri Ensiklopedia Lampung';

    const contentTrimmed = doc.content && doc.content.length > 1600
      ? doc.content.slice(0, 1600) + '...'
      : doc.content;

    return `[DOKUMEN ${idx + 1} — ${sourceLabel}]:
Kategori: ${doc.category}
Judul: ${doc.title}
Subjudul: ${doc.subtitle || '-'}
Ringkasan: ${doc.summary}
Isi / Rincian Lengkap:
${contentTrimmed}
${doc.filePdf ? `File PDF: ${doc.filePdf}` : ''}
Navigasi Menu: #${doc.routeCategory}
---`;
  }).join('\n\n');

  return header + docsBlock;
};

/**
 * Smart Local RAG Synthesizer (used when Gemini API key is not configured or as fallback).
 * Generates accurate, well-structured responses directly from uploaded books, articles, and encyclopedia data.
 */
export const generateLocalRAGResponse = (query, retrievedItems) => {
  const stats = getKnowledgeStats();
  const rawQ = cleanText(query).toLowerCase();

  // Handle simple greetings / general help queries
  if (/^(hai|halo|hello|hi|tabik pun|selamat pagi|selamat siang|selamat sore|selamat malam|apa kabar|siapa kamu|kamu bisa apa)[\s!?.]*$/i.test(rawQ)) {
    return {
      text: `Tabik Pun! 🙏\n\nSaya **Muli AI**, asisten virtual Ensiklopedia Lampung Digital yang terhubung langsung dengan seluruh isi website (**${stats.books} buku PDF Perpustakaan Digital**, **${stats.articles} artikel pengetahuan**, dan seluruh khazanah budaya Lampung).\n\nAnda dapat menanyakan hal-hal seperti:\n- **Koleksi Perpustakaan Digital** (misal: *"Daftar buku PDF yang sudah diupload"* atau *"Buku kudapan karya Prof. Admi Syarif"*)\n- **Kudapan, Kue & Kuliner Khas** (Seruit, Gulai Taboh, Lapis Legit, Bebai Maghing, Sekubal, Kopi Robusta)\n- **Adat, Sejarah & Tokoh** (Piil Pesenggiri, Saibatin & Pepadun, Adat Kelahiran/Perkawinan/Kematian, Radin Inten II)\n- **Pendidikan, Wisata & Data Lampung** (UNILA, ITERA, OAIL, Pahawang, IPM Lampung 2025, 15 Kabupaten/Kota)\n- **Bahasa, Aksara, Pantun & Peribahasa Lampung**`,
      sources: []
    };
  }

  if (!retrievedItems || retrievedItems.length === 0) {
    return {
      text: `Tabik Pun! 🙏\n\nMaaf, saya belum menemukan konten spesifik yang cocok dengan kata kunci **"${query}"** di dalam **${stats.totalEntries} entri** website saat ini (${stats.books} buku PDF & ${stats.articles} artikel).\n\nCoba gunakan kata kunci yang lebih spesifik, misalnya:\n- **Perpustakaan Digital**: *"Daftar buku PDF"*, *"Bab 1 Lapis Legit"*, *"IPM Lampung 2025"*, *"10 Oleh Oleh Khas Lampung"*\n- **Budaya & Adat**: *"Piil Pesenggiri"*, *"Begawi Cakak Pepadun"*, *"Tari Sigeh Penguten"*\n- **Kuliner & Kudapan**: *"Seruit"*, *"Kue Tat"*, *"Sekubal"*, *"Es Serbat Kweni"*\n- **Pendidikan & Wisata**: *"UNILA"*, *"ITERA"*, *"Pulau Pahawang"*, *"Way Kambas"*`,
      sources: []
    };
  }

  const primary = retrievedItems[0];
  const relatedBooks = retrievedItems.filter((item, i) => i > 0 && item.sourceType === 'book');
  const relatedOthers = retrievedItems.filter((item, i) => i > 0 && item.sourceType !== 'book');

  let text = `Tabik Pun! 🙏\n\n`;

  if (primary.sourceType === 'catalog_summary') {
    text += `Berikut rangkuman data terbaru langsung dari koleksi website **Ensiklopedia Lampung Digital**:\n\n`;
    text += `### ${primary.title}\n`;
    text += `${primary.content}\n\n`;
  } else if (primary.sourceType === 'book') {
    text += `Berikut informasi buku referensi yang telah diupload di **Perpustakaan Digital**:\n\n`;
    text += `### 📖 ${primary.title}\n`;
    text += `- **Penulis:** ${primary.penulis}\n`;
    text += `- **Penerbit:** ${primary.penerbit}\n`;
    text += `- **Tahun Terbit:** ${primary.tahun}\n`;
    text += `- **Kategori:** ${primary.bookCategory || primary.category}\n`;
    text += `- **Ukuran File:** ${primary.ukuran}\n\n`;
    if (primary.summary) {
      text += `**Ringkasan Dokumen:**\n${primary.summary}\n\n`;
    }
    const extraContent = primary.content
      .replace(/^Judul Buku PDF:.*?Ringkasan\/Abstrak:\s*/s, '')
      .replace(primary.summary, '')
      .trim();
    if (extraContent && extraContent.includes('Kutipan Isi Dokumen PDF:')) {
      const excerpt = extraContent.split('Kutipan Isi Dokumen PDF:')[1].split('Tersedia untuk dibaca')[0].trim();
      if (excerpt.length > 20) {
        text += `**Cuplikan Isi PDF:**\n${excerpt.slice(0, 750)}${excerpt.length > 750 ? '...' : ''}\n\n`;
      }
    }
    text += `*📥 Dokumen ini tersedia untuk dibaca & diunduh pada menu **Perpustakaan Digital**.*\n\n`;
  } else {
    const sourceBadge = primary.sourceType === 'article'
      ? 'Artikel Database Ensiklopedia'
      : primary.sourceType === 'contributor'
        ? 'Artikel Portal Kontributor'
        : 'Ensiklopedia Lampung Digital';

    text += `Berdasarkan isi **${sourceBadge}**, berikut penjelasan mengenai **${primary.title}**:\n\n`;
    if (primary.subtitle) {
      text += `📌 *${primary.subtitle}*\n\n`;
    }

    const bodyText = primary.content && primary.content.length > (primary.summary?.length || 0)
      ? primary.content
      : primary.summary;

    const cleanBody = bodyText.length > 1100 ? bodyText.slice(0, 1100).trim() + '...' : bodyText;
    text += `${cleanBody}\n\n`;
  }

  if (relatedBooks.length > 0) {
    text += `**📚 Buku PDF Terkait di Perpustakaan Digital:**\n`;
    relatedBooks.slice(0, 4).forEach((b) => {
      text += `- **${b.title}** — ${b.penulis} (${b.tahun}, ${b.ukuran})\n`;
    });
    text += `\n`;
  }

  if (relatedOthers.length > 0) {
    text += `**📑 Artikel & Entri Terkait Lainnya:**\n`;
    relatedOthers.slice(0, 3).forEach((o) => {
      const snippet = o.summary ? o.summary.slice(0, 120) : '';
      text += `- **${o.title}** (*${o.category}*)${snippet ? `: ${snippet}${o.summary.length > 120 ? '...' : ''}` : ''}\n`;
    });
    text += `\n`;
  }

  return {
    text: text.trim(),
    sources: retrievedItems.map(item => ({
      id: item.id,
      title: item.title,
      category: item.category,
      categoryKey: item.categoryKey,
      sourceType: item.sourceType,
      filePdf: item.filePdf || null,
      routeCategory: item.routeCategory
    }))
  };
};

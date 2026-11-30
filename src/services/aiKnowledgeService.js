// AI Knowledge Service & RAG Engine for Ensiklopedia Lampung Digital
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
  PERIBAHASA_PANTUN_GAUL_DATA,
  AKSARA_KELABAI_SURAT,
  AKSARA_BENAH_SURAT
} from '@/data/ensiklopediaData';

// Indonesian & localized stopwords for cleaner keyword matching
const STOP_WORDS = new Set([
  'yang', 'dan', 'di', 'ke', 'dari', 'adalah', 'tentang', 'apa', 'siapa', 'bagaimana',
  'jelaskan', 'ceritakan', 'dong', 'kak', 'min', 'apakah', 'itu', 'ini', 'pada', 'untuk',
  'dengan', 'bisa', 'tolong', 'mau', 'tanya', 'ada', 'saja', 'atau', 'seperti', 'dalam',
  'oleh', 'karena', 'bila', 'jika', 'hai', 'halo', 'selamat', 'pagi', 'siang', 'sore',
  'malam', 'tabik', 'pun', 'kamu', 'anda', 'saya', 'aku', 'kami', 'kita'
]);

// Helper to sanitize and normalize text
const cleanText = (val) => (val !== undefined && val !== null ? String(val).trim() : '');
const normalizeText = (text) => cleanText(text).toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ');

// Flatten and index all structured knowledge items from ensiklopediaData
const buildKnowledgeCorpus = () => {
  const corpus = [];

  // 1. Sejarah Lampung
  if (Array.isArray(SEJARAH_DATA)) {
    SEJARAH_DATA.forEach((item, idx) => {
      corpus.push({
        id: item?.id || `sej-${idx}`,
        category: 'Sejarah Lampung',
        categoryKey: 'sejarah',
        title: cleanText(item?.judul),
        subtitle: `${cleanText(item?.era)} (${cleanText(item?.tahun)})`,
        summary: cleanText(item?.ringkasan),
        content: `${cleanText(item?.ringkasan)} ${cleanText(item?.deskripsi)}`,
        tags: [item?.era, item?.tahun, 'sejarah', 'peradaban', 'kerajaan', 'kolonial', 'masa lalu'].filter(Boolean),
        routeCategory: 'sejarah'
      });
    });
  }

  // 2. Masyarakat & Falsafah Adat (Saibatin & Pepadun, Piil Pesenggiri)
  const adatList = Array.isArray(TENTANG_LAMPUNG_DATA) ? TENTANG_LAMPUNG_DATA : (Array.isArray(MASYARAKAT_ADAT_DATA) ? MASYARAKAT_ADAT_DATA : []);
  adatList.forEach((item, idx) => {
    corpus.push({
      id: item?.id || `adat-${idx}`,
      category: 'Masyarakat & Adat',
      categoryKey: 'tentang',
      title: cleanText(item?.judul),
      subtitle: cleanText(item?.falsafah || item?.subjudul),
      summary: cleanText(item?.ringkasan),
      content: `${cleanText(item?.ringkasan)} ${cleanText(item?.isi || item?.deskripsi)} ${cleanText(item?.falsafah)}`,
      tags: ['adat', 'saibatin', 'pepadun', 'piil pesenggiri', 'nemui nyimah', 'sakai sambaian', 'juluk adok', 'nengah nyappur'].filter(Boolean),
      routeCategory: 'tentang'
    });
  });

  // 3. Tokoh & Pahlawan
  if (Array.isArray(TOKOH_DATA)) {
    TOKOH_DATA.forEach((item, idx) => {
      corpus.push({
        id: item?.id || `tokoh-${idx}`,
        category: 'Tokoh & Pahlawan',
        categoryKey: 'tokoh',
        title: cleanText(item?.nama),
        subtitle: `${cleanText(item?.gelar)} (${cleanText(item?.asal)})`,
        summary: cleanText(item?.kontribusi || item?.biografi),
        content: `${cleanText(item?.gelar)} dari ${cleanText(item?.asal)}. Era: ${cleanText(item?.era)}. Kontribusi: ${cleanText(item?.kontribusi)}. Biografi: ${cleanText(item?.biografi)}`,
        tags: ['tokoh', 'pahlawan', 'radin inten', 'pejuang', item?.asal, item?.gelar].filter(Boolean),
        routeCategory: 'tokoh'
      });
    });
  }

  // 4. Seni Tradisi & Musik
  if (Array.isArray(SENI_TRADISI_DATA)) {
    SENI_TRADISI_DATA.forEach((item, idx) => {
      corpus.push({
        id: item?.id || `seni-${idx}`,
        category: 'Seni & Tradisi',
        categoryKey: 'seni',
        title: cleanText(item?.nama),
        subtitle: `${cleanText(item?.kategori)} khas ${cleanText(item?.asal)}`,
        summary: cleanText(item?.ringkasan),
        content: `${cleanText(item?.ringkasan)} ${cleanText(item?.deskripsi)} Filosofi: ${cleanText(item?.maknaFilosofis)}. Alat/Properti: ${cleanText(item?.alatMusik || item?.properti)}. Fungsi: ${cleanText(item?.fungsi)}.`,
        tags: ['tari', 'musik', 'seni', 'tradisi', item?.kategori, item?.asal, 'gamolan', 'bedana', 'cangget', 'sigeh pengaten'].filter(Boolean),
        routeCategory: 'seni'
      });
    });
  }

  // 5. Kuliner Tradisional
  if (Array.isArray(KULINER_DATA)) {
    KULINER_DATA.forEach((item, idx) => {
      corpus.push({
        id: item?.id || `kuliner-${idx}`,
        category: 'Kuliner Khas Lampung',
        categoryKey: 'kuliner',
        title: cleanText(item?.nama),
        subtitle: `${cleanText(item?.kategori)} (${cleanText(item?.asal)})`,
        summary: cleanText(item?.ringkasan),
        content: `${cleanText(item?.ringkasan)} Bahan utama: ${cleanText(item?.bahanUtama)}. Filosofi: ${cleanText(item?.filosofi)}. Penyajian: ${cleanText(item?.caraPenyajian)}. Resep: ${cleanText(item?.resepSingkat)}. Deskripsi: ${cleanText(item?.deskripsi)}`,
        tags: ['kuliner', 'makanan', 'masakan', 'seruit', 'gulai taboh', 'tempoyak', 'sambal', 'ikan', item?.bahanUtama].filter(Boolean),
        routeCategory: 'kuliner'
      });
    });
  }

  // 6. Kudapan & Minuman Khas
  if (Array.isArray(KUDAPAN_MINUMAN_DATA)) {
    KUDAPAN_MINUMAN_DATA.forEach((item, idx) => {
      corpus.push({
        id: item?.id || `kudapan-${idx}`,
        category: 'Kudapan & Minuman',
        categoryKey: 'ekonomi',
        title: cleanText(item?.nama),
        subtitle: `${cleanText(item?.jenis)} khas ${cleanText(item?.asal)}`,
        summary: cleanText(item?.keunikan || item?.filosofi),
        content: `${cleanText(item?.nama)} adalah ${cleanText(item?.jenis)} dari ${cleanText(item?.asal)}. Bahan: ${cleanText(item?.bahan)}. Keunikan: ${cleanText(item?.keunikan)}. Filosofi: ${cleanText(item?.filosofi)}`,
        tags: ['kudapan', 'minuman', 'oleh-oleh', 'kopi', 'robusta', 'keripik pisang', 'sekubal', 'benjak enjak'].filter(Boolean),
        routeCategory: 'ekonomi'
      });
    });
  }

  // 7. Wilayah 15 Kabupaten/Kota
  if (Array.isArray(WILAYAH_DATA)) {
    WILAYAH_DATA.forEach((item, idx) => {
      corpus.push({
        id: item?.id || `wil-${idx}`,
        category: 'Wilayah Lampung',
        categoryKey: 'wilayah',
        title: cleanText(item?.nama),
        subtitle: `Ibukota: ${cleanText(item?.ibukota)} | Julukan: ${cleanText(item?.julukan)}`,
        summary: cleanText(item?.sejarahSingkat || item?.potensiUtama),
        content: `Kabupaten/Kota: ${cleanText(item?.nama)}, Ibukota: ${cleanText(item?.ibukota)}, Luas: ${cleanText(item?.luas)}, Julukan: ${cleanText(item?.julukan)}, Ikon: ${cleanText(item?.ikon)}. Sejarah: ${cleanText(item?.sejarahSingkat)}. Potensi Utama: ${cleanText(item?.potensiUtama)}`,
        tags: ['wilayah', 'kabupaten', 'kota', 'daerah', item?.ibukota, item?.julukan, 'lampung'].filter(Boolean),
        routeCategory: 'wilayah'
      });
    });
  }

  // 8. Warisan Budaya (Kain Tapis, Siger, Nuwo Sesat)
  if (Array.isArray(WARISAN_BUDAYA_DATA)) {
    WARISAN_BUDAYA_DATA.forEach((item, idx) => {
      corpus.push({
        id: item?.id || `warisan-${idx}`,
        category: 'Warisan Budaya',
        categoryKey: 'warisan',
        title: cleanText(item?.nama),
        subtitle: cleanText(item?.kategori),
        summary: cleanText(item?.makna || item?.filosofi),
        content: `${cleanText(item?.nama)} (${cleanText(item?.kategori)}). Asal: ${cleanText(item?.asal)}. Makna: ${cleanText(item?.makna)}. Filosofi: ${cleanText(item?.filosofi)}. Deskripsi: ${cleanText(item?.deskripsi)}`,
        tags: ['warisan', 'tapis', 'siger', 'nuwo sesat', 'lamban pesagi', 'tenun', 'arsitektur', 'adat'].filter(Boolean),
        routeCategory: 'warisan'
      });
    });
  }

  // 9. Alam & Lingkungan
  if (Array.isArray(ALAM_LINGKUNGAN_DATA)) {
    ALAM_LINGKUNGAN_DATA.forEach((item, idx) => {
      corpus.push({
        id: item?.id || `alam-${idx}`,
        category: 'Alam & Geografi',
        categoryKey: 'alam',
        title: cleanText(item?.nama),
        subtitle: `${cleanText(item?.tipe)} di ${cleanText(item?.lokasi)}`,
        summary: cleanText(item?.keunikan),
        content: `${cleanText(item?.nama)} adalah ${cleanText(item?.tipe)} di ${cleanText(item?.lokasi)}. Keunikan: ${cleanText(item?.keunikan)}. Deskripsi: ${cleanText(item?.deskripsi)}. Status: ${cleanText(item?.statusKonservasi)}`,
        tags: ['alam', 'gunung', 'danau', 'taman nasional', 'krakatau', 'ranau', 'way kambas', 'konservasi'].filter(Boolean),
        routeCategory: 'alam'
      });
    });
  }

  // 10. Flora & Fauna Khas
  if (Array.isArray(FLORA_FAUNA_DATA)) {
    FLORA_FAUNA_DATA.forEach((item, idx) => {
      corpus.push({
        id: item?.id || `fauna-${idx}`,
        category: 'Flora & Fauna',
        categoryKey: 'peta',
        title: cleanText(item?.nama),
        subtitle: `(${cleanText(item?.namaLatin)}) - Status: ${cleanText(item?.status)}`,
        summary: cleanText(item?.keunikan || item?.peranEkologis),
        content: `${cleanText(item?.nama)} (Nama ilmiah: ${cleanText(item?.namaLatin)}). Habitat: ${cleanText(item?.habitat)}. Status: ${cleanText(item?.status)}. Keunikan: ${cleanText(item?.keunikan)}. Peran ekologis: ${cleanText(item?.peranEkologis)}. Deskripsi: ${cleanText(item?.deskripsi)}`,
        tags: ['flora', 'fauna', 'hewan', 'satwa', 'gajah', 'badak', 'harimau', 'tumbuhan', 'way kambas'].filter(Boolean),
        routeCategory: 'peta'
      });
    });
  }

  // 11. Wisata & Destinasi
  if (Array.isArray(WISATA_DATA)) {
    WISATA_DATA.forEach((item, idx) => {
      corpus.push({
        id: item?.id || `wisata-${idx}`,
        category: 'Wisata Lampung',
        categoryKey: 'wisata',
        title: cleanText(item?.nama),
        subtitle: `${cleanText(item?.kategori)} di ${cleanText(item?.lokasi)}`,
        summary: cleanText(item?.dayaTarik),
        content: `Destinasi: ${cleanText(item?.nama)} (${cleanText(item?.kategori)}) berlokasi di ${cleanText(item?.lokasi)}. Daya Tarik: ${cleanText(item?.dayaTarik)}. Aksesibilitas: ${cleanText(item?.aksesibilitas)}. Tiket: ${cleanText(item?.tiket)}.`,
        tags: ['wisata', 'pantai', 'pulau', 'pahawang', 'kiluan', 'gigi hiu', 'destinasi', 'liburan'].filter(Boolean),
        routeCategory: 'wisata'
      });
    });
  }

  // 12. Bahasa & Aksara Lampung
  if (Array.isArray(BAHASA_AKSARA_DICTIONARY)) {
    BAHASA_AKSARA_DICTIONARY.forEach((item, idx) => {
      corpus.push({
        id: `bahasa-${idx}`,
        category: 'Bahasa & Kosakata Lampung',
        categoryKey: 'bahasa',
        title: `${cleanText(item?.ind)} = ${cleanText(item?.lmpA)} / ${cleanText(item?.lmpO)}`,
        subtitle: `Aksara: ${cleanText(item?.aksara)}`,
        summary: `Bahasa Indonesia: ${cleanText(item?.ind)}. Dialek A (Api): ${cleanText(item?.lmpA)}, Dialek O (Nyow): ${cleanText(item?.lmpO)}. Contoh: "${cleanText(item?.contoh)}"`,
        content: `Arti kata '${cleanText(item?.ind)}' dalam Bahasa Lampung: Dialek Api (A) = '${cleanText(item?.lmpA)}', Dialek Nyow (O) = '${cleanText(item?.lmpO)}'. Bentuk Had Lampung (Aksara): ${cleanText(item?.aksara)}. Contoh penggunaan: ${cleanText(item?.contoh)}.`,
        tags: ['bahasa', 'kamus', 'aksara', 'kosakata', 'dialek', cleanText(item?.ind), cleanText(item?.lmpA), cleanText(item?.lmpO)].filter(Boolean),
        routeCategory: 'bahasa'
      });
    });
  }

  // 13. Peribahasa & Pantun Lampung
  if (PERIBAHASA_PANTUN_GAUL_DATA && Array.isArray(PERIBAHASA_PANTUN_GAUL_DATA.peribahasa)) {
    PERIBAHASA_PANTUN_GAUL_DATA.peribahasa.forEach((p, idx) => {
      corpus.push({
        id: `peribahasa-${idx}`,
        category: 'Peribahasa & Sastra',
        categoryKey: 'data',
        title: cleanText(p?.lampung),
        subtitle: `Arti: ${cleanText(p?.arti)}`,
        summary: cleanText(p?.makna),
        content: `Peribahasa Lampung: "${cleanText(p?.lampung)}". Terjemahan: "${cleanText(p?.arti)}". Makna filosofis & nasihat: ${cleanText(p?.makna)}`,
        tags: ['peribahasa', 'pepatah', 'sastra', 'falsafah', 'nasihat', 'pantun'].filter(Boolean),
        routeCategory: 'data'
      });
    });
  }

  // 14. Aksara Lampung (Kelabai & Benah Surat)
  if (Array.isArray(AKSARA_KELABAI_SURAT)) {
    corpus.push({
      id: 'aksara-kelabai-induk',
      category: 'Aksara Had Lampung',
      categoryKey: 'bahasa',
      title: '20 Kelabai Surat (Induk Huruf Had Lampung)',
      subtitle: 'Standar Resmi Dinas Pendidikan & Kebudayaan Provinsi Lampung',
      summary: '20 Induk Huruf Aksara Lampung (Ka, Ga, Nga, Pa, Ba, Ma, Ta, Da, Na, Ca, Ja, Nya, Ya, A, La, Ra, Sa, Wa, Ha, Gha).',
      content: 'Aksara Lampung (Had Lampung) memiliki 20 Induk Huruf (Kelabai Surat): Ka (ꤰ), Ga (ꤱ), Nga (ꤲ), Pa (ꤳ), Ba (ꤴ), Ma (ꤵ), Ta (ꤶ), Da (ꤷ), Na (ꤸ), Ca (ꤹ), Ja (ꤺ), Nya (ꤻ), Ya (ꤼ), A (ꤽ), La (ꤾ), Ra (ꤿ), Sa (ꥀ), Wa (ꥁ), Ha (ꥂ), Gha (ꥃ). Setiap huruf berbunyi konsonan berakhiran vokal "a".',
      tags: ['aksara', 'had lampung', 'kelabai surat', 'induk huruf', 'tulisan kuno', 'aksara kaganga'].filter(Boolean),
      routeCategory: 'bahasa'
    });
  }

  return corpus;
};

// Singleton cache of corpus
let cachedCorpus = null;
export const getCorpus = () => {
  if (!cachedCorpus) {
    cachedCorpus = buildKnowledgeCorpus();
  }
  return cachedCorpus;
};

/**
 * Intelligent Retrieval Engine (RAG)
 * Retrieves top-k most relevant entries from the knowledge base using lexical, n-gram, and category affinity matching.
 */
export const retrieveKnowledge = (query, limit = 4) => {
  if (!query || typeof query !== 'string') return [];

  const corpus = getCorpus();
  const rawQ = query.trim().toLowerCase();
  const normalizedQ = normalizeText(rawQ);

  if (!normalizedQ) return [];

  // Extract query keywords (excluding stopwords)
  const tokens = normalizedQ
    .split(/\s+/)
    .filter(w => w.length > 2 && !STOP_WORDS.has(w));

  // Determine intent category affinities
  const intentBoosts = {
    sejarah: /sejarah|abad|purba|kerajaan|perang|penjajahan|belanda|masa|tahun|megalitikum/i.test(rawQ),
    tentang: /adat|saibatin|pepadun|piil|pesenggiri|falsafah|nemui|nyimah|suku|marga/i.test(rawQ),
    tokoh: /tokoh|pahlawan|radin inten|pejuang|pencetus|gubernur|biografi/i.test(rawQ),
    seni: /tari|musik|tarian|alat musik|gamolan|bedana|cangget|melinting|sigeh/i.test(rawQ),
    kuliner: /makan|kuliner|resep|masak|seruit|taboh|tempoyak|sambal|ikan|enak|pedas|khas/i.test(rawQ),
    ekonomi: /kopi|robusta|keripik|pisang|kudapan|minuman|oleh-oleh|sekubal/i.test(rawQ),
    wilayah: /kabupaten|kota|daerah|ibukota|wilayah|lampung barat|lampung timur|pesisir/i.test(rawQ),
    warisan: /tapis|siger|kain|tenun|nuwo sesat|lamban pesagi|arsitektur/i.test(rawQ),
    alam: /alam|gunung|krakatau|danau|ranau|rajabasa|taman nasional/i.test(rawQ),
    peta: /gajah|badak|harimau|satwa|fauna|flora|anggrek|way kambas/i.test(rawQ),
    wisata: /wisata|pantai|pulau|pahawang|kiluan|liburan|destinasi/i.test(rawQ),
    bahasa: /bahasa|aksara|arti kata|kamus|dialek|kata|surat|lampung/i.test(rawQ),
    data: /pantun|peribahasa|pepatah|nasihat/i.test(rawQ)
  };

  const scored = corpus.map(item => {
    let score = 0;
    const titleNorm = normalizeText(item.title);
    const subtitleNorm = normalizeText(item.subtitle);
    const summaryNorm = normalizeText(item.summary);
    const contentNorm = normalizeText(item.content);
    const tagsNorm = item.tags.map(t => normalizeText(t)).join(' ');

    // 1. Exact phrase matches (High Priority)
    if (titleNorm.includes(normalizedQ)) score += 80;
    if (tagsNorm.includes(normalizedQ)) score += 45;
    if (summaryNorm.includes(normalizedQ)) score += 30;

    // 2. Token-level matching
    tokens.forEach(tok => {
      // In Title
      if (titleNorm.includes(tok)) {
        score += titleNorm === tok ? 40 : 25;
      }
      // In Subtitle / Category
      if (subtitleNorm.includes(tok) || normalizeText(item.category).includes(tok)) {
        score += 15;
      }
      // In Tags
      if (tagsNorm.includes(tok)) {
        score += 20;
      }
      // In Summary & Content
      if (summaryNorm.includes(tok)) {
        score += 10;
      } else if (contentNorm.includes(tok)) {
        score += 5;
      }
    });

    // 3. Category Intent Affinity Boost
    if (item.categoryKey && intentBoosts[item.categoryKey]) {
      score += 25;
    }

    return { item, score };
  });

  // Filter out items with very low scores and sort descending
  const relevant = scored
    .filter(res => res.score > 8)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(res => res.item);

  return relevant;
};

/**
 * Format retrieved RAG knowledge entries into a concise system prompt context block for the LLM
 */
export const formatRAGContext = (items) => {
  if (!items || items.length === 0) {
    return 'Tidak ada entri spesifik yang secara langsung cocok di indeks basis data, namun Anda dapat merujuk pada pengetahuan kebudayaan Lampung secara umum dengan akurat.';
  }

  return items.map((doc, idx) => {
    return `[DOKUMEN ${idx + 1}]:
Kategori: ${doc.category}
Judul: ${doc.title}
Subjudul: ${doc.subtitle || '-'}
Ringkasan: ${doc.summary}
Rincian Informasi: ${doc.content}
Tautan Navigasi: #${doc.routeCategory}
---`;
  }).join('\n\n');
};

/**
 * Generate a smart Local RAG Synthesized response when offline or before API key is provided
 */
export const generateLocalRAGResponse = (query, retrievedItems) => {
  if (!retrievedItems || retrievedItems.length === 0) {
    return {
      text: `Tabik Pun! 🙏\n\nMaaf, saya belum menemukan entri khusus yang cocok dengan kata kunci **"${query}"** di katalog ensiklopedia saat ini.\n\nNamun, Anda dapat mengeksplorasi topik-topik populer budaya Lampung berikut:\n- **Filosofi Piil Pesenggiri** (Nilai luhur masyarakat Lampung)\n- **Seni & Tradisi** (Tari Sigeh Pengaten, Tari Melinting, Gamolan Pekhing)\n- **Kuliner Tradisional** (Seruit, Gulai Taboh, Sambal Rampai)\n- **Pahlawan Nasional** (Radin Inten II)\n- **Aksara Had Lampung** (Kelabai Surat & Benah Surat)\n\n*💡 Anda juga dapat menyambungkan Google Gemini API Key pada menu Pengaturan (⚙️) untuk percakapan bebas tanpa batas.*`,
      sources: []
    };
  }

  const primary = retrievedItems[0];
  const others = retrievedItems.slice(1);

  let text = `Tabik Pun! 🙏\n\nBerikut ringkasan informasi terpercaya mengenai **${primary.title}** dari Ensiklopedia Lampung Digital:\n\n`;

  if (primary.subtitle) {
    text += `📌 *${primary.subtitle}*\n\n`;
  }

  text += `${primary.summary}\n\n`;

  // Add detail highlights
  if (primary.content && primary.content.length > primary.summary.length + 20) {
    // Extract informative sentences
    const extraContent = primary.content
      .replace(primary.summary, '')
      .trim();
    if (extraContent.length > 30) {
      text += `**Penjelasan Mendalam:**\n${extraContent.slice(0, 420)}${extraContent.length > 420 ? '...' : ''}\n\n`;
    }
  }

  if (others.length > 0) {
    text += `**Entri Terkait Lainnya:**\n`;
    others.forEach(o => {
      text += `- **${o.title}** (${o.category}): ${o.summary.slice(0, 110)}...\n`;
    });
    text += `\n`;
  }

  text += `*💡 Mau diskusi lebih interaktif dan tanya apa saja secara bebas? Hubungkan Google Gemini API Key Anda melalui ikon roda gigi (⚙️) di pojok kanan atas obrolan ini.*`;

  return {
    text,
    sources: retrievedItems.map(item => ({
      id: item.id,
      title: item.title,
      category: item.category,
      categoryKey: item.categoryKey
    }))
  };
};

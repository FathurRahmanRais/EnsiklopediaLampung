import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  SEJARAH_DATA,
  TENTANG_LAMPUNG_DATA,
  TOKOH_DATA,
  SENI_TRADISI_DATA,
  KULINER_DATA,
  WILAYAH_DATA,
  FLORA_FAUNA_DATA,
  WARISAN_BUDAYA_DATA,
  WISATA_DATA,
  PENDIDIKAN_SAINS_DATA,
  KUDAPAN_MINUMAN_DATA,
  PERPUSTAKAAN_DIGITAL_DATA
} from '@/data/ensiklopediaData';
import { saveImageFileToDB, deleteImageFileFromDB } from '@/utils/imageStorage';

export const ARTICLE_CATEGORIES = [
  'Semua Kategori',
  'Sejarah',
  'Tentang Lampung',
  'Wilayah Administratif',
  'Tokoh',
  'Seni & Tradisi',
  'Kuliner Tradisional',
  'Kudapan & Minuman',
  'Kelahiran & Adat',
  'Oleh-Oleh Khas',
  'Wisata & Geowisata',
  'Pendidikan & Sains',
  'Bahasa & Sastra',
  'Peribahasa & Pantun',
  'Flora & Fauna',
  'Masyarakat & Adat'
];

export const LAMPUNG_REGIONS = [
  'Seluruh Lampung',
  'Kota Bandar Lampung',
  'Kota Metro',
  'Kabupaten Lampung Selatan',
  'Kabupaten Lampung Tengah',
  'Kabupaten Lampung Utara',
  'Kabupaten Lampung Barat',
  'Kabupaten Lampung Timur',
  'Kabupaten Pesawaran',
  'Kabupaten Pringsewu',
  'Kabupaten Tanggamus',
  'Kabupaten Tulang Bawang',
  'Kabupaten Tulang Bawang Barat',
  'Kabupaten Mesuji',
  'Kabupaten Way Kanan',
  'Kabupaten Pesisir Barat'
];

// Helper to normalize initial static data into standard article schema
const getNormalizedBaseArticles = () => {
  const base = [];

  if (Array.isArray(SEJARAH_DATA)) {
    SEJARAH_DATA.forEach(item => {
      base.push({
        id: item.id || `sej-${Math.random()}`,
        judul: item.judul,
        kategori: 'Sejarah',
        ringkasan: item.ringkasan || '',
        konten: item.deskripsi || item.ringkasan || '',
        wilayah: item.wilayah || 'Provinsi Lampung',
        penulis: 'Tim Sejarah & Budaya Lampung',
        tanggal: item.tahun || '2026',
        gambar: item.gambar || '/images/siger_lampung.png',
        status: 'Dipublikasi',
        referensi: 'Dinas Kebudayaan & Pariwisata Provinsi Lampung'
      });
    });
  }

  if (Array.isArray(TENTANG_LAMPUNG_DATA)) {
    TENTANG_LAMPUNG_DATA.forEach(item => {
      base.push({
        id: item.id || `tentang-${Math.random()}`,
        judul: item.judul,
        kategori: 'Tentang Lampung',
        ringkasan: item.ringkasan || '',
        konten: item.isi || item.ringkasan || '',
        wilayah: item.wilayah || 'Provinsi Lampung',
        penulis: 'Pemerintah Provinsi Lampung',
        tanggal: '2026-01-01',
        gambar: item.gambar || '/images/siger_lampung.png',
        status: 'Dipublikasi',
        referensi: 'Buku Profil Daerah Sang Bumi Ruwa Jurai'
      });
    });
  }

  if (Array.isArray(TOKOH_DATA)) {
    TOKOH_DATA.forEach(item => {
      base.push({
        id: item.id || `tokoh-${Math.random()}`,
        judul: item.nama,
        kategori: 'Tokoh',
        ringkasan: `${item.gelar || ''} ${item.peran ? `• ${item.peran}` : ''}`,
        konten: item.biografi || item.deskripsi || '',
        wilayah: item.asal || 'Lampung',
        penulis: 'Dewan Riset Daerah Lampung',
        tanggal: item.periode || '2026',
        gambar: item.foto || item.gambar || '/images/prof_admi_syarif.png',
        status: 'Dipublikasi',
        referensi: 'Biografi Pahlawan & Tokoh Bersejarah Lampung'
      });
    });
  }

  if (Array.isArray(SENI_TRADISI_DATA)) {
    SENI_TRADISI_DATA.forEach(item => {
      base.push({
        id: item.id || `seni-${Math.random()}`,
        judul: item.nama,
        kategori: 'Seni & Tradisi',
        ringkasan: item.ringkasan || '',
        konten: item.deskripsi || item.ringkasan || '',
        wilayah: item.wilayah || 'Pepadun & Saibatin',
        penulis: 'Sanggar Adat & Komunitas Seni Lampung',
        tanggal: '2026-02-01',
        gambar: item.gambar || '/images/tapis_category_bg.png',
        status: 'Dipublikasi',
        referensi: 'Katalog Warisan Budaya Takbenda (WBTb)'
      });
    });
  }

  if (Array.isArray(KULINER_DATA)) {
    KULINER_DATA.forEach(item => {
      base.push({
        id: item.id || `kuliner-${Math.random()}`,
        judul: item.nama,
        kategori: 'Kuliner Tradisional',
        ringkasan: `Kuliner khas warisan dari ${item.asal || 'Lampung'}.`,
        konten: `${item.deskripsi || ''}\n\nBahan Utama: ${item.bahan || '-'}\nMakna Budaya: ${item.maknaBudaya || '-'}`,
        wilayah: item.asal || 'Lampung',
        penulis: 'Pakar Gastronomi Kuliner Lampung',
        tanggal: '2026-02-15',
        gambar: item.gambar || '/images/siger_lampung.png',
        status: 'Dipublikasi',
        referensi: 'Inventarisasi Masakan Nusantara Lampung'
      });
    });
  }

  if (Array.isArray(KUDAPAN_MINUMAN_DATA)) {
    KUDAPAN_MINUMAN_DATA.forEach(item => {
      base.push({
        id: item.id || `kudapan-${Math.random()}`,
        judul: item.nama,
        kategori: 'Kudapan & Minuman',
        ringkasan: `${item.kategori || 'Kudapan Tradisional'} khas dari ${item.asal || 'Lampung'} dengan cita rasa autentik dan nilai sejarah tradisi leluhur.`,
        konten: `${item.deskripsi || ''}\n\nKategori Kuliner: ${item.kategori || '-'}\nWilayah Asal: ${item.asal || '-'}\n\nKomposisi & Bahan Utama:\n${item.bahan || '-'}\n\nNilai Budaya & Sejarah Tradisi:\n${item.sejarahTradisi || '-'}`,
        wilayah: item.asal || 'Lampung',
        penulis: 'Tim Riset Gastronomi Tradisional Lampung',
        tanggal: '2026-02-18',
        gambar: item.gambar || '/images/siger_lampung.png',
        status: 'Dipublikasi',
        referensi: 'Direktori & Inventarisasi Kudapan Tradisional serta Minuman Khas Sang Bumi Ruwa Jurai'
      });
    });

    // ARTIKEL REFERENSI UTAMA SESUAI DENGAN JUDUL BUKU YANG TELAH DIUPLOAD
    base.push({
      id: 'art-buku-inventarisasi-kudapan-minuman',
      judul: 'Inventarisasi Kudapan & Minuman Tradisional Lampung',
      kategori: 'Kudapan & Minuman',
      ringkasan: 'Kajian komprehensif inventarisasi resep autentik, bahan alami, serta nilai sejarah dan filosofis kudapan kue adat dan minuman khas Lampung sesuai dengan buku referensi resmi karya Prof. Admi Syarif, Ph.D.',
      konten: `Buku Referensi Resmi: Inventarisasi Kudapan & Minuman Tradisional Lampung
Penulis: Prof. Admi Syarif, Ph.D.
Penerbit: Prof. Admi Syarif, Ph.D. Press & Universitas Lampung (UNILA)
Tahun Publikasi: 2026
Kategori Pustaka: Kudapan Kue dan Minuman Khas Lampung
Status Pustaka: Buku Referensi Resmi Terverifikasi di Perpustakaan Digital Ensiklopedia

RINGKASAN & LATAR BELAKANG PENELITIAN BUKU:
Buku "Inventarisasi Kudapan & Minuman Tradisional Lampung" merupakan karya akademik dan kultural komprehensif yang disusun oleh Prof. Admi Syarif, Ph.D. Buku ini mendokumentasikan secara ilmiah kekayaan gastronomi manis dan minuman khas masyarakat adat Lampung (Pepadun dan Saibatin), mencakup formula resep autentik, teknik pembuatan tradisional, nilai filosofis, serta panduan preservasi di era modern.

POKOK-POKOK INVENTARISASI KULINER & MINUMAN DALAM BUKU:

1. Klasifikasi Kudapan Kue Adat & Nilai Sakral:
- Kue Tat Lampung: Kudapan panggang legendaris bertekstur empuk renyah dengan isian selai nanas murni pilihan di dalamnya. Dahulu disajikan istimewa bagi para raja dan tetua adat saat perayaan Begawi serta menjadi hantaran wajib sesumbar pengantin. Pola hiasan ukiran atasnya melambangkan mahkota Siger Lampung.
- Bebai Makhing (Bebai Maring): Kudapan basah kenyal legit beraroma santan kelapa pekat dan gula aren asli khas Pesisir Barat (Krui) yang dikukus rapat dengan balutan daun pisang batu. Berkhasiat membangkitkan nafsu makan dan kebugaran tubuh.
- Kue Babang: Kue lapis pandan bertekstur kenyal elastis khas masyarakat Tulang Bawang dan Lampung Utara yang dipanggang bertahap secara telaten di atas bara api perlahan.
- Kue Engkak Ketan: Kudapan panggang lapis sarat ketelitian dan kesabaran berbahan tepung ketan, santan kelapa pekat, dan mentega pilihan yang menjadi hidangan mewah klasik hari raya dan hantaran lamaran.
- Sekubal (Subal Ketan Santan): Ketan santan yang disusun rapat dalam gulungan daun pisang berbentuk tabung dan dikukus selama 8-10 jam sebagai hidangan sakral Idul Fitri dan pernikahan adat.
- Lempok Durian Lampung: Olahan murni 100% daging durian matang pohon tanpa campuran tepung yang dimasak sambil diaduk kontinyu 4-5 jam dalam kawah tembaga.
- Lapis Legit Spekkoek Lampung: Kudapan panggang lapis mewah dengan puluhan kuning telur murni dan aroma bumbu spekkoek sebagai simbol derajat kehormatan adat tertinggi.

2. Dokumentasi Khazanah Minuman Tradisional & Budaya Diplomasi:
- Kopi Robusta Petik Merah Liwa: Seduhan kopi dataran tinggi pegunungan Sekala Brak (Lampung Barat) dan lereng Tanggamus dengan profil aroma smoky rempah dan keasaman rendah. Budaya "ngupi" dicatat sebagai media diplomasi kultural di rumah panggung (lamban).
- Es Serbat Kweni: Minuman penyegar dari serutan mangga kweni segar dan sirup gula aren murni yang menetralkan sensasi gurih minyak seusai tradisi makan bersama Nyeruit.
- Wedang Jahe Rempah Liwa: Ramuan herbal penghangat dan penambah stamina berbahan jahe merah geprek, kayu manis, cengkeh, dan gula aren Liwa.

3. Nilai Falsafah Piil Pesenggiri:
Kudapan dan minuman dalam tradisi Lampung merefleksikan nilai luhur "Nemui Nyimah" (ramah tamah dan pemuliaan tamu) serta "Sakai Sambayan" (gotong royong saat mempersiapkan hidangan jamuan besar).

4. Akses Dokumen Pustaka PDF:
Naskah buku lengkap format PDF dapat diakses, dibaca, dan diunduh secara resmi melalui widget Pustaka Digital pada kategori Kudapan & Minuman di platform Ensiklopedia Lampung.`,
      wilayah: 'Provinsi Lampung',
      penulis: 'Prof. Admi Syarif, Ph.D.',
      tanggal: '2026-03-01',
      gambar: '/images/kue_tat_lampung.jpg',
      status: 'Dipublikasi',
      referensi: 'Buku Referensi Digital: "Inventarisasi Kudapan & Minuman Tradisional Lampung" (2026), karya Prof. Admi Syarif, Ph.D., Penerbit: Prof. Admi Syarif, Ph.D. Press & Universitas Lampung (UNILA)'
    });

    // Artikel Referensi Mendalam Tambahan untuk Kategori Kudapan & Minuman
    base.push({
      id: 'kud-ref-1',
      judul: 'Filosofi & Adat Penyajian Kudapan Hantaran (Sesumbar) Pernikahan Adat Lampung',
      kategori: 'Kudapan & Minuman',
      ringkasan: 'Kajian tata cara penyajian kudapan manis seperti Kue Tat, Lapis Legit, dan Sekubal dalam prosesi sesumbar hantaran agung Begawi adat Pepadun dan Saibatin.',
      konten: `Dalam tata kehidupan masyarakat adat Lampung, baik masyarakat Saibatin maupun Pepadun, kudapan tradisional memegang peranan sakral yang melampaui fungsi kuliner harian. Pada upacara agung seperti Begawi, Cakak Pepadun, maupun prosesi lamaran dan pernikahan adat (Sesumbar), kudapan panggang dan basah disajikan sebagai simbol kehormatan keluarga, derajat kehormatan adat, dan perekat ikatan silaturahmi antarkedua belah pihak.\n\n1. Simbolisme Kue Tat & Kehormatan Tetua Adat:\nKue Tat dengan motif ukiran menyerupai mahkota Siger merupakan lambang keanggunan dan penghormatan tertinggi bagi para penyeimbang dan tamu agung adat. Adonan empuk berpadu selai nanas murni Lampung menghadirkan perpaduan manis gurih yang melambangkan doa bagi keharmonisan rumah tangga kedua mempelai.\n\n2. Lapis Legit sebagai Lambang Kesabaran & Kemakmuran:\nLapis Legit Lampung dipanggang lapis demi lapis dengan puluhan kuning telur murni dan bumbu rempah spekkoek pilihan. Setiap lapisan tipis yang matang bertahap merefleksikan kesabaran, ketekunan, dan harapan akan limpahan berkah berlipat ganda dalam membina mahligai rumah tangga.\n\n3. Sekubal sebagai Perekat Kekerabatan:\nBeras ketan kukus santan yang dipadatkan dalam balutan daun pisang batu melambangkan jalinan persaudaraan yang erat, kokoh, dan tak terpisahkan di bawah naungan falsafah Piil Pesenggiri (khususnya nilai Nemui Nyimah).`,
      wilayah: 'Provinsi Lampung',
      penulis: 'Prof. Admi Syarif, Ph.D. & Tim Majelis Penyimbang Adat Lampung (MPAL)',
      tanggal: '2026-03-01',
      gambar: '/images/sekubal_lampung.jpg',
      status: 'Dipublikasi',
      referensi: 'Dokumentasi Tata Upacara Adat & Gastronomi Nusantara, MPAL & Dinas Kebudayaan Provinsi Lampung'
    });

    base.push({
      id: 'kud-ref-2',
      judul: 'Sejarah Kopi Robusta Lampung: Emas Hitam di Bumi Sekala Brak & Lereng Tanggamus',
      kategori: 'Kudapan & Minuman',
      ringkasan: 'Menelusuri jejak sejarah budidaya kopi robusta di pegunungan Sekala Brak hingga kontribusi 70% ekspor kopi robusta nasional ke pasar dunia.',
      konten: `Provinsi Lampung dikenal luas sebagai salah satu sentra perkebunan kopi Robusta paling produktif dan tersohor di kancah internasional. Sejarah komoditas "emas hitam" ini berakar kuat sejak abad ke-19 dan berkembang luas di lereng dataran tinggi pegunungan Sekala Brak (Lampung Barat) serta perbukitan Tanggamus dan Ulubelu.\n\n1. Karakteristik Alamiah & Mutu Petik Merah:\nDitanam pada ketinggian 600 hingga 1.200 meter di atas permukaan laut di atas tanah vulkanis yang subur, kopi robusta Lampung diolah melalui tradisi petik merah selektif. Teknik sangrai kayu tradisional menghasilkan citarasa kopi yang khas: body tebal (heavy body), tingkat keasaman rendah (low acidity), aroma smoky rempah kayu, dan sentuhan karamel cokelat hitam alami.\n\n2. Budaya "Ngupi" & Diplomasi Keakraban:\nTradisi minum kopi bersama atau "ngupi" bukan sekadar rutinitas pagi atau sore, melainkan pilar penting interaksi sosial masyarakat Lampung. Di lamban (rumah panggung adat), perjumpaan antarsanak saudara dan musyawarah mufakat adat selalu disempurnakan dengan cangkir kopi robusta hangat bersama camilan kue sagon atau kue babang.\n\n3. Pilar Ekonomi dan Ekspor Global:\nLampung berkontribusi memasok lebih dari 60–70% total volume ekspor kopi robusta Indonesia ke pasar mancanegara di Eropa, Amerika, dan Asia, menjadikannya tumpuan kesejahteraan ratusan ribu keluarga petani di Bumi Ruwa Jurai.`,
      wilayah: 'Lampung Barat & Tanggamus',
      penulis: 'Dewan Riset Daerah (DRD) & Tim Peneliti Perkebunan Lampung',
      tanggal: '2026-03-05',
      gambar: '/images/kopi_robusta_lampung.png',
      status: 'Dipublikasi',
      referensi: 'Buku Komoditas Perkebunan Unggulan Daerah & Profil Kopi Robusta Lampung (Dinas Perkebunan & BPS)'
    });

    base.push({
      id: 'kud-ref-3',
      judul: 'Khazanah Minuman Segar & Ramuan Rempah Tradisional Sang Bumi Ruwa Jurai',
      kategori: 'Kudapan & Minuman',
      ringkasan: 'Inventarisasi minuman alami penyegar cuaca tropis pesisir dan jamu rempah penghangat dataran tinggi yang kaya khasiat serta antioksidan.',
      konten: `Khazanah kuliner tradisional Lampung memiliki harmoni seimbang antara masakan gurih pedas kaya rempah dengan minuman penyegar dan ramuan herbal berkhasiat warisan leluhur.\n\n1. Es Serbat Kweni (Penetral Alami Tradisi Nyeruit):\nEs Serbat Kweni diracik dari serutan buah mangga kweni ranum dipadukan dengan larutan air gula aren murni, daun pandan wangi, dan selasih. Rasa asam manis segar dengan aroma harum buah kweni yang tajam berfungsi alami membersihkan langit-langit mulut serta menetralkan sensasi pedas dan minyak sesudah jamuan makan besar Seruit atau Gulai Taboh.\n\n2. Wedang Jahe Rempah Liwa:\nDi dataran tinggi pegunungan Sekala Brak yang berhawa dingin, masyarakat adat mengandalkan ramuan wedang jahe merah segar yang direbus bersama kayu manis, cengkeh, dan gula aren Liwa. Minuman ini terbukti turun-temurun menghangatkan tubuh, melancarkan sirkulasi darah, dan menjaga daya tahan fisik para petani kebun kopi.\n\n3. Upaya Preservasi Resep Autentik:\nMelalui inventarisasi ensiklopedia digital ini, formula resep tradisional dan kearifan etnobotani minuman lokal Lampung terdokumentasikan secara ilmiah agar tetap lestari dan dapat diakses dengan mudah oleh generasi muda penerus bangsa.`,
      wilayah: 'Seluruh Wilayah Lampung',
      penulis: 'Lembaga Pelestarian Kearifan Lokal & Riset Gastronomi Nusantara',
      tanggal: '2026-03-10',
      gambar: '/images/es_serbat_kweni.jpg',
      status: 'Dipublikasi',
      referensi: 'Inventarisasi Minuman Segar & Ramuan Tradisional, Balai Pelestarian Nilai Budaya (BPNB)'
    });
  }

  if (Array.isArray(WISATA_DATA)) {
    WISATA_DATA.forEach(item => {
      base.push({
        id: item.id || `wisata-${Math.random()}`,
        judul: item.nama,
        kategori: 'Wisata & Geowisata',
        ringkasan: `Destinasi ${item.kategori || 'Wisata'} di ${item.lokasi || 'Lampung'}.`,
        konten: `${item.deskripsi || ''}\n\nDaya Tarik Utama: ${item.dayaTarik || '-'}\nAksesibilitas: ${item.akses || '-'}`,
        wilayah: item.lokasi || 'Lampung',
        penulis: 'Dinas Pariwisata & Ekonomi Kreatif',
        tanggal: '2026-03-01',
        gambar: item.gambar || '/images/siger_lampung.png',
        status: 'Dipublikasi',
        referensi: 'Peta Geowisata & Ekowisata Bahari Lampung'
      });
    });
  }

  if (Array.isArray(WILAYAH_DATA)) {
    WILAYAH_DATA.forEach(item => {
      base.push({
        id: item.id || `wilayah-${Math.random()}`,
        judul: `Wilayah ${item.nama}`,
        kategori: 'Wilayah Administratif',
        ringkasan: `Ibu Kota: ${item.ibuKota || '-'}, Luas: ${item.luasWilayah || '-'}, Populasi: ${item.populasi || '-'}`,
        konten: `Pemerintahan Daerah: ${item.nama}\nIbu Kota: ${item.ibuKota || '-'}\nLuas Wilayah: ${item.luasWilayah || '-'}\nJumlah Penduduk: ${item.populasi || '-'}\nJumlah Kecamatan: ${item.jumlahKecamatan || '-'}\nJumlah Desa/Kelurahan: ${item.jumlahDesa || '-'}\n\nProfil Wilayah:\n${item.deskripsi || 'Profil wilayah administratif otonom di Provinsi Lampung.'}`,
        wilayah: item.nama,
        penulis: 'Badan Pusat Statistik (BPS) Lampung',
        tanggal: '2026-01-10',
        gambar: item.logoKabupaten || item.petaWilayah || '/images/siger_lampung.png',
        status: 'Dipublikasi',
        referensi: 'Lampung Dalam Angka (BPS)'
      });
    });
  }

  if (Array.isArray(FLORA_FAUNA_DATA)) {
    FLORA_FAUNA_DATA.forEach(item => {
      base.push({
        id: item.id || `flora-${Math.random()}`,
        judul: item.nama,
        kategori: 'Flora & Fauna',
        ringkasan: `Spesies endemik/konservasi: ${item.namaLatin || ''}.`,
        konten: item.deskripsi || '',
        wilayah: item.habitat || 'Taman Nasional Way Kambas / Bukit Barisan',
        penulis: 'Balai Konservasi Sumber Daya Alam (BKSDA)',
        tanggal: '2026-02-20',
        gambar: item.gambar || '/images/siger_lampung.png',
        status: 'Dipublikasi',
        referensi: 'Database Keanekaragaman Hayati TNWK & TNBBS'
      });
    });
  }

  if (Array.isArray(WARISAN_BUDAYA_DATA)) {
    WARISAN_BUDAYA_DATA.forEach(item => {
      base.push({
        id: item.id || `warisan-${Math.random()}`,
        judul: item.nama,
        kategori: 'Oleh-Oleh Khas',
        ringkasan: item.deskripsi || '',
        konten: item.deskripsi || '',
        wilayah: item.asal || 'Lampung',
        penulis: 'Sentra UMKM & Kerajinan Khas Lampung',
        tanggal: '2026-02-22',
        gambar: item.gambar || '/images/siger_lampung.png',
        status: 'Dipublikasi',
        referensi: 'Katalog Kerajinan & Cenderamata Lampung'
      });
    });
  }

  if (Array.isArray(PENDIDIKAN_SAINS_DATA)) {
    PENDIDIKAN_SAINS_DATA.forEach(item => {
      base.push({
        id: item.id || `pendidikan-${Math.random()}`,
        judul: item.nama,
        kategori: 'Pendidikan & Sains',
        ringkasan: item.deskripsi || '',
        konten: item.deskripsi || '',
        wilayah: item.lokasi || 'Lampung',
        penulis: 'Lembaga Layanan Pendidikan Tinggi Wilayah II',
        tanggal: '2026-02-25',
        gambar: item.gambar || '/images/logo_unila.png',
        status: 'Dipublikasi',
        referensi: 'Portal Perguruan Tinggi & Riset Lampung'
      });
    });
  }

  return base;
};

// Candidate API endpoints (supports Vite proxy, relative path, and direct Laragon Apache)
const ARTICLE_API_ENDPOINTS = [
  '/api/articles.php',
  'http://localhost/ensiklopedialampung/api/articles.php',
  '/api/articles'
];

const callArticlesApi = async (path = '', options = {}) => {
  for (const endpoint of ARTICLE_API_ENDPOINTS) {
    try {
      const url = path ? `${endpoint}${path}` : endpoint;
      const res = await fetch(url, options);
      if (res.ok) {
        const json = await res.json();
        return json;
      }
    } catch {
      // Try next candidate
    }
  }
  return null;
};

export const useArticles = () => {
  const [isDbConnected, setIsDbConnected] = useState(false);
  const [loading, setLoading] = useState(false);

  const getDeletedIds = () => {
    try {
      const stored = localStorage.getItem('deleted_article_ids');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error('Failed to parse deleted article IDs:', e);
    }
    return [];
  };

  const getCustomArticles = () => {
    try {
      const stored = localStorage.getItem('ensiklopedia_custom_articles');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.error('Failed to parse custom articles:', e);
    }
    return [];
  };

  const loadAllArticles = useCallback(() => {
    const deletedIds = new Set(getDeletedIds());
    const baseArticles = getNormalizedBaseArticles();
    const customArticles = getCustomArticles();

    const map = new Map();

    // 1. Load baseline articles (not deleted)
    baseArticles.forEach(art => {
      if (!deletedIds.has(art.id)) {
        map.set(art.id, art);
      }
    });

    // 2. Dynamically synchronize uploaded PDF books from localStorage into articles
    try {
      const storedPdf = localStorage.getItem('pdf_reference_books');
      const customPdfList = storedPdf ? JSON.parse(storedPdf) : [];
      const allBooks = Array.isArray(customPdfList) ? customPdfList : [];

      allBooks.forEach(book => {
        if (!book || !book.judul) return;
        const katLower = (book.kategori || '').toLowerCase();
        if (katLower.includes('kudapan') || katLower.includes('minuman')) {
          const syncId = `pdf-sync-${book.id || book.judul.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
          if (!deletedIds.has(syncId) && !map.has(syncId)) {
            map.set(syncId, {
              id: syncId,
              judul: book.judul,
              kategori: 'Kudapan & Minuman',
              ringkasan: book.ringkasan || `Artikel kajian & referensi berdasarkan buku "${book.judul}" karya ${book.penulis || 'Prof. Admi Syarif, Ph.D.'}.`,
              konten: `Buku Referensi Pustaka: ${book.judul}\nPenulis: ${book.penulis || 'Prof. Admi Syarif, Ph.D.'}\nPenerbit: ${book.penerbit || 'Penerbit Ilmiah Lampung'}\nTahun Terbit: ${book.tahun || '2026'}\nKategori Pustaka: ${book.kategori || 'Kudapan Kue dan Minuman Khas Lampung'}\n\nUraian & Ringkasan Buku:\n${book.ringkasan || 'Dokumentasi inventarisasi dan kajian ilmiah mengenai kudapan serta minuman khas Lampung.'}\n\nKarya ini menyajikan dokumentasi mendalam mengenai warisan gastronomi tradisional Lampung. Dokumen lengkap format PDF dapat diakses dan dibaca melalui koleksi Pustaka Digital Ensiklopedia.`,
              wilayah: 'Provinsi Lampung',
              penulis: book.penulis || 'Prof. Admi Syarif, Ph.D.',
              tanggal: `${book.tahun || 2026}-02-01`,
              gambar: '/images/kue_engkak.png',
              status: 'Dipublikasi',
              referensi: `Buku Digital: "${book.judul}" (${book.tahun || 2026}), Penerbit: ${book.penerbit || 'Prof. Admi Syarif, Ph.D. Press & Unila'}`
            });
          }
        }
      });
    } catch (e) {
      console.error('Error syncing uploaded books to articles:', e);
    }

    // 3. Overlay / add custom articles (not deleted)
    if (Array.isArray(customArticles)) {
      customArticles.forEach(art => {
        if (!deletedIds.has(art.id)) {
          map.set(art.id, art);
        }
      });
    }

    return Array.from(map.values());
  }, []);

  const [articles, setArticles] = useState(loadAllArticles);

  const saveCustomArticles = useCallback((newCustomList) => {
    try {
      localStorage.setItem('ensiklopedia_custom_articles', JSON.stringify(newCustomList));
    } catch (e) {
      console.warn('localStorage quota hit for articles:', e);
    }
    window.dispatchEvent(new Event('ensiklopedia_articles_changed'));
  }, []);

  // Fetch articles directly from MySQL database table `artikel_pengetahuan`
  const fetchFromDatabase = useCallback(async () => {
    setLoading(true);
    try {
      const res = await callArticlesApi();
      if (res && res.success && Array.isArray(res.data) && res.data.length > 0) {
        setIsDbConnected(true);
        const deletedIds = new Set(getDeletedIds());
        const dbArticles = res.data.filter(a => !deletedIds.has(a.id));

        const map = new Map();
        dbArticles.forEach(art => map.set(art.id, art));

        // Also merge any uploaded PDF books dynamically
        try {
          const storedPdf = localStorage.getItem('pdf_reference_books');
          const customPdfList = storedPdf ? JSON.parse(storedPdf) : [];
          if (Array.isArray(customPdfList)) {
            customPdfList.forEach(book => {
              if (!book || !book.judul) return;
              const katLower = (book.kategori || '').toLowerCase();
              if (katLower.includes('kudapan') || katLower.includes('minuman')) {
                const syncId = `pdf-sync-${book.id || book.judul.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
                if (!deletedIds.has(syncId) && !map.has(syncId)) {
                  map.set(syncId, {
                    id: syncId,
                    judul: book.judul,
                    kategori: 'Kudapan & Minuman',
                    ringkasan: book.ringkasan || `Artikel kajian & referensi berdasarkan buku "${book.judul}" karya ${book.penulis || 'Prof. Admi Syarif, Ph.D.'}.`,
                    konten: `Buku Referensi Pustaka: ${book.judul}\nPenulis: ${book.penulis || 'Prof. Admi Syarif, Ph.D.'}\nPenerbit: ${book.penerbit || 'Penerbit Ilmiah Lampung'}\nTahun Terbit: ${book.tahun || '2026'}\nKategori Pustaka: ${book.kategori || 'Kudapan Kue dan Minuman Khas Lampung'}\n\nUraian & Ringkasan Buku:\n${book.ringkasan || 'Dokumentasi inventarisasi dan kajian ilmiah mengenai kudapan serta minuman khas Lampung.'}\n\nKarya ini menyajikan dokumentasi mendalam mengenai warisan gastronomi tradisional Lampung. Dokumen lengkap format PDF dapat diakses dan dibaca melalui koleksi Pustaka Digital Ensiklopedia.`,
                    wilayah: 'Provinsi Lampung',
                    penulis: book.penulis || 'Prof. Admi Syarif, Ph.D.',
                    tanggal: `${book.tahun || 2026}-02-01`,
                    gambar: '/images/kue_engkak.png',
                    status: 'Dipublikasi',
                    referensi: `Buku Digital: "${book.judul}" (${book.tahun || 2026}), Penerbit: ${book.penerbit || 'Prof. Admi Syarif, Ph.D. Press & Unila'}`
                  });
                }
              }
            });
          }
        } catch { }

        const merged = Array.from(map.values());
        setArticles(merged);
        saveCustomArticles(merged);
      } else {
        setIsDbConnected(false);
      }
    } catch (err) {
      console.warn('Gagal memuat artikel dari database MySQL, menggunakan cache lokal:', err);
      setIsDbConnected(false);
    } finally {
      setLoading(false);
    }
  }, [saveCustomArticles]);

  useEffect(() => {
    fetchFromDatabase();

    const handleStorageChange = () => {
      setArticles(loadAllArticles());
    };

    window.addEventListener('ensiklopedia_articles_changed', handleStorageChange);
    window.addEventListener('pdf_books_changed', handleStorageChange);
    window.addEventListener('contributor_articles_changed', handleStorageChange);
    return () => {
      window.removeEventListener('ensiklopedia_articles_changed', handleStorageChange);
      window.removeEventListener('pdf_books_changed', handleStorageChange);
      window.removeEventListener('contributor_articles_changed', handleStorageChange);
    };
  }, [fetchFromDatabase, loadAllArticles]);

  /**
   * Create a new article with optional image file upload, synced to MySQL
   */
  const createArticle = async (articleData, imageFile = null) => {
    const articleId = articleData.id || `art-${Date.now()}`;
    let createdEntry = null;

    // 1. Simpan ke database MySQL melalui API
    try {
      const formData = new FormData();
      formData.append('id', articleId);
      formData.append('judul', articleData.judul);
      formData.append('kategori', articleData.kategori || 'Sejarah');
      formData.append('wilayah', articleData.wilayah || 'Seluruh Lampung');
      formData.append('penulis', articleData.penulis || 'Admin Redaksi Ensiklopedia');
      formData.append('tanggal', articleData.tanggal || new Date().toISOString().split('T')[0]);
      formData.append('status', articleData.status || 'Dipublikasi');
      formData.append('ringkasan', articleData.ringkasan || '');
      formData.append('konten', articleData.konten || '');
      formData.append('referensi', articleData.referensi || '');

      if (imageFile) {
        formData.append('gambar_file', imageFile);
      } else if (articleData.gambar) {
        formData.append('gambar', articleData.gambar);
      }

      const res = await callArticlesApi('', {
        method: 'POST',
        body: formData
      });

      if (res && res.success && res.data) {
        createdEntry = res.data;
        setIsDbConnected(true);
      }
    } catch (apiErr) {
      console.warn('Gagal simpan artikel ke MySQL via API, menggunakan fallback lokal:', apiErr);
    }

    let imageSrc = articleData.gambar || '/images/siger_lampung.png';
    if (imageFile) {
      await saveImageFileToDB(articleId, imageFile);
      imageSrc = `indexeddb://${articleId}`;
    }

    if (!createdEntry) {
      createdEntry = {
        ...articleData,
        id: articleId,
        gambar: imageSrc,
        tanggal: articleData.tanggal || new Date().toISOString().split('T')[0],
        status: articleData.status || 'Dipublikasi',
        createdAt: Date.now()
      };
    } else if (imageFile) {
      createdEntry.gambar = imageSrc;
    }

    const currentCustom = getCustomArticles();
    const updatedCustom = [createdEntry, ...currentCustom.filter(a => a.id !== createdEntry.id)];
    saveCustomArticles(updatedCustom);
    setArticles(prev => [createdEntry, ...prev.filter(a => a.id !== createdEntry.id)]);

    return createdEntry;
  };

  /**
   * Update an existing article, synced to MySQL
   */
  const updateArticle = async (id, updatedFields, imageFile = null) => {
    // 1. Perbarui di database MySQL melalui API
    try {
      const formData = new FormData();
      formData.append('_method', 'PUT');
      formData.append('action', 'update');
      formData.append('id', id);
      formData.append('judul', updatedFields.judul || '');
      formData.append('kategori', updatedFields.kategori || 'Sejarah');
      formData.append('wilayah', updatedFields.wilayah || 'Seluruh Lampung');
      formData.append('penulis', updatedFields.penulis || 'Admin Redaksi Ensiklopedia');
      formData.append('tanggal', updatedFields.tanggal || new Date().toISOString().split('T')[0]);
      formData.append('status', updatedFields.status || 'Dipublikasi');
      formData.append('ringkasan', updatedFields.ringkasan || '');
      formData.append('konten', updatedFields.konten || '');
      formData.append('referensi', updatedFields.referensi || '');

      if (imageFile) {
        formData.append('gambar_file', imageFile);
      } else if (updatedFields.gambar) {
        formData.append('gambar', updatedFields.gambar);
      }

      const res = await callArticlesApi('', {
        method: 'POST',
        body: formData
      });

      if (res && res.success) {
        setIsDbConnected(true);
      }
    } catch (apiErr) {
      console.warn('Gagal perbarui artikel di MySQL via API:', apiErr);
    }

    let imageSrc = updatedFields.gambar;
    if (imageFile) {
      await saveImageFileToDB(id, imageFile);
      imageSrc = `indexeddb://${id}`;
    }

    const currentCustom = getCustomArticles();
    const existingIndex = currentCustom.findIndex(a => a.id === id);

    let updatedCustom;
    if (existingIndex >= 0) {
      updatedCustom = currentCustom.map(a => {
        if (a.id === id) {
          return {
            ...a,
            ...updatedFields,
            gambar: imageSrc !== undefined ? imageSrc : a.gambar,
            updatedAt: Date.now()
          };
        }
        return a;
      });
    } else {
      const baseOriginal = articles.find(a => a.id === id) || {};
      const newOverride = {
        ...baseOriginal,
        ...updatedFields,
        id,
        gambar: imageSrc !== undefined ? imageSrc : baseOriginal.gambar,
        updatedAt: Date.now()
      };
      updatedCustom = [newOverride, ...currentCustom];
    }

    saveCustomArticles(updatedCustom);
    setArticles(prev => prev.map(a => a.id === id ? { ...a, ...updatedFields, gambar: imageSrc !== undefined ? imageSrc : a.gambar } : a));
  };

  /**
   * Delete an article by ID, synced to MySQL
   */
  const deleteArticle = async (id) => {
    // 1. Hapus dari database MySQL melalui API
    try {
      const formData = new FormData();
      formData.append('_method', 'DELETE');
      formData.append('action', 'delete');
      formData.append('id', id);

      const res = await callArticlesApi(`?id=${encodeURIComponent(id)}`, {
        method: 'POST',
        body: formData
      });

      if (res && res.success) {
        setIsDbConnected(true);
      }
    } catch (apiErr) {
      console.warn('Gagal hapus artikel dari MySQL via API:', apiErr);
    }

    // 2. Add ID to deleted_article_ids
    const deleted = getDeletedIds();
    if (!deleted.includes(id)) {
      deleted.push(id);
      try {
        localStorage.setItem('deleted_article_ids', JSON.stringify(deleted));
      } catch (e) {
        console.error('Failed to save deleted article IDs:', e);
      }
    }

    // 3. Remove from custom articles if present
    const currentCustom = getCustomArticles();
    const filteredCustom = currentCustom.filter(a => a.id !== id);
    if (filteredCustom.length !== currentCustom.length) {
      try {
        localStorage.setItem('ensiklopedia_custom_articles', JSON.stringify(filteredCustom));
      } catch (e) {
        console.warn('Failed to update custom articles on delete:', e);
      }
    }

    // 4. Clean up IndexedDB image blob
    await deleteImageFileFromDB(id);

    setArticles(prev => prev.filter(a => a.id !== id));
    window.dispatchEvent(new Event('ensiklopedia_articles_changed'));
  };

  /**
   * Reset all deleted and custom articles back to original default dataset
   */
  const resetToDefault = () => {
    localStorage.removeItem('deleted_article_ids');
    localStorage.removeItem('ensiklopedia_custom_articles');
    fetchFromDatabase();
    window.dispatchEvent(new Event('ensiklopedia_articles_changed'));
  };

  /**
   * Filter helper by category
   */
  const getArticlesByCategory = useCallback((catName) => {
    if (!catName || catName === 'Semua Kategori' || catName === 'Semua') {
      return articles;
    }
    return articles.filter(a => a.kategori && a.kategori.toLowerCase() === catName.toLowerCase());
  }, [articles]);

  return {
    articles,
    createArticle,
    updateArticle,
    deleteArticle,
    resetToDefault,
    getArticlesByCategory,
    syncWithDatabase: fetchFromDatabase,
    isDbConnected,
    loading
  };
};

export default useArticles;

// Comprehensive Data Repository for Ensiklopedia Lampung Digital

// 20 Induk Huruf (Kelabai Surat Lampung) Sesuai Standar Resmi Dinas Pendidikan & Kebudayaan
export const AKSARA_KELABAI_SURAT = [
  { nama: 'Ka', aksara: 'ꤰ', latin: 'ka' },
  { nama: 'Ga', aksara: 'ꤱ', latin: 'ga' },
  { nama: 'Nga', aksara: 'ꤲ', latin: 'nga' },
  { nama: 'Pa', aksara: 'ꤳ', latin: 'pa' },
  { nama: 'Ba', aksara: 'ꤴ', latin: 'ba' },
  { nama: 'Ma', aksara: 'ꤵ', latin: 'ma' },
  { nama: 'Ta', aksara: 'ꤶ', latin: 'ta' },
  { nama: 'Da', aksara: 'ꤷ', latin: 'da' },
  { nama: 'Na', aksara: 'ꤸ', latin: 'na' },
  { nama: 'Ca', aksara: 'ꤹ', latin: 'ca' },
  { nama: 'Ja', aksara: 'ꤺ', latin: 'ja' },
  { nama: 'Nya', aksara: 'ꤻ', latin: 'nya' },
  { nama: 'Ya', aksara: 'ꤼ', latin: 'ya' },
  { nama: 'A', aksara: 'ꤽ', latin: 'a' },
  { nama: 'La', aksara: 'ꤾ', latin: 'la' },
  { nama: 'Ra', aksara: 'ꤿ', latin: 'ra' },
  { nama: 'Sa', aksara: 'ꥀ', latin: 'sa' },
  { nama: 'Wa', aksara: 'ꥁ', latin: 'wa' },
  { nama: 'Ha', aksara: 'ꥂ', latin: 'ha' },
  { nama: 'Gha', aksara: 'ꥃ', latin: 'gha' }
];

// 12 Anak Huruf (Benah Surat Lampung) Sesuai Kaidah Had Lampung
export const AKSARA_BENAH_SURAT = [
  { nama: 'Bicin (Tebing Hulu)', letak: 'Di Atas Induk', bunyi: 'Vokal i', simbol: '꥓', contoh: 'Ka (ꤰ) ➔ Ki (ꤰ꥓)' },
  { nama: 'Ulan (Ulan Hulu)', letak: 'Di Atas Induk', bunyi: 'Vokal e / é', simbol: 'ꥉ', contoh: 'Ka (ꤰ) ➔ Ke (ꤰꥉ)' },
  { nama: 'Bitan (Bitan Bawah)', letak: 'Di Bawah Induk', bunyi: 'Vokal u', simbol: 'ꥈ', contoh: 'Ka (ꤰ) ➔ Ku (ꤰꥈ)' },
  { nama: 'Bitan Bawah (O)', letak: 'Di Bawah Induk', bunyi: 'Vokal o', simbol: 'ꥊ', contoh: 'Ka (ꤰ) ➔ Ko (ꤰꥊ)' },
  { nama: 'Tebing Bawah (Ai)', letak: 'Di Bawah Induk', bunyi: 'Diftong ai', simbol: 'ꥉ', contoh: 'Ka (ꤰ) ➔ Kai' },
  { nama: 'Tekelubai (Au)', letak: 'Di Atas Induk', bunyi: 'Diftong au', simbol: 'ꥋ', contoh: 'Ka (ꤰ) ➔ Kau' },
  { nama: 'Rejenang', letak: 'Di Atas Induk', bunyi: 'Akhiran -ar', simbol: 'ꤿ', contoh: 'Ka (ꤰ) ➔ Kar' },
  { nama: 'Datas', letak: 'Di Atas Induk', bunyi: 'Akhiran -an', simbol: 'ꤲ', contoh: 'Ka (ꤰ) ➔ Kan' },
  { nama: 'Keleniah', letak: 'Samping Kanan', bunyi: 'Akhiran -ah', simbol: 'ꥂ', contoh: 'Ka (ꤰ) ➔ Kah' },
  { nama: 'Nengen (Mates)', letak: 'Samping Kanan', bunyi: 'Tanda Mati (Virama)', simbol: '꥓', contoh: 'Ka (ꤰ) ➔ K (ꤰ꥓)' }
];

export const BAHASA_AKSARA_DICTIONARY = [
  { id: 1, ind: 'Selamat Datang / Salam', lmpA: 'Tabik Pun', lmpO: 'Tabik Pun', aksara: 'ꤶꤴ꥓ꤰ꥓ ꤳꥈꤸ꥓', contoh: 'Tabik pun saudara seunyay' },
  { id: 2, ind: 'Rumah', lmpA: 'Lamban / Anjau', lmpO: 'Nuwo', aksara: 'ꤾꤵ꥓ꤴꤸ꥓', contoh: 'Lamban sikam di Bandar Lampung' },
  { id: 3, ind: 'Makan', lmpA: 'Mangan', lmpO: 'Mano', aksara: 'ꤵꤲꤸ꥓', contoh: 'Tepuy mangan seruit' },
  { id: 4, ind: 'Minum', lmpA: 'Nginum', lmpO: 'Nginem', aksara: 'ꤲ꥓ꤸꥈꤵ꥓', contoh: 'Nginum kopi robusta Liwa' },
  { id: 5, ind: 'Saya / Aku', lmpA: 'Nyak / Sikam', lmpO: 'Nyak / Ikam', aksara: 'ꤻꤰ꥓', contoh: 'Nyak haga luah' },
  { id: 6, ind: 'Kamu / Anda', lmpA: 'Niku / Puskam', lmpO: 'Niku / Metei', aksara: 'ꤸ꥓ꤰꥈ', contoh: 'Niku jak kedo?' },
  { id: 7, ind: 'Terima Kasih', lmpA: 'Kuruh Sumbu / Terima Kasih', lmpO: 'Tarima Kasih', aksara: 'ꤰꥈꤿꥈꥂ꥓ ꥀꥈꤵ꥓ꤴꥈ', contoh: 'Kuruh sumbu atas bantuan niku' },
  { id: 8, ind: 'Cantik / Indah', lmpA: 'Helau / Sebani', lmpO: 'Helau / Sikop', aksara: 'ꥂꥉꤾꥈ', contoh: 'Gadis Lampung helau nihan' },
  { id: 9, ind: 'Ganteng / Tampan', lmpA: 'Menganai', lmpO: 'Menganai', aksara: 'ꤵꥉꤲꤸꥉ', contoh: 'Menganai helau' },
  { id: 10, ind: 'Saudara / Teman', lmpA: 'Puari / Seunyay', lmpO: 'Puarei / Seuney', aksara: 'ꤳꥈꤽꤿ꥓', contoh: 'Sikam puari seunyay' },
  { id: 11, ind: 'Air', lmpA: 'Way', lmpO: 'Way', aksara: 'ꥁꤼ꥓', contoh: 'Way Rajabasa jernih nihan' },
  { id: 12, ind: 'Gunung', lmpA: 'Pematang / Gunung', lmpO: 'Pematang / Gunung', aksara: 'ꤳꥉꤵꤶꤲ꥓', contoh: 'Gunung Pesagi tinggi nihan' }
];

export const AKSARA_MAPPING = {
  'ka': 'ꤰ', 'ga': 'ꤱ', 'nga': 'ꤲ', 'pa': 'ꤳ', 'ba': 'ꤴ', 'ma': 'ꤵ',
  'ta': 'ꤶ', 'da': 'ꤷ', 'na': 'ꤸ', 'ca': 'ꤹ', 'ja': 'ꤺ', 'nya': 'ꤻ',
  'ya': 'ꤼ', 'a': 'ꤽ', 'la': 'ꤾ', 'ra': 'ꤿ', 'sa': 'ꥀ', 'wa': 'ꥁ',
  'ha': 'ꥂ', 'gha': 'ꥃ', 'i': '꥓', 'u': 'ꥈ', 'e': 'ꥉ', 'o': 'ꥊ'
};

export const SEJARAH_DATA = [
  {
    id: 'sej-1',
    era: 'Masa Prasejarah',
    tahun: 'Sebelum Abad ke-7',
    judul: 'Pemukiman Purba & Kebudayaan Megalitikum',
    ringkasan: 'Jejak peradaban manusia purba di Lampung dapat ditemukan di Situs Purbakala Pugung Raharjo, Lampung Timur, yang menampilkan menhir, dolmen, dan punden berundak.',
    deskripsi: 'Kabupaten Lampung Timur menyimpan bukti kuat keberadaan komunitas megalitikum yang berkebangsaan maritim dan agraris. Penemuan kapak batu, manik-manik kuno, dan susunan benteng tanah ganda membuktikan bahwa Lampung telah mendiami pos penting jalur perdagangan laut nusantara barat sejak era prasejarah.',
    wilayah: 'Lampung Timur',
    gambar: '/images/pugung_raharjo_1786981706314.png'
  },
  {
    id: 'sej-2',
    era: 'Kerajaan & Adat Traditional',
    tahun: 'Abad 7 - 16 M',
    judul: 'Kerajaan Sekala Brak & Tulang Bawang',
    ringkasan: 'Kerajaan Sekala Brak di lereng Gunung Pesagi merupakan asal muasal nenek moyang suku Lampung, bersanding dengan kemasyhuran Kerajaan Tulang Bawang.',
    deskripsi: 'Sekala Brak mekar menjadi pusat kebudayaan Lampung dengan pembagian 4 Buay (Kepaksian): Buay Bejalan Diway, Buay Pernong, Buay Nyerupa, dan Buay Belunguh. Dari rumpun Sekala Brak inilah terpancar dua sistem tata adat besar Lampung yaitu Pepadun dan Saibatin yang menjunjung tinggi falsafah Piil Pesenggiri.',
    wilayah: 'Lampung Barat & Tulang Bawang',
    gambar: '/images/sekala_brak_1786982171982.png'
  },
  {
    id: 'sej-3',
    era: 'Masa Kolonial',
    tahun: '1800 - 1942',
    judul: 'Perlawanan Radin Inten II & Perdagangan Lada',
    ringkasan: 'Pemerintah Kolonial Belanda tergiur emas hijau (lada hitam Lampung), memicu perang berkepanjangan pimpinan Pahlawan Nasional Radin Inten II.',
    deskripsi: 'Lada Hitam Lampung (Black Gold) menjadi magnet komoditas global. Radin Inten II memimpin benteng perang di Gunung Rajabasa menentang penjajahan VOC & Belanda hingga titik darah penghabisan pada tahun 1856 dalam usia sangat muda 22 tahun.',
    wilayah: 'Lampung Selatan',
    gambar: '/images/raden_intan_ii_portrait_1788246925042.jpg'
  },
  {
    id: 'sej-4',
    era: 'Perjuangan Kemerdekaan',
    tahun: '1942 - 1949',
    judul: 'Pendudukan Jepang & Agresi Militer',
    ringkasan: 'Rakyat Lampung aktif membakar semangat gerilya melalui Laskar Payan Kurung dan barisan pemuda mempertahankan kemerdekaan RI.',
    deskripsi: 'Selama masa kependudukan Jepang dan Agresi Militer Belanda, wilayah Tanjungkarang-Telukbetung dan Kotabumi menjadi ajang pertempuran sengit. Tokoh pejuang Lampung bahu membahu dengan tentara nasional menjaga kedaulatan Sumatra Selatan bagian selatan.',
    wilayah: 'Bandar Lampung & Lampung Utara',
    gambar: '/images/nuwo_sesat_1786982237672.png'
  },
  {
    id: 'sej-5',
    era: 'Pembentukan Provinsi',
    tahun: '18 Maret 1964',
    judul: 'Kelahiran Provinsi Lampung',
    ringkasan: 'Lampung resmi mekar menjadi Provinsi mandiri terpisah dari Sumatra Selatan berdasarkan Perpu No. 3 Tahun 1964.',
    deskripsi: 'Perjuangan para tokoh adat dan pemerintahan Lampung membuahkan hasil dengan berdirinya Provinsi Lampung beribu kota di Tanjungkarang-Telukbetung (sekarang Kota Bandar Lampung). Kusno Danupoyo dilantik sebagai Gubernur Lampung pertama.',
    wilayah: 'Provinsi Lampung',
    gambar: '/images/siger_lampung.png'
  },
  {
    id: 'sej-6',
    era: 'Lampung Modern',
    tahun: '2000 - Sekarang',
    judul: 'Era Otonomi & Pintu Gerbang Sumatra',
    ringkasan: 'Pembangunan Jalan Tol Trans Sumatra (JTTS), Dermaga Eksekutif Bakauheni, dan pertumbuhan ekonomi berbasis pertanian dan pariwisata.',
    deskripsi: 'Lampung menegaskan posisinya sebagai koridor konektivitas utama Jawa-Sumatra dengan kemajuan pesat di bidang agribisnis, pendidikan tinggi (ITERA & UNILA), pariwisata bahari Pahawang & Kiluan, serta proyek strategis Bakauheni Harbour City.',
    wilayah: 'Seluruh Provinsi',
    gambar: '/images/bandar_lampung_city_1786982645922.png'
  }
];

export const TENTANG_LAMPUNG_DATA = [
  {
    id: 'tentang-1',
    judul: 'Profil Umum & Identitas Provinsi Lampung',
    kategori: 'Profil Umum',
    ringkasan: 'Gambaran umum Provinsi Lampung sebagai pintu gerbang Pulau Sumatra dengan semboyan resmi Sang Bumi Ruwa Jurai.',
    isi: 'Provinsi Lampung resmi berdiri pada tanggal 18 Maret 1964 berdasarkan Peraturan Pemerintah Pengganti Undang-Undang Nomor 3 Tahun 1964 (UU No. 14 Tahun 1964). Beribu kota di Bandar Lampung, wilayah ini membentang di ujung paling selatan Pulau Sumatra dan berfungsi sebagai poros utama penghubung antar-pulau Jawa dan Sumatra.\n\nSemboyan resmi Provinsi Lampung adalah "Sang Bumi Ruwa Jurai" yang berasal dari bahasa Lampung, bermakna "Satu Rumah/Bumi yang Dihuni oleh Dua Jurai/Garis Keturunan Utama" (Adat Saibatin di pesisir dan Adat Pepadun di pedalaman), sekaligus mencerminkan keterbukaan dan keharmonisan sosial warga pendatang yang hidup berdampingan secara damai.',
    falsafah: 'Sang Bumi Ruwa Jurai — Persatuan Adat Saibatin, Pepadun & Keharmonisan Bangsa',
    wilayah: 'Provinsi Lampung (15 Kabupaten/Kota)',
    gelar: 'Provinsi Pintu Gerbang Utama Pulau Sumatra',
    poinPenting: [
      'Hari Jadi Resmi: 18 Maret 1964 (Mekar dari Provinsi Sumatra Selatan)',
      'Ibu Kota Provinsi: Kota Bandar Lampung (Metropolitan Tanjungkarang-Telukbetung)',
      'Semboyan Daerah: Sang Bumi Ruwa Jurai (Dua Pilar Kebudayaan Saibatin & Pepadun)',
      'Mata Pencaharian & Identitas: Koridor Utama Perdagangan, Agribisnis & Kebudayaan'
    ],
    gambar: '/images/siger_lampung.png'
  },
  {
    id: 'tentang-2',
    judul: 'Kondisi Geografis, Bentang Alam & Geowisata',
    kategori: 'Geografi & Alam',
    ringkasan: 'Letak strategis Lampung di Selat Sunda dengan topografi unik pegunungan Bukit Barisan, pesisir pantai, dan gunung api Krakatau.',
    isi: 'Secara geografis, Lampung memiliki luas wilayah daratan mencapai ±35.376 km² yang diapit oleh Samudra Hindia di sebelah barat, Selat Sunda di sebelah selatan, Laut Jawa di sebelah timur, serta berbatasan langsung dengan Provinsi Sumatra Selatan dan Bengkulu di sebelah utara.\n\nBentang alam Lampung sangat beragam, mulai dari gugusan Pegunungan Bukit Barisan Selatan yang hijau, puncak Gunung Pesagi (2.262 mdpl), danau Ranau di dataran tinggi, hingga alur sungai-sungai besar (Way Tulang Bawang, Way Seputih, Way Sekampung) yang menyuburkan lahan pertanian. Di perairan Selat Sunda berdiri kompleks gunung api vulkanik Krakatau yang tersohor di dunia.',
    falsafah: 'Kekayaan Bentang Alam & Geowisata Maritim Sang Bumi Ruwa Jurai',
    wilayah: 'Pesisir Selat Sunda, Bukit Barisan & Samudra Hindia',
    gelar: 'Laboratorium Alam Ekowisata & Kebumian Nusantara',
    poinPenting: [
      'Luas Wilayah Daratan: ±35.376 km² dengan panjang garis pantai 1.105 km',
      'Taman Nasional: TN Way Kambas (Konservasi Gajah) & TN Bukit Barisan Selatan (UNESCO)',
      'Gunung Berapi & Geologi: Gunung Api Anak Krakatau di Selat Sunda',
      'Daerah Aliran Sungai (DAS) Utama: Way Tulang Bawang, Way Seputih & Way Sekampung'
    ],
    gambar: '/images/krakatau_volcano_1786982403736.png'
  },
  {
    id: 'tentang-3',
    judul: 'Demografi, Kemajemukan & Akulturasi Etnis',
    kategori: 'Demografi & Suku',
    ringkasan: 'Kepadatan penduduk Lampung mencapai ~9 juta jiwa dengan kemajemukan etnis dan tradisi gotong royong yang harmonis.',
    isi: 'Berdasarkan data BPS terbaru, jumlah penduduk Provinsi Lampung mencapai sekitar 9,00 juta jiwa. Masyarakat Lampung dikenal sangat majemuk dan toleran. Suku asli Lampung (ulun Lampung) berasal dari rumpun keturunan purba Sekala Brak yang terbagi dalam masyarakat adat Saibatin dan Pepadun.\n\nSejak dimulainya program kolonisasi transmigrasi pertama pada tahun 1935 di Bagelen (Metro) hingga era modern, Lampung berkembang menjadi miniatur Indonesia tempat berbaurnya warga suku Jawa, Sunda, Bali, Minang, Semendo, dan Batak. Kemajemukan ini diikat erat oleh nilai Nengah Nyappur (inklusif bergaul) dan Sakai Sambayan (gotong royong).',
    falsafah: 'Nengah Nyappur & Sakai Sambayan — Toleransi & Gotong Royong Nusantara',
    wilayah: '13 Kabupaten & 2 Kota Otonom',
    gelar: 'Miniatur Kebhinnekaan & Inklusivitas Budaya Indonesia',
    poinPenting: [
      'Jumlah Penduduk: ~9,00 Juta Jiwa (Provinsi terpadat ke-2 di Pulau Sumatra)',
      'Etnisitas: Suku Lampung (Ulun Lampung Saibatin & Pepadun) serta etnis Nusantara',
      'Sejarah Transmigrasi: Pelopor program transmigrasi nasional sejak tahun 1935',
      'Toleransi Beragama & Berbudaya: Kehidupan sosial yang harmonis dan kondusif'
    ],
    gambar: '/images/bandar_lampung_city_1786982645922.png'
  },
  {
    id: 'tentang-4',
    judul: 'Dua Pilar Kebudayaan Adat: Saibatin & Pepadun',
    kategori: 'Struktur Adat & Falsafah',
    ringkasan: 'Struktur adat aristokratis Saibatin di wilayah pesisir bersanding harmonis dengan adat demokratis Pepadun di pedalaman.',
    isi: 'Kebudayaan asli suku Lampung ditopang oleh dua pilar struktur keadatan utama:\n\n1. Adat Saibatin (Pesisir):\nMenganut sistem kepemimpinan aristokratis patrilineal di mana gelar pimpinan adat diwariskan secara lurus murni kepada anak laki-laki tertua (Sultan/Pangeran/Pun). Memiliki ciri khas mahkota Siger bertanduk 7 lekuk.\n\n2. Adat Pepadun (Pedalaman):\nMenganut sistem kepemimpinan demokratis terbuka di mana gelar adat tinggi (Sutan, Pengiran) dapat diraih melalui karya, kontribusi sosial, musyawarah para Penyimbang, dan ritual upacara Begawi Cakak Pepadun. Memiliki ciri khas mahkota Siger bertanduk 9 lekuk (Abung Siwo Mego).',
    falsafah: 'Kemuliaan Garis Ketakwaan & Musyawarah Adat Sang Bumi Ruwa Jurai',
    wilayah: 'Pesisir (Saibatin) & Pedalaman (Pepadun)',
    gelar: 'Saibatin: Sultan/Pangeran/Pun | Pepadun: Sutan/Pengiran/Ratu',
    poinPenting: [
      'Saibatin: Garis keturunan lurus aristokratis (Siger 7 Lekuk Tanduk)',
      'Pepadun: Musyawarah & Kenaikan Gelar melalui Begawi (Siger 9 Lekuk Tanduk)',
      'Simbol Kebanggaan: Mahkota Siger yang dipasang pada puncak arsitektur bangunan',
      'Kitab Hukum Kuno: Kitab Kuntara Raja Niti warisan peradaban Sekala Brak'
    ],
    gambar: '/images/sekala_brak_1786982171982.png'
  },
  {
    id: 'tentang-5',
    judul: 'Etos Moralitas & Falsafah Hidup Piil Pesenggiri',
    kategori: 'Struktur Adat & Falsafah',
    ringkasan: 'Empat pilar pedoman etika moralitas, harga diri, dan keramahtamahan warga Lampung dalam kehidupan sosial.',
    isi: 'Piil Pesenggiri adalah nilai etika moralitas tertinggi masyarakat Lampung yang menegaskan kehormatan, martabat, dan harga diri. Piil Pesenggiri ditopang oleh 4 pilar tingkah laku sosial utama:\n\n1. Juluk Adok: Menjaga kehormatan nama baik sesuai gelar adat yang disandang.\n2. Nemui Nyimah: Murah hati, ramah tamah, dan santun dalam menyambut serta melayani tamu tanpa membeda-bedakan golongan.\n3. Nengah Nyappur: Keterbukaan sosial, toleransi, berwawasan luas, serta aktif dalam pergaulan bermasyarakat.\n4. Sakai Sambayan: Prinsip gotong royong, tolong-menolong, dan solidaritas sosial tanpa pamrih.',
    falsafah: 'Juluk Adok, Nemui Nyimah, Nengah Nyappur, Sakai Sambayan',
    wilayah: 'Seluruh Wilayah Provinsi Lampung',
    gelar: 'Pedoman Etika & Jatidiri Bangsa Lampung',
    poinPenting: [
      'Juluk Adok: Menjaga kehormatan dan bobot nama gelar adat',
      'Nemui Nyimah: Ramah tamah dan pemurah dalam menyambut tamu',
      'Nengah Nyappur: Pandai bergaul, berwawasan luas, dan tidak picik',
      'Sakai Sambayan: Gotong royong dan kebersamaan sosial tanpa pamrih'
    ],
    gambar: '/images/piil_pesenggiri_monument.png'
  },
  {
    id: 'tentang-6',
    judul: 'Potensi Ekonomi, Komoditas Unggulan & Prospek Pembangunan',
    kategori: 'Potensi & Komoditas',
    ringkasan: 'Lampung sebagai produsen utama Kopi Robusta, Lada Hitam, Tapioka, Nanas, dan pusat pariwisata strategis Bakauheni Harbour City.',
    isi: 'Perekonomian Provinsi Lampung didukung oleh sektor agribisnis, agroindustri, perikanan, dan pariwisata bahari:\n\n1. Komoditas Pertanian & Perkebunan:\nLampung merupakan penghasil Kopi Robusta terbesar di Indonesia (asal Liwa & Tanggamus), produsen utama Lada Hitam (Lampung Black Pepper / Emas Hijau), tepung tapioka/singkong, kelapa sawit, gula tebu, serta nanas kaleng ekspor (Great Giant Pineapple).\n\n2. Pariwisata & Prospek Strategis:\nDengan selesainya Tol Trans Sumatra (JTTS), Dermaga Eksekutif Bakauheni, kawasan terpadu Bakauheni Harbour City (BHC), dan keindahan bahari Pahawang, Kiluan & Krui, Lampung menjadi pusat pertumbuhan ekonomi baru di Pulau Sumatra.',
    falsafah: 'Ketahanan Pangan, Kemandirian Ekonomi & Pembangunan Berkelanjutan',
    wilayah: 'Seluruh Provinsi Lampung',
    gelar: 'Pusat Agribisnis & Pariwisata Strategis Gerbang Sumatra',
    poinPenting: [
      'Kopi Robusta: Produsen utama Kopi Robusta kualitas terbaik Indonesia',
      'Lada Hitam Lampung (Black Gold): Komoditas ekspor bersejarah ke pasar internasional',
      'Agroindustri: Pabrik pengolahan nanas kaleng dan tepung tapioka terbesar',
      'Infrastruktur Strategis: Jalan Tol Trans Sumatra (JTTS) & Bakauheni Harbour City (BHC)'
    ],
    gambar: '/images/potensi_ekonomi_ebt_1788246753890.jpg'
  }
];

export const MASYARAKAT_ADAT_DATA = TENTANG_LAMPUNG_DATA;

export const TOKOH_DATA = [
  {
    id: 'tok-1',
    nama: 'Radin Inten II',
    gelar: 'Pahlawan Nasional Republik Indonesia',
    kategori: 'Tokoh Sejarah & Perjuangan',
    tahun: '1834 - 1856',
    asal: 'Lampung Selatan (Kalianda)',
    biografi: 'Radin Inten II adalah raja Kesultanan Lampung dan pahlawan nasional Indonesia yang memimpin perlawanan gerilya rakyat Lampung terhadap penetrasi militer kolonial Belanda di kaki Gunung Rajabasa.',
    kontribusi: 'Membangun pertahanan strategis Benteng Cempaka, menolak monopoli perdagangan lada Belanda, dan mempertahankan kedaulatan Lampung hingga gugur di medan perang pada usia 22 tahun.',
    gambar: '/images/raden_intan_ii_portrait_1788246925042.jpg'
  },
  {
    id: 'tok-3',
    nama: 'H. Mr. Gele Harun Nasution',
    gelar: 'Residen Gerilya Lampung / Pejuang Kemerdekaan',
    kategori: 'Tokoh Pemerintahan & Sejarah',
    tahun: '1910 - 1973',
    asal: 'Bandar Lampung',
    biografi: 'Mr. Gele Harun Nasution adalah advokat pertama di Lampung dan Residen Lampung pada masa Pemerintahan Darurat Republik Indonesia (PDRI) tahun 1948–1949.',
    kontribusi: 'Memindahkan ibu kota pemerintahan gerilya Lampung ke hutan Way Tenong (Lampung Barat) saat Kota Tanjungkarang diserang Belanda pada Agresi Militer II.',
    gambar: '/images/gele_harun_nasution.png'
  },
  {
    id: 'tok-4',
    nama: 'Pangeran Suhaimi Sultan Merah Daniel',
    gelar: 'Sultan Sekala Brak Ke-22',
    kategori: 'Tokoh Adat & Budaya',
    tahun: '1910 - 1988',
    asal: 'Lampung Barat (Liwa)',
    biografi: 'Pemangku adat agung Kepaksian Pernong Sekala Brak yang berjasa besar melestarikan tradisi adat Saibatin serta memelihara manuskrip kuno beraksara Lampung.',
    kontribusi: 'Menjaga kontinuitas adat peradaban Sekala Brak dan mempelopori integrasi lembaga pemangku adat ke dalam bingkai Negara Kesatuan Republik Indonesia (NKRI).',
    gambar: '/images/pangeran_suhaimi.png'
  },
  {
    id: 'tok-5',
    nama: 'Prof. Admi Syarif, Ph.D.',
    gelar: 'Guru Besar Universitas Lampung',
    kategori: 'Tokoh Ilmuwan & Akademisi',
    tahun: '1965 - Sekarang',
    asal: 'Bandar Lampung',
    biografi: 'Admi Syarif adalah guru besar bidang kecerdasan buatan, Universitas Lampung. Ia memperoleh gelar Ph.D. pada bidang Teknologi Informasi dan Industri dari Ashikaga Institute of Technology, Jepang pada 2004. Dia adalah anggota Dewan Riset Daerah (DRD) Provinsi Lampung, anggota Reviewer Penelitian Nasional (RPN), wakil ketua KADIN Lampung dan anggota Dewan pakar Majelis Penyimbang Adat Lampung (MPAL). Selama beberapa tahun terakhir, ia memiliki ketertarikan akan revitalisasi adat dan budaya Lampung dan banyak menulis di berbagai media/surat kabar.',
    kontribusi: 'Penulis buku literatur ilmiah kebudayaan Lampung, perintis preservasi bahasa daerah berbasis teknologi digital, serta peneliti etnobotani kuliner Nusantara.',
    gambar: '/images/prof_admi_syarif.png'
  },
  {
    id: 'tok-6',
    nama: 'H. Zainal Abidin Pagaralam',
    gelar: 'Gubernur Provinsi Lampung Ke-2',
    kategori: 'Tokoh Pemerintahan & Sejarah',
    tahun: '1916 - 1989',
    asal: 'Bandar Lampung',
    biografi: 'Gubernur Provinsi Lampung periode 1966–1973 yang memimpin peletakan batu pertama fondasi pembangunan infrastruktur modern Provinsi Lampung.',
    kontribusi: 'Memelopori pembangunan Pelabuhan Samudra Panjang, pengembangan Bandar Udara Radin Inten II, dan pendirian universitas negeri di Lampung.',
    gambar: '/images/zainal_abidin_pagaralam.jpg'
  },
  {
    id: 'tok-7',
    nama: 'Prof. Dr. Ir. Sumantri Brojonegoro',
    gelar: 'Menteri Pendidikan & Kebudayaan RI / Rektor UI',
    kategori: 'Tokoh Ilmuwan & Akademisi',
    tahun: '1926 - 1973',
    asal: 'Bandar Lampung',
    biografi: 'Cendekiawan dan tokoh pendidikan nasional kelahiran Tanjungkarang yang menjabat sebagai Rektor Universitas Indonesia (1964-1973) dan Menteri Pendidikan & Kebudayaan RI.',
    kontribusi: 'Penggagas modernisasi kurikulum perguruan tinggi nasional dan diabadikan sebagai nama jalan protokol utama di kampus Universitas Lampung.',
    gambar: '/images/sumantri_brojonegoro.png'
  },
  {
    id: 'tok-8',
    nama: 'Sultan Edward Syah Pernong',
    gelar: 'Sultan Sekala Brak Ke-23 / Tokoh Adat',
    kategori: 'Tokoh Adat & Budaya',
    tahun: '1958 - Sekarang',
    asal: 'Lampung Barat (Liwa)',
    biografi: 'Sultan Kepaksian Pernong Sekala Brak Ke-23 yang aktif membina pelestarian adat istiadat, mahakarya kriya Tapis, dan seni pertunjukan WBTb Lampung.',
    kontribusi: 'Pengayom kebudayaan Lampung Saibatin & Pepadun, mantan Kapolda Lampung, dan pelindung suaka adat istiadat Nusantara.',
    gambar: '/images/sultan_edward_syah_pernong.png'
  }
];

export const SENI_TRADISI_DATA = [
  {
    id: 'seni-1',
    nama: 'Tari Sigeh Penguten (Tari Sembah)',
    kategori: 'Tari Tradisional',
    ringkasan: 'Tarian sakral penyambutan tamu agung khas Lampung yang melambangkan penghormatan dan kehangatan tata krama Nemui Nyimah.',
    deskripsi: 'Tari Sigeh Penguten adalah perpaduan ragam gerak tari dari rumpun Pepadun dan Saibatin. Penari mengenakan busana agung adat lengkap bertahtakan Mahkota Siger di kepala, membawa Tepak (kotak sirih emas). Pada bagian puncak tarian, para penari mempersembahkan sekapur sirih kepada tamu kehormatan sebagai tanda penyambutan resmi dan persaudaraan.',
    wilayah: 'Seluruh Provinsi Lampung',
    peralatan: 'Mahkota Siger, Tepak Sirih Emas, Tanggai Emas, Kebaya Agung, Kain Tapis',
    maknaBudaya: 'Wujud Falsafah Nemui Nyimah (Kemurahan Hati & Penghormatan Tamu)',
    poinPenting: [
      'Penyatuan estetika tari tradisi Pepadun dan Saibatin sejak tahun 1989',
      'Pemberian sekapur sirih dari Tepak kepada tamu utama di akhir tarian',
      'Diiringi alunan gamelan kelintang khas Lampung yang bernuansa agung'
    ],
    gambar: '/images/tari_sigeh_penguten.png'
  },
  {
    id: 'seni-2',
    nama: 'Gamolan Pekhing (Gamolan Cetik)',
    kategori: 'Musik Tradisional',
    ringkasan: 'Alat musik pukul bambu purba khas Lampung Barat yang diakui sebagai Warisan Budaya Takbenda (WBTb) Indonesia.',
    deskripsi: 'Gamolan Pekhing adalah instrumen musik bambu purba yang diperkirakan berkembang sejak zaman Kerajaan Sekala Brak dan mendahului gamelan perunggu di Jawa. Terdiri dari 7 bilah bambu betung yang diikat rapat di atas selokah kayu resonator. Dimainkan dengan dua pemukul kayu berlapis karet untuk menghasilkan nada pentatonis khas nada 1, 2, 3, 5, 6, 7.',
    wilayah: 'Lampung Barat & Pesisir Barat',
    peralatan: 'Bilah Bambu Betung (Pekhing), Batang Resonator Kayu, Pemukul Kayu',
    maknaBudaya: 'Instrumen Musik Purba Warisan Peradaban Sekala Brak',
    poinPenting: [
      'Memiliki 7 bilah tangga nada pentatonis bambu asli nusantara',
      'Ditetapkan sebagai Warisan Budaya Takbenda (WBTb) Indonesia oleh Kemendikbud',
      'Dipahat di relief Candi Borobudur sebagai bukti instrumen purba nusantara'
    ],
    gambar: '/images/gamolan_pekhing.png'
  },
  {
    id: 'seni-3',
    nama: 'Tari Melinting (Klasik Istana)',
    kategori: 'Tari Tradisional',
    ringkasan: 'Tari istana klasik keraton Melinting yang diciptakan oleh Ratu Melinting pada abad ke-16 di Lampung Timur.',
    deskripsi: 'Tari Melinting diciptakan oleh Penembahan Mas Ratu Melinting (Raja Kerajaan Melinting) untuk ritual istana. Pembawaan tarian ini memadukan gerakan linsei, babar kipas, dan melompat anggun yang dibawakan oleh bujang-gadis istana dengan properti kipas lipat berwarna-warni.',
    wilayah: 'Labuhan Maringgai, Lampung Timur',
    peralatan: 'Kipas Warna-warni, Kopiah Karan, Kikat Headband, Kebaya & Tapis',
    maknaBudaya: 'Keagungan Seni Keraton Istana Lampung',
    poinPenting: [
      'Diwariskan secara murni oleh garis keturunan Kesultanan Melinting sejak 1500-an',
      'Gerakan kipas cepat dan lincah melambangkan keagungan dan kegigihan',
      'Diberagakan pada festival kebudayaan internasional dan penyambutan kepresidenan'
    ],
    gambar: '/images/tari_melinting.jpg'
  },
  {
    id: 'seni-4',
    nama: 'Pesta Sekura & Seni Topeng Sekura',
    kategori: 'Seni Topeng & Pesta Rakyat',
    ringkasan: 'Tradisi Pesta Topeng kayu Sekura khas masyarakat Saibatin Pesisir Barat saat merayakan Hari Raya Idul Fitri.',
    deskripsi: 'Sekura adalah tradisi pesta topeng rakyat paling spektakuler di Pesisir Barat dan Liwa. Warga mengenakan topeng kayu tradisional (Sekura Betik/Karakter Halus & Sekura Kamak/Karakter Lucu) berbaju rumbai kain warna-warni. Berkeliling dari pekon (desa) ke pekon lain untuk bersilaturahmi, atraksi panjat pinang, dan bersendau gurau.',
    wilayah: 'Liwa, Lampung Barat & Pesisir Barat',
    peralatan: 'Topeng Kayu Sekura, Rumbai Fabric, Kacamata Kuno, Selendang Pesisir',
    maknaBudaya: 'Pesta Sukacita Kemenangan & Silaturahmi Idul Fitri',
    poinPenting: [
      'Sekura Betik (Topeng Tampan/Prajurit) & Sekura Kamak (Topeng Lucu/Rakyat)',
      'Digelar secara maraton 1 s/d 7 Syawal Idul Fitri antar desa',
      'Simbol kebersamaan tanpa sekat status sosial'
    ],
    gambar: '/images/pesta_sekura.png'
  },
  {
    id: 'seni-5',
    nama: 'Tari Cangget (Ritual Begawi Pepadun)',
    kategori: 'Tari Tradisional',
    ringkasan: 'Tarian ritual sakral pemuda-pemudi adat Pepadun saat pelaksanaaan upacara Begawi Cakak Pepadun.',
    deskripsi: 'Tari Cangget adalah tarian sakral tua yang ditarikan di Balai Nuwo Sesat. Berfungsi sebagai media pertemuan dan perkenalan adat bagi Muli (gadis) dan Menganai (bujang) dari berbagai Buay/Marga. Ragam jenis Cangget meliputi Cangget Ngettir, Cangget Bakha, dan Cangget Agung saat pemberian gelar Sutan.',
    wilayah: 'Kotabumi, Abung, Tulang Bawang, Central Lampung',
    peralatan: 'Tepak Adat, Kelintang Gamelan, Mahkota Siger, Keris Punduk',
    maknaBudaya: 'Silaturahmi Musyawarah Muli-Menganai & Peresmian Adok',
    poinPenting: [
      'Ditarikan khusus di atas panggung Balai Musyawarah Nuwo Sesat',
      'Menilai tatakrama, kesantunan, dan pembawaan diri bujang-gadis Lampung',
      'Bagian tak terpisahkan dari ritual Begawi penganugerahan gelar Sutan'
    ],
    gambar: '/images/tari_cangget.png'
  },
  {
    id: 'seni-6',
    nama: 'Gitar Tunggal & Puisi Lisan (Pisaan / Bandung)',
    kategori: 'Musik & Sastra Lisan',
    ringkasan: 'Seni pertunjukan petikan gitar akustik tunggal yang mengiringi bait-bait lantunan sastra lisan berpola pantun khas Lampung.',
    deskripsi: 'Gitar Tunggal Lampung adalah seni musik tutur di mana seorang musisi memetik gitar akustik dengan steman khusus (Steman Has/Lampung) sambil menyanyikan bait-bait Pisaan, Padiangan, atau Bandung. Liriknya berisi ujaran nasihat moral, kisah perjalanan hidup, hingga ungkapan cinta romantis muda-mudi.',
    wilayah: 'Seluruh Provinsi Lampung',
    peralatan: 'Gitar Akustik Steman Khas Lampung, Teks Manuskrip Lisan',
    maknaBudaya: 'Pengungkapan Rasa & Nilai Edukasi Moralitas Sastra Tutur',
    poinPenting: [
      'Gaya petikan unik dengan steman khas bernuansa melankolis khas Lampung',
      'Menyampaikan pesan Piil Pesenggiri melalui syair pantun lisan',
      'Sering dipentaskan pada pesta malam Ningkuk dan syukuran keluarga'
    ],
    gambar: '/images/gitar_tunggal.png'
  },
  {
    id: 'seni-7',
    nama: 'Seni Sulam Kain Tapis Lampung',
    kategori: 'Kerajinan & Kriya',
    ringkasan: 'Seni kriya tenun sulam benang emas mahakarya wanita Lampung yang bernilai estetika dan status sosial tinggi.',
    deskripsi: 'Kain Tapis adalah pakaian tenun tradisional wanita Lampung berbahan katun tenun gelap yang disulam (cucuk) menggunakan benang emas atau perak. Ragam motif sakral meliputi Motif Inuh (kapal laut purba), Motif Raja Medua (flora istana), dan Motif Pucuk Rebung (pertumbuhan hidup).',
    wilayah: 'Lampung Selatan, Pesawaran, Pesisir Barat, Bandar Lampung',
    peralatan: 'Tekang (Bingkai Kayu Sulam), Jarum Cucuk, Benang Emas/Perak, Kain Tenun',
    maknaBudaya: 'Mahakarya Seni Kriya & Penanda Status Kehormatan Adat',
    poinPenting: [
      'Dibuat secara handmade membutuhkan waktu hingga bertulan-bulan per helai',
      'Ditetapkan sebagai Warisan Budaya Takbenda (WBTb) Indonesia',
      'Diaplikasikan pada busana resmi adat, kain dinding, dan fashion modern'
    ],
    gambar: '/images/tapis_lampung.jpg'
  }
];

export const KULINER_DATA = [
  {
    id: 'kul-1',
    nama: 'Seruit Lampung',
    kategori: 'Makanan Utama',
    bahan: 'Ikan Sungai Bakar (Ikan Baung/Nilam/Gabus), Sambal Terasi Mentah, Tempoyak (Durian Fermentasi), Mangga Muda (Mempelam), Air Jeruk Kunci, Lalapan Segar (Lembayung, Terung Lalap, Petai)',
    asal: 'Lampung Utara, Tulang Bawang, Way Kanan, Central Lampung',
    deskripsi: 'Seruit adalah maheisi atau mahakarya kuliner khas Lampung berupa ramuan ikan bakar sungai segar yang dilumatkan bersama sambal terasi mentah, tempoyak durian fermentasi, perasan jeruk kunci, dan cacahan mangga muda dalam sebuah wadah cobek kayu. Tradisi memakan Seruit bersama-sama oleh keluarga besar dinamakan "Nyeruit".',
    nilaiBudaya: 'Nyeruit melambangkan kebersamaan, kehangatan kekeluargaan, serta pemersatu tali silaturahmi suku Lampung.',
    gambar: '/images/seruit_lampung.jpg'
  },
  {
    id: 'kul-2',
    nama: 'Gulai Taboh',
    kategori: 'Makanan Utama',
    bahan: 'Ikan Salai (Asap) / Ikan Tuhuk Marlin Segar, Santan Kelapa Kental, Rebung Muda, Kacang Merah, Daun Melinjo, Kunyit, Lengkuas, Serai',
    asal: 'Pesisir Barat & Lampung Barat (Adat Saibatin)',
    deskripsi: 'Gulai Taboh adalah gulai santan kental khas daerah pesisir barat Lampung yang diolah dengan memasak ikan asap (salai) atau ikan marlin segar bersama rebusan kacang merah, rebung muda, daun melinjo, dan rempah kunyit alami. Hidangan ini memadukan rasa gurih santan, harum ikan asap, dan kesegaran rempah Nusantara.',
    nilaiBudaya: 'Sajian kehormatan agung pada upacara Nayuh (pesta adat saibatin) dan penyambutan tamu istimewa.',
    gambar: '/images/gulai_taboh.jpg'
  },
  {
    id: 'kul-3',
    nama: 'Sekubal (Subal)',
    kategori: 'Kudapan Tradisional',
    bahan: 'Beras Ketan Putih, Santan Kelapa Kental, Garam Halus, Daun Pisang Batu',
    asal: 'Seluruh Wilayah Provinsi Lampung',
    deskripsi: 'Sekubal adalah kuliner tradisional khas Lampung berbahan dasar beras ketan dan santan kental yang disusun dalam gulungan daun pisang berbentuk tabung rapat, kemudian dikukus secara kontinyu selama 8 hingga 10 jam. Bertekstur kenyal, gurih, dan tahan lama, Sekubal biasa disantap dipadukan dengan rendang atau bumbu sambal tempoyak.',
    nilaiBudaya: 'Makanan wajib perayaan Idul Fitri, Idul Adha, dan hantaran dalam prosesi upacara Begawi Pepadun.',
    gambar: '/images/sekubal_lampung.jpg'
  },
  {
    id: 'kul-4',
    nama: 'Kue Engkak Ketan',
    kategori: 'Kudapan Manis',
    bahan: 'Tepung Ketan Putih, Santan Kelapa Pekat, Telur Ayam/Bebek, Gula Pasir, Mentega',
    asal: 'Bandar Lampung & Lampung Selatan',
    deskripsi: 'Kue Engkak adalah kudapan manis tradisional khas Lampung yang bertekstur lapis legit kenyal dan lembut. Dibuat dengan memanggang adonan ketan dan santan lapis demi lapis menggunakan loyang khusus di atas api perlahan, menghasilkan aroma harum gurih kelapa dan rasa manis yang kaya.',
    nilaiBudaya: 'Kue lambang kehormatan yang disajikan sebagai hantaran wajib lamaran (Sesumbar) dan pesta pernikahan adat.',
    gambar: '/images/kue_engkak.png'
  },
  {
    id: 'kul-5',
    nama: 'Gulai Tempoyak Ikan Baung',
    kategori: 'Makanan Utama',
    bahan: 'Daging Durian Fermentasi (Tempoyak), Ikan Baung Sungai / Patin, Cabai Merah Kriting, Kunyit, Serai, Daun Kesum / Kemangi',
    asal: 'Tulang Bawang & Lampung Utara',
    deskripsi: 'Gulai Tempoyak adalah masakan gulai asam pedas khas pedalaman Lampung yang memanfaatkan fermentasi durian asli (tempoyak). Ikan Baung segar dimasak langsung dalam kuah tempoyak tanpa santan, menghasilkan cita rasa asam aromatik durian, pedas cabai merah, dan gurih manis daging ikan sungai.',
    nilaiBudaya: 'Warisan teknik pengawetan bahan pangan lokal durian hasil panen raya masyarakat pedalaman Lampung.',
    gambar: '/images/gulai_tempoyak_baung.png'
  },
  {
    id: 'kul-6',
    nama: 'Pandap (Pepes Daun Talas Pesisir)',
    kategori: 'Makanan Utama',
    bahan: 'Ikan Tongkol / Pasir, Parutan Kelapa Sangrai, Bumbu Rempah Halus, Bungkus Daun Talas Kuno (10-15 Lapis), Daun Pisang Outer',
    asal: 'Pesisir Barat (Krui)',
    deskripsi: 'Pandap adalah olahan kuliner unik khas Pesisir Barat berupa daging ikan cincang yang dicampur rempah bumbu pedas dan parutan kelapa, lalu dibungkus berlapis-lapis menggunakan daun talas muda hingga rapat. Pandap dikukus selama 8 jam nonstop hingga daun talas menjadi lembut dan hilang rasa gatalnya.',
    nilaiBudaya: 'Keterampilan mengolah daun talas lokal menjadi hidangan gurih bernilai gizi tinggi warisan leluhur pesisir.',
    gambar: '/images/pandap_pesisir.jpg'
  },
  {
    id: 'kul-7',
    nama: 'Umbu (Tumis Tunas Rotan Muda)',
    kategori: 'Sayur & Kudapan',
    bahan: 'Pucuk Tunas Rotan Muda (Umbu), Bumbu Tumis Cabai Merah, Bawang Merah, Bawang Putih, Santan Encer',
    asal: 'Lampung Barat, Tanggamus, Lampung Utara',
    deskripsi: 'Umbu adalah hidangan eksotis khas masyarakat pedalaman Lampung yang memanfaatkan bagian pucuk tunas rotan muda yang masih lembut. Umbu direbus untuk mengurangi rasa pahit alaminya, kemudian ditumis pedas atau dimasak gulai santan encer, menghasilkan cita rasa pahit gurih khas penyegar selera makan.',
    nilaiBudaya: 'Ketahanan pangan lokal masyarakat pedalaman yang memanfaatkan hasil hutan non-kayu secara arif.',
    gambar: '/images/umbu_rotan.png'
  },
  {
    id: 'kul-8',
    nama: 'Kopi Robusta Lampung (Liwa & Ulubelu)',
    kategori: 'Minuman Tradisional',
    bahan: 'Biji Kopi Robusta Pilihan (Petik Merah Liwa / Tanggamus), Sangrai Tradisional',
    asal: 'Lampung Barat (Liwa) & Tanggamus (Ulubelu)',
    deskripsi: 'Kopi Robusta Lampung adalah minuman khas berupa seduhan kopi robusta bermutu tinggi dari dataran tinggi pegunungan Lampung. Memiliki aroma smoky mantap, body yang tebal (full-bodied), serta tingkat keasaman rendah dengan sentuhan rasa cokelat dan rempah alami.',
    nilaiBudaya: 'Minuman diplomasi sosial wajib saat musyawarah adat dan lambang keramahtamahan tuan rumah suku Lampung.',
    gambar: '/images/kopi_robusta_lampung.png'
  }
];

export const WILAYAH_DATA = [
  {
    id: 'wil-1',
    nama: 'Kota Bandar Lampung',
    jenis: 'Kota Otonom',
    ibuKota: 'Tanjungkarang Pusat',
    luas: '197,22 km²',
    penduduk: '1.184.949 Jiwa',
    kecamatan: 20,
    kelurahan: 126,
    potensi: 'Pusat Jasa, Perdagangan, Pelabuhan Samudra Panjang, Perguruan Tinggi (UNILA/UIN/ITERA), & Wisata Perkotaan',
    sejarah: 'Kota Bandar Lampung merupakan penggabungan bersejarah Kota Tanjungkarang dan Kota Telukbetung pada 17 Juni 1982 yang diresmikan sebagai ibu kota Provinsi Lampung.',
    lat: -5.4292,
    lng: 105.2611,
    gambar: '/images/bandar_lampung_map.jpg'
  },
  {
    id: 'wil-2',
    nama: 'Kabupaten Lampung Selatan',
    jenis: 'Kabupaten',
    ibuKota: 'Kalianda',
    luas: '2.007,01 km²',
    penduduk: '1.082.411 Jiwa',
    kecamatan: 17,
    kelurahan: 260,
    potensi: 'Pelabuhan Penyeberangan Utama Bakauheni, Gunung Api Krakatau, Benteng Radin Inten II, Prasasti Palas Pasemah, Jagung & Lada',
    sejarah: 'Kabupaten induk tempat berdirinya Benteng Cempaka perjuangan Pahlawan Nasional Radin Inten II dan Pintu Gerbang Utama peradaban Pulau Sumatra.',
    lat: -5.7000,
    lng: 105.5833,
    gambar: '/images/lampung_selatan_map.jpg'
  },
  {
    id: 'wil-3',
    nama: 'Kabupaten Lampung Barat',
    jenis: 'Kabupaten',
    ibuKota: 'Liwa',
    luas: '2.142,78 km²',
    penduduk: '307.820 Jiwa',
    kecamatan: 15,
    kelurahan: 136,
    potensi: 'Sentra Kopi Robusta Liwa, Danau Ranau, Kebun Raya Liwa (KRL), Situs Megalitikum Batu Brak, Kerajaan Sekala Brak',
    sejarah: 'Wilayah pegunungan dataran tinggi yang diakui secara historis sebagai tanah peninggalan purba dan asal-usul masyarakat adat suku Lampung (Sekala Brak).',
    lat: -5.0253,
    lng: 104.0950,
    gambar: '/images/lampung_barat_map.jpg'
  },
  {
    id: 'wil-4',
    nama: 'Kabupaten Lampung Timur',
    jenis: 'Kabupaten',
    ibuKota: 'Sukadana',
    luas: '5.325,03 km²',
    penduduk: '1.118.000 Jiwa',
    kecamatan: 24,
    kelurahan: 264,
    potensi: 'Taman Nasional Way Kambas (Konservasi Gajah & Badak Sumatra), Situs Megalitikum Pugung Raharjo, Lada Hitam & Singkong Tapioka',
    sejarah: 'Pusat suaka cagar alam internasional habitat Gajah Sumatra dan kawasan pelestarian 3 zaman peradaban purbakala Pugung Raharjo.',
    lat: -5.0833,
    lng: 105.7500,
    gambar: '/images/lampung_timur_map.png'
  },
  {
    id: 'wil-5',
    nama: 'Kabupaten Pesawaran',
    jenis: 'Kabupaten',
    ibuKota: 'Gedong Tataan',
    luas: '1.173,77 km²',
    penduduk: '477.800 Jiwa',
    kecamatan: 11,
    kelurahan: 144,
    potensi: 'Wisata Bahari Pulau Pahawang, Teluk Kiluan (Konservasi Lumba-lumba), Kakao, Perkebunan Kopi, & Sentra Kriya Kain Tapis',
    sejarah: 'Dimekarkan dari Kabupaten Lampung Selatan pada tahun 2007, menjelma menjadi pusat pariwisata bahari bawah laut terkemuka di Indonesia.',
    lat: -5.4167,
    lng: 105.1000,
    gambar: '/images/pesawaran_map.jpg'
  },
  {
    id: 'wil-6',
    nama: 'Kabupaten Tanggamus',
    jenis: 'Kabupaten',
    ibuKota: 'Kota Agung',
    luas: '3.020,64 km²',
    penduduk: '640.708 Jiwa',
    kecamatan: 20,
    kelurahan: 299,
    potensi: 'Pantai Gigi Hiu (Pegadungan), Geothermal Panas Bumi Ulubelu, Teluk Semangka, Prasasti Batu Bedil, Perikanan Laut Dalam',
    sejarah: 'Kabupaten pesisir teluk laut dalam di kaki Gunung Tanggamus yang kaya akan potensi panas bumi dan situs prasasti megalitikum kuno.',
    lat: -5.4833,
    lng: 104.6333,
    gambar: '/images/tanggamus_map.jpg'
  },
  {
    id: 'wil-7',
    nama: 'Kabupaten Pesisir Barat',
    jenis: 'Kabupaten',
    ibuKota: 'Krui',
    luas: '2.907,23 km²',
    penduduk: '167.339 Jiwa',
    kecamatan: 11,
    kelurahan: 118,
    potensi: 'Surfing Kelas Dunia Pantai Tanjung Setia Krui, Hutan Damar Mata Kucing, Adat Pesisir Saibatin, Ikan Marlin (Tuhuk)',
    sejarah: 'Dimekarkan dari Lampung Barat pada tahun 2012, menjadi destinasi utama peselancar internasional berkat gulungan ombak Samudra Hindia.',
    lat: -5.1933,
    lng: 103.9400,
    gambar: '/images/pesisir_barat_map.jpg'
  },
  {
    id: 'wil-8',
    nama: 'Kabupaten Lampung Utara',
    jenis: 'Kabupaten',
    ibuKota: 'Kotabumi',
    luas: '2.725,63 km²',
    penduduk: '652.856 Jiwa',
    kecamatan: 23,
    kelurahan: 247,
    potensi: 'Pusat Kebudayaan Adat Pepadun Abung Siwo Mego, Perkebunan Tebu & Tapioka, Bendungan Way Rarem, Sastra Tutur Wawancan',
    sejarah: 'Kabupaten bersejarah tempat berakar dan berkembangnya sembilan marga besar suku Lampung beradat Pepadun (Abung Siwo Mego).',
    lat: -4.8167,
    lng: 104.8833,
    gambar: '/images/lampung_utara_map.jpg'
  },
  {
    id: 'wil-9',
    nama: 'Kabupaten Tulang Bawang',
    jenis: 'Kabupaten',
    ibuKota: 'Menggala',
    luas: '3.466,32 km²',
    penduduk: '430.630 Jiwa',
    kecamatan: 15,
    kelurahan: 151,
    potensi: 'Pelabuhan Sungai Way Tulang Bawang, Tambak Udang Dipasena, Bandar Dagang Kuno Menggala, Rumah Panggung Kayu Menggala',
    sejarah: 'Kabupaten tempat berdirinya Kerajaan Purba Tulang Bawang abad ke-4 Masehi yang dicatat dalam kronik Tiongkok (To-Lang Po-Huang).',
    lat: -4.4333,
    lng: 105.2667,
    gambar: '/images/tulang_bawang_map.jpg'
  },
  {
    id: 'wil-10',
    nama: 'Kota Metro',
    jenis: 'Kota Otonom',
    ibuKota: 'Metro Pusat',
    luas: '68,74 km²',
    penduduk: '173.528 Jiwa',
    kecamatan: 5,
    kelurahan: 22,
    potensi: 'Kota Pendidikan (Pusat Kampus & Sekolah), Sejarah Kolonisasi Transmigrasi (Bedeng 1935), Taman Merdeka, Wisata Kuliner',
    sejarah: 'Kota otonom kedua di Provinsi Lampung yang dirancang tata kotanya sejak era kolonisasi transmigrasi pertama Nusantara tahun 1935.',
    lat: -5.1131,
    lng: 105.3069,
    gambar: '/images/kota_metro_map.png'
  },
  {
    id: 'wil-11',
    nama: 'Kabupaten Lampung Tengah',
    jenis: 'Kabupaten',
    ibuKota: 'Gunung Sugih',
    luas: '4.789,82 km²',
    penduduk: '1.498.411 Jiwa',
    kecamatan: 28,
    kelurahan: 311,
    potensi: 'Lumbung Padi Utama, Industri Tapioka & Gula Nanas (Great Giant Pineapple), Peternakan Sapi Terpadu, Kebudayaan Pubian Telu Suku',
    sejarah: 'Kabupaten dengan populasi terbesar dan wilayah terluas di pedalaman Lampung yang menjadi pusat agribisnis dan agroindustri nasional.',
    lat: -4.9500,
    lng: 105.2000,
    gambar: '/images/lampung_tengah_map.jpg'
  },
  {
    id: 'wil-12',
    nama: 'Kabupaten Tulang Bawang Barat',
    jenis: 'Kabupaten',
    ibuKota: 'Panaragan',
    luas: '1.201,00 km²',
    penduduk: '304.770 Jiwa',
    kecamatan: 9,
    kelurahan: 96,
    potensi: 'Ikon Arsitektur Dunia Kompleks Islam Dibawah Cahaya (Masjid 99 Cahaya), Balai Adat Sesat Agung, Karet & Kelapa Sawit',
    sejarah: 'Dimekarkan dari Tulang Bawang tahun 2008, bertransformasi menjadi pusat destinasi wisata kebudayaan dan arsitektur filosofis terdepan.',
    lat: -4.4833,
    lng: 105.0833,
    gambar: '/images/tulang_bawang_barat_map.png'
  },
  {
    id: 'wil-13',
    nama: 'Kabupaten Way Kanan',
    jenis: 'Kabupaten',
    ibuKota: 'Blambangan Umpu',
    luas: '3.921,63 km²',
    penduduk: '488.480 Jiwa',
    kecamatan: 14,
    kelurahan: 227,
    potensi: 'Air Terjun Curup Gangsa, Wisata Arung Jeram Sungai Way Kanan, Perkebunan Karet, Sawit & Kopi, Tambang Mas Alami',
    sejarah: 'Kabupaten "Seribu Sungai" di perbatasan Sumatra Selatan tempat tinggal masyarakat adat Pepadun Marga Buay Lima.',
    lat: -4.5000,
    lng: 104.5333,
    gambar: '/images/way_kanan_map.jpg'
  },
  {
    id: 'wil-14',
    nama: 'Kabupaten Pringsewu',
    jenis: 'Kabupaten',
    ibuKota: 'Pringsewu',
    luas: '625,00 km²',
    penduduk: '409.840 Jiwa',
    kecamatan: 9,
    kelurahan: 131,
    potensi: 'Wisata Budaya & Bambu, Pusat UMKM Kriya Bambu, Perikanan Air Tawar (Ikan Gurame/Patin), Bukit Restu (Puncak Pohon)',
    sejarah: 'Dimekarkan dari Tanggamus pada tahun 2008, berkembang pesat sebagai pusat perdagangan, jasa, dan edukasi di jalur lintas barat.',
    lat: -5.3500,
    lng: 104.9833,
    gambar: '/images/pringsewu_map.jpg'
  },
  {
    id: 'wil-15',
    nama: 'Kabupaten Mesuji',
    jenis: 'Kabupaten',
    ibuKota: 'Wiralaga Mulya',
    luas: '2.184,00 km²',
    penduduk: '232.140 Jiwa',
    kecamatan: 7,
    kelurahan: 105,
    potensi: 'Pesisir Sungai Mesuji, Perkebunan Kelapa Sawit & Karet skala besar, Budidaya Ikan Sungai, Dermaga Sungai Wiralaga',
    sejarah: 'Kabupaten paling utara Lampung di perbatasan Sumatra Selatan yang dimekarkan tahun 2008 dengan kekayaan potensi hasil perkebunan sawit dan perikanan air tawar.',
    lat: -4.0500,
    lng: 105.4000,
    gambar: '/images/mesuji_map.jpg'
  }
];

export const ALAM_LINGKUNGAN_DATA = [
  {
    id: 'alam-1',
    nama: 'Taman Nasional Way Kambas (TNWK)',
    kategori: 'Taman Nasional & Konservasi',
    ringkasan: 'Taman Warisan ASEAN (ASEAN Heritage Park) seluas 125.621 hektar benteng utama pelindung Gajah & Badak Sumatra.',
    deskripsi: 'Taman Nasional Way Kambas di Kabupaten Lampung Timur merupakan salah satu cagar alam tertua di Indonesia yang ditetapkan sejak tahun 1937. TNWK menampung Pusat Konservasi Gajah Sumatra (PKGK) dan Suaka Rhino Sumatra (SRS) yang menjadi satu-satunya tempat penangkaran semi-alami Badak Sumatra berkulit ganda di dunia. Kawasan ini terdiri dari ekosistem hutan dataran rendah, rawa air tawar, dan padang ilalang.',
    lokasi: 'Kabupaten Lampung Timur',
    luas: '125.621 Hektar',
    status: 'ASEAN Heritage Park & Ramsar Site',
    floraFauna: 'Gajah Sumatra (Elephas maximus sumatranus), Badak Sumatra (Dicerorhinus sumatrensis), Harimau Sumatra, Beruang Madu, Mentok Rawa',
    poinPenting: [
      'Pusat Pelatihan & Konservasi Gajah Sumatra tertua dan terbesar di Indonesia',
      'Suaka Rhino Sumatra (SRS) tempat kelahiran anak Badak Sumatra langka',
      'Ditetapkan sebagai ASEAN Heritage Park pada Konferensi Menteri Lingkungan Hidup ASEAN',
      'Habitat utama burung langka migratori Asia Pasifik'
    ],
    gambar: '/images/way_kambas_elephant_1786982380121.png'
  },
  {
    id: 'alam-2',
    nama: 'Cagar Alam Kompleks Krakatau & Anak Krakatau',
    kategori: 'Gunung & Geo-Heritage',
    ringkasan: 'Kompleks gunung berapi vulkanik legendaris di Selat Sunda tempat terjadinya erupsi cataclysmic global tahun 1883.',
    deskripsi: 'Kompleks Cagar Alam Kepulauan Krakatau meliputi Pulau Rakata, Sertung, Panjang, dan gunung api muda Anak Krakatau yang muncul dari permukaan laut pada tahun 1927. Letusan dahsyat Krakatau pada 26-27 Agustus 1883 menciptakan gelombang tsunami raksasa, mengubah peta geografi Selat Sunda, dan menurunkan suhu rata-rata permukaan bumi hingga 1.2°C.',
    lokasi: 'Selat Sunda, Lampung Selatan',
    luas: '13.735 Hektar (Darat & Perairan)',
    status: 'Cagar Alam & Cagar Laut Geo-Heritage',
    floraFauna: 'Pohon Casuarina equisetifolia, Suksesi Fauna Purba, Burung Camar, Penyu Laut, Terumbu Karang',
    poinPenting: [
      'Erupsi 1883 terdengar hingga radius 4.800 km di Australia & Mauritius',
      'Laboratorium alam suksesi biologis dan vulkanologi primer terbaik di dunia',
      'Anak Krakatau aktif bertumbuh rata-rata 4-5 meter per tahun',
      'Kawasan cagar alam pelestarian geologi laut Indonesia'
    ],
    gambar: '/images/krakatau_volcano_1786982403736.png'
  },
  {
    id: 'alam-3',
    nama: 'Taman Nasional Bukit Barisan Selatan (TNBBS)',
    kategori: 'Taman Nasional & Konservasi',
    ringkasan: 'Situs Warisan Dunia UNESCO (Tropical Rainforest Heritage of Sumatra) benteng keanekaragaman hayati hutan tropis.',
    deskripsi: 'TNBBS membentang sepanjang 356.800 hektar melintasi Kabupaten Lampung Barat, Pesisir Barat, dan Tanggamus hingga wilayah Bengkulu. Sebagai Situs Warisan Dunia UNESCO, TNBBS melindungi bentang alam hutan hujan tropis pegunungan Bukit Barisan yang menjadi paru-paru iklim Pulau Sumatra dan penyedia cadangan air bersih.',
    lokasi: 'Lampung Barat, Pesisir Barat, & Tanggamus',
    luas: '356.800 Hektar',
    status: 'UNESCO World Heritage Site (TRHS)',
    floraFauna: 'Bunga Bangkai (Amorphophallus titanum), Bunga Rafflesia arnoldii, Pohon Damar, Harimau Sumatra, Tapir',
    poinPenting: [
      'Ditetapkan sebagai UNESCO Tropical Rainforest Heritage of Sumatra (TRHS)',
      'Habitat asli Bunga Raksasa Amorphophallus titanum dan Rafflesia arnoldii',
      'Daerah tangkapan air utama untuk ratusan sungai besar di Sumatra bagian selatan',
      'Hutan Damar Mata Kucing alamiah terbesar di dunia'
    ],
    gambar: '/images/gigi_hiu_beach_1786982624902.png'
  },
  {
    id: 'alam-4',
    nama: 'Danau Ranau & Gunung Pesagi',
    kategori: 'Danau & Air',
    ringkasan: 'Danau vulkano-tektonik terbesar kedua di Sumatra bersanding dengan puncak tertinggi Lampung (Gunung Pesagi 2.262 mdpl).',
    deskripsi: 'Danau Ranau adalah danau vulkano-tektonik purba seluas 125,9 km² yang terbentuk dari letusan kaldera vulkanik ribuan tahun lalu. Berada di kaki Gunung Seminung dan Gunung Pesagi (2.262 mdpl), danau ini menyajikan lanskap air jernih dengan latar belakang kebudayaan purba Sekala Brak. Udara pegunungan yang sejuk menjadikan kawasan ini sebagai permata ekowisata alam Lampung.',
    lokasi: 'Kabupaten Lampung Barat (Liwa)',
    luas: '125,9 km² (Kedalaman max 229m)',
    status: 'Kawasan Konservasi Danau & Pegunungan',
    floraFauna: 'Ikan Haring (Endemik Ranau), Ikan Mujair, Hutan Pinus, Elang Sumatra',
    poinPenting: [
      'Danau vulkanik alami terbesar kedua di Pulau Sumatra setelah Danau Toba',
      'Gunung Pesagi (2.262 mdpl) merupakan titik koordinat tertinggi di Provinsi Lampung',
      'Menjadi hulu bagi Aliran Sungai Komering dan Way Semaka',
      'Terdapat sumber air panas alami Pulau Marisa di tengah danau'
    ],
    gambar: '/images/sekala_brak_1786982171982.png'
  },
  {
    id: 'alam-5',
    nama: 'Kawasan Panas Bumi & Kawah Suoh',
    kategori: 'Fenomena Geothermal',
    ringkasan: 'Kawasan geothermal aktif pegunungan Lampung dengan fenomena kawah letusan geyser air panas dan danau 3 warna.',
    deskripsi: 'Kawasan Geothermal Suoh di Lampung Barat dan Ulubelu di Tanggamus adalah sabuk vulkanik aktif Bukit Barisan yang kaya akan sumber energi panas bumi. Suoh terkenal dengan Kawah Keramikan, Kawah Nirwana, dan semburan geyser air panas vulkanik yang membentuk 3 danau alami berwarna unik: Danau Asam, Danau Minyak, dan Danau Lebar.',
    lokasi: 'Lampung Barat (Suoh) & Tanggamus (Ulubelu)',
    luas: 'Kawasan Geothermal Bukit Barisan',
    status: 'Kawasan Geotermik & PLTP Green Energy',
    floraFauna: 'Vegetasi Alami Vulkanik, Paku-pakuan Purba, Burung Migran',
    poinPenting: [
      'Keunikan Kawah Keramikan berupa lantai batu silika putih keras dari pembekuan mineral kawah',
      'Fenomena geyser air panas yang menyembur secara berakala hingga tinggi 5 meter',
      'PLTP Ulubelu memanfaatkan panas bumi menjadi energi listrik bersih ramah lingkungan 220 MW',
      'Destinasi riset vulkanologi dan riset kebumian nasional'
    ],
    gambar: '/images/pugung_raharjo_1786981706314.png'
  },
  {
    id: 'alam-6',
    nama: 'Teluk Semangka & Ekosistem Perairan Pahawang-Kiluan',
    kategori: 'Ekosistem Laut & Pesisir',
    ringkasan: 'Surga konservasi perairan laut pesisir Lampung yang menjadi koridor migrasi Lumba-lumba dan terumbu karang.',
    deskripsi: 'Perairan Teluk Semangka dan Teluk Lampung menyimpan kekayaan hayati ekosistem maritim nusantara. Kawasan Teluk Kiluan dikenal sebagai jalur migrasi kawanan ribuan Lumba-lumba Paruh Panjang (Spinner Dolphin), sedangkan perairan Pulau Pahawang dan Kelumbayan menjadi kawasan penangkaran terumbu karang meja, Ikan Badut (Nemo), penyu sisik, dan padang lamun.',
    lokasi: 'Kabupaten Pesawaran & Tanggamus',
    luas: 'Perairan Pesisir Selatan Lampung',
    status: 'Kawasan Perlindungan Laut & Wisata Bahari',
    floraFauna: 'Lumba-lumba Spinner (Stenella longirostris), Penyu Sisik, Ikan Kerapu, Terumbu Karang Acropora',
    poinPenting: [
      'Habitat alami populasi Lumba-lumba Spinner terbesar di Sumatra',
      'Kawasan transplantasi terumbu karang laut dan rehabilitasi ekosistem bahari',
      'Gugusan tebing batu karang tajam Pantai Gigi Hiu bentukan abrasi Samudra Hindia',
      'Potensi ekonomi budidaya perikanan laut dan rumput laut'
    ],
    gambar: '/images/pahawang_island_1786982473262.png'
  }
];

export const FLORA_FAUNA_DATA = [
  {
    id: 'ff-1',
    nama: 'Gajah Sumatra (Elephas maximus sumatranus)',
    kategori: 'Fauna Langka & Endemik',
    taksonomi: 'Mamalia / Proboscidea / Elephantidae',
    statusKonservasi: 'Kritis (Critically Endangered - IUCN Red List)',
    habitat: 'Pusat Konservasi Gajah (PKG) Taman Nasional Way Kambas, Lampung Timur',
    ringkasan: 'Mamalia darat terbesar di Pulau Sumatra yang menjadi maskot kebanggaan konservasi Provinsi Lampung.',
    deskripsi: 'Gajah Sumatra adalah anak jenis gajah asia yang bertubuh lebih kecil dengan warna kulit abu-abu gelap. Taman Nasional Way Kambas (TNWK) di Lampung merupakan salah satu suaka pelindungan gajah terpenting di Asia Tenggara. Di PKG Way Kambas, gajah diajarkan keterampilan mitigasi konflik satwa-manusia, patroli kehutanan (ERU - Elephant Response Unit), serta penangkaran alami.',
    peranEkologi: 'Penyebar biji tanaman hutan tropis alami (Seed Disperser) yang menjaga regenerasi keanekaragaman pepohonan rimba.',
    ancaman: 'Deforestasi lahan, perburuan liar gading gajah, serta konflik fragmentasi ruang jelajah kawasan hutan.',
    poinPenting: [
      'Disuayakan di Pusat Konservasi Gajah Taman Nasional Way Kambas sejak tahun 1985',
      'Tim Patroli Gajah (Elephant Response Unit / ERU) aktif mencegah konflik pemukiman warga',
      'Populasi utama yang dilindungi secara ketat oleh BKSDA Lampung & TNWK'
    ],
    gambar: '/images/way_kambas_elephant_1786982380121.png'
  },
  {
    id: 'ff-2',
    nama: 'Badak Sumatra (Dicerorhinus sumatrensis)',
    kategori: 'Fauna Langka & Endemik',
    taksonomi: 'Mamalia / Perissodactyla / Rhinocerotidae',
    statusKonservasi: 'Sangat Terancam Punah (Critically Endangered - IUCN)',
    habitat: 'Suaka Rhino Sumatra (SRS) TN Way Kambas & TN Bukit Barisan Selatan',
    ringkasan: 'Spesies badak terkecil dan berambut di dunia yang memiliki dua cula (Dicerorhinus).',
    deskripsi: 'Badak Sumatra adalah spesies badak purba bermuka dua cula yang paling terancam punah di planet bumi. Taman Nasional Way Kambas menaungi Suaka Rhino Sumatra (SRS), sebuah fasilitas penangkaran semi-alami di mana kelahiran badak langka seperti Andatu, Delilah, dan Sedah Mirah berhasil diukir sebagai sejarah konservasi dunia.',
    peranEkologi: 'Pemakan pucuk dedaunan hutan primer (Browser) yang mengontrol pertumbuhan vegetasi semak rimba.',
    ancaman: 'Jumlah populasi sangat kecil di alam liar, perburuan liar cula, dan laju reproduksi alami yang rendah.',
    poinPenting: [
      'Satu-satunya genus Dicerorhinus purba berambut yang masih tersisa di dunia',
      'Fasilitas SRS Way Kambas menjadi rujukan sukses penangkaran badak dunia',
      'Dilindungi penuh di bawah hukum konservasi Indonesia dan konvensi CITES Appendiks I'
    ],
    gambar: '/images/badak_sumatra_1788242304179.jpg'
  },
  {
    id: 'ff-3',
    nama: 'Harimau Sumatra (Panthera tigris sumatrae)',
    kategori: 'Fauna Langka & Endemik',
    taksonomi: 'Karnivora / Felidae / Panthera',
    statusKonservasi: 'Kritis (Critically Endangered - IUCN)',
    habitat: 'Taman Nasional Bukit Barisan Selatan (TNBBS) & TN Way Kambas',
    ringkasan: 'Karnivora puncak (Apex Predator) terakhir di Indonesia pasca punahnya Harimau Jawa dan Bali.',
    deskripsi: 'Harimau Sumatra memiliki garis loreng paling rapat dan warna kulit jingga gelap dibanding subspecies harimau lainnya. Kawasan Hutan Lindung Bukit Barisan Selatan (TNBBS) yang diakui sebagai UNESCO Tropical Rainforest Heritage of Sumatra merupakan salah satu benteng pertahanan landscape utama predator puncak ini untuk menjaga keseimbangan ekosistem rantai makanan.',
    peranEkologi: 'Predator puncak penyeimbang populasi mamalia herbivora seperti babi hutan dan rusa.',
    ancaman: 'Perburuan liar kulit dan tulang harimau, serta berkurangnya lanskap hutan utuh.',
    poinPenting: [
      'Subspecies harimau terakhir di Indonesia yang masih bertahan hidup di alam bebas',
      'TNBBS & Way Kambas masuk dalam kawasan prioritas konservasi harimau global (Tiger Conservation Landscape)',
      'Dilengkapi fasilitas rehabilitasi Tambling Wildlife Nature Reserve (TWNC) di pesisir selatan Tanggamus'
    ],
    gambar: '/images/harimau_sumatra_1788242456364.jpg'
  },
  {
    id: 'ff-4',
    nama: 'Bunga Bangkai Raksasa (Amorphophallus titanum)',
    kategori: 'Flora & Tumbuhan Khas',
    taksonomi: 'Magnoliopsida / Alismatales / Araceae',
    statusKonservasi: 'Terancam Punah (Endangered - IUCN Red List)',
    habitat: 'Hutan Tropis Basah TN Bukit Barisan Selatan & Kebun Raya Liwa',
    ringkasan: 'Tumbuhan majemuk terbesar di dunia dengan aroma khas pemikat serangga penyerbuk.',
    deskripsi: 'Amorphophallus titanum atau Bunga Bangkai Raksasa adalah tumbuhan endemik Sumatra yang menghasilkan tongkol bunga (spadix) menjulang tinggi hingga 3 meter. Bunga ini memancarkan bau menyengat mirip bangkai saat mekar sempurna untuk menarik kumbang bangkai dan lalat penyerbuk.',
    peranEkologi: 'Memikat serangga penyerbuk spesifik dan menjadi penanda biologis kesuburan hutan tropis humida.',
    ancaman: 'Perusakan umbi tanaman oleh perambahan liar dan perubahan fungsi lahan hutan.',
    poinPenting: [
      'Memiliki struktur infloresensia terbesar yang tidak bercabang di dunia',
      'Tumbuh subur secara alami di koridor hutan pegunungan Bukit Barisan Lampung',
      'Dikonservasi secara ex-situ di Kebun Raya Liwa Lampung Barat'
    ],
    gambar: '/images/bunga_bangkai_titanum_1788242664961.png'
  },
  {
    id: 'ff-5',
    nama: 'Pohon Damar Mata Kucing (Shorea javanica)',
    kategori: 'Flora & Tumbuhan Khas',
    taksonomi: 'Magnoliophyta / Malvales / Dipterocarpaceae',
    statusKonservasi: 'Hutan Agroforestri Berkelanjutan (WBTb Indonesia)',
    habitat: 'Kawasan Repong Damar Pesisir Barat (Krui)',
    ringkasan: 'Pohon penghasil getah damar bening kualitas tinggi yang dibudidayakan melalui sistem agroforestri tradisional (Repong).',
    deskripsi: 'Pohon Damar Mata Kucing (Shorea javanica) adalah jenis pohon Dipterocarpaceae raksasa yang tingginya mencapai 40–50 meter. Di Pesisir Barat Lampung (Krui), masyarakat adat mengelola kearifan lokal "Repong Damar", sebuah sistem agroforestri purba yang diakui dunia karena sanggup menghasilkan getah damar transparan bening (Mata Kucing) untuk bahan baku cat, vernis, dan kosmetik tanpa merusak ekosistem hutan.',
    peranEkologi: 'Sistem Repong Damar berfungsi menyerupai hutan alam primer yang menjadi habitat burung, primata, dan penahan erosi lereng pesisir.',
    ancaman: 'Alih fungsi lahan menjadi perkebunan kelapa sawit dan penebangan kayu liar.',
    poinPenting: [
      'Getah Damar Mata Kucing Krui merupakan komoditas ekspor kualitas tertinggi di pasar internasional',
      'Ditetapkan sebagai Warisan Budaya Takbenda (WBTb) Indonesia atas sistem kelola kelestariannya',
      'Menjadi model dunia bagi keseimbangan ekonomi masyarakat dan pelestarian alam'
    ],
    gambar: '/images/pohon_damar_mata_kucing_1788242956201.png'
  },
  {
    id: 'ff-6',
    nama: 'Tapir Asia / Tenuk (Tapirus indicus)',
    kategori: 'Fauna Langka & Endemik',
    taksonomi: 'Mamalia / Perissodactyla / Tapiridae',
    statusKonservasi: 'Terancam Punah (Endangered - IUCN Red List)',
    habitat: 'Hutan Rawa Air Tawar TN Way Kambas & Hutan Pegunungan TNBBS',
    ringkasan: 'Satu-satunya spesies tapir yang hidup di benua Asia dengan corak pelana putih menonjol.',
    deskripsi: 'Tapir Asia (Tapirus indicus) atau warga lokal menyebutnya Tenuk/Cipan adalah mamalia herbivora unik dengan bentuk hidung fleksibel belalai pendek dan corak tubuh hitam-putih kontras. Tapir aktif di malam hari (nokturnal) dan menghuni rawa-rawa air tawar di Taman Nasional Way Kambas.',
    peranEkologi: 'Penyebar biji tumbuhan rawa dan pembuat jalur perintis jalan rimba hutan.',
    ancaman: 'Jerat perburuan liar dan hilangnya rawa air tawar alami.',
    poinPenting: [
      'Satu-satunya jenis keluarga Tapiridae di kawasan Asia Tenggara',
      'Menyukai habitat dekat sumber air tawar dan rawa-rawa TNWK',
      'Satwa yang dilindungi ketat oleh undang-undang keanekaragaman hayati RI'
    ],
    gambar: '/images/tapir_asia_1788243177110.jpg'
  },
  {
    id: 'ff-7',
    nama: 'Lumba-lumba Spinner (Stenella longirostris)',
    kategori: 'Fauna Langka & Endemik',
    taksonomi: 'Mamalia Laut / Cetacea / Delphinidae',
    statusKonservasi: 'Dilindungi (Appendix II CITES)',
    habitat: 'Perairan Samudra Teluk Kiluan & Teluk Semangka, Tanggamus',
    ringkasan: 'Lumba-lumba atraktif yang terkenal dengan aksi melompat dan berputar 360 derajat di udara.',
    deskripsi: 'Perairan Teluk Kiluan di Kabupaten Tanggamus merupakan habitat alami bagi ribuan koloni Lumba-lumba Paruh Panjang (Spinner Dolphin / Stenella longirostris). Perairan yang tenang dan hangat di mulut Selat Sunda ini menjadi arena berburu udang dan ikan kecil serta kawasan pengasuhan anak lumba-lumba.',
    peranEkologi: 'Indikator kebersihan perairan laut pesisir dan penyeimbang ekosistem maritim.',
    ancaman: 'Gangguan baling-baling kapal motor, sampah plastik laut, dan aktivitas penangkapan berlebih.',
    poinPenting: [
      'Populasi koloni lumba-lumba perairan bebas terbesar di pesisir Sumatra',
      'Atraksi lompatan berputar unik yang melahirkan destinasi ekowisata bahari Kiluan',
      'Dilindungi di kawasan perairan konservasi Teluk Semangka'
    ],
    gambar: '/images/lumba_lumba_spinner_1788243457759.jpg'
  },
  {
    id: 'ff-8',
    nama: 'Anggrek Liar & Tumbuhan Kantung Semar Liwa',
    kategori: 'Flora & Tumbuhan Khas',
    taksonomi: 'Orchidaceae & Nepenthaceae',
    statusKonservasi: 'Dilindungi (Kebun Raya Liwa - BRIN)',
    habitat: 'Dataran Tinggi Liwa, Gunung Pesagi & TN Bukit Barisan Selatan',
    ringkasan: 'Koleksi etnobotani anggrek spesifik pegunungan dan kantung semar penjerat serangga liar.',
    deskripsi: 'Dataran tinggi pegunungan Lampung Barat menyimpan kekayaan etnobotani jenis anggrek liar (Orchidaceae) dan kantung semar (Nepenthes spp.). Kebun Raya Liwa yang dibina oleh BRIN mengonservasi puluhan jenis anggrek spesifik seperti Anggrek Pensil dan Nepenthes gymnamphora yang tumbuh di lereng Gunung Pesagi.',
    peranEkologi: 'Tumbuhan epifit dan karnivora penyerap kelembapan udara pegunungan dan penyeimbang populasi serangga.',
    ancaman: 'Eksploitasi pengambilan tanaman liar di alam dan kebakaran hutan pegunungan.',
    poinPenting: [
      'Dikonservasi ex-situ di Kebun Raya Liwa seluas 86,6 hektar',
      'Pusat riset etnobotani tumbuhan obat tradisional suku Lampung',
      'Warisan kehati dataran tinggi Pegunungan Bukit Barisan'
    ],
    gambar: '/images/anggrek_liar_liwa_1788243643307.png'
  }
];

export const WARISAN_BUDAYA_DATA = [
  {
    id: 'war-1',
    nama: 'Situs Purbakala Pugung Raharjo',
    kategori: 'Situs Arkeologi & Megalitikum',
    periode: 'Abad ke-3 M s/d Abad ke-16 M',
    lokasi: 'Desa Pugung Raharjo, Sekampung Udik, Lampung Timur',
    ringkasan: 'Kompleks Cagar Budaya Purbakala seluas 30 hektar yang menyimpan akulturasi peradaban Megalitikum, Klasik Hindu-Buddha, hingga era Islam.',
    deskripsi: 'Situs Purbakala Pugung Raharjo ditemukan pada tahun 1957 oleh warga transmigran. Kompleks purbakala seluas 30 hektar ini dikelilingi oleh benteng tanah dan parit pelindung purba ganda sepanjang 1,2 km. Di dalamnya terdapat 7 Punden Berundak purba, Menhir batu tegak, Batu Mayat (Batu Altar), Patung Arca Avalokitesvara khas pengaruh Hindu-Buddha, serta temuan keramik asing Dinasti Han, Tang, Sung, dan Ming.',
    status: 'Cagar Budaya Nasional & Destinasi Arkeologi Utama',
    artefakUtama: 'Punden Berundak 7 Tingkat, Menhir Batu Tegak, Patung Avalokitesvara, Benteng Tanah Parit Purba, Keramik Dinasti Han',
    poinPenting: [
      'Memadukan 3 zaman peradaban dalam satu kompleks lokasi (Prasejarah, Klasik Hindu-Buddha, dan Islam)',
      'Dikelilingi oleh benteng pertahanan benteng tanah dan parit purba ganda',
      'Punden Berundak terbesar melambangkan pemujaan punden nenek moyang nusantara',
      'Pusat riset arkeologi dan antropologi sejarah Sumatra'
    ],
    gambar: '/images/pugung_raharjo_1786981706314.png'
  },
  {
    id: 'war-2',
    nama: 'Situs Megalitikum Batu Brak Sekala Brak',
    kategori: 'Situs Arkeologi & Megalitikum',
    periode: 'Abad ke-3 SM s/d Abad ke-5 Masehi',
    lokasi: 'Pekon Purwawiwitan, Kebun Tebu, Lampung Barat',
    ringkasan: 'Situs megalitikum batu pemujaan terbesar di Sumatra warisan peradaban purba Kerajaan Sekala Brak.',
    deskripsi: 'Situs Megalitikum Batu Brak (Batu Berak) pertama kali ditemukan oleh rekonstruksi Badan Arkeologi Palembang pada tahun 1951. Terdiri dari 40 batu altar (Dolmen), batu menhir tegak, batu uji kesaktian, dan batu pemukiman purba. Lokasi ini dipercayai sebagai tempat ritual pemujaan leluhur suku bangsa Lampung pada era peradaban asal-usul Sekala Brak.',
    status: 'Cagar Budaya Nasional Terlindungi',
    artefakUtama: '40 Dolmen (Batu Meja Altar), Menhir Batu Tegak, Batu Uji Kesaktian, Batu Pemukiman Purba',
    poinPenting: [
      'Kompleks situs susunan batu megalitikum terbesar dan terlengkap di Pulau Sumatra',
      'Menjadi bukti peradaban purba pemukiman awal masyarakat Lampung di dataran tinggi Sekala Brak',
      'Latar belakang keindahan pemandangan pegunungan dan perkebunan kopi Liwa',
      'Diresmikan sebagai kawasan suaka peninggalan sejarah dan purbakala'
    ],
    gambar: '/images/sekala_brak_1786982171982.png'
  },
  {
    id: 'war-3',
    nama: 'Makam Keramat Radin Inten II & Benteng Cempaka',
    kategori: 'Monumen & Benteng Sejarah',
    periode: 'Abad ke-19 (Tahun 1834 - 1856 M)',
    lokasi: 'Desa Kuripan, Penengahan, Lampung Selatan',
    ringkasan: 'Kompleks Benteng Pertahanan Gerilya dan Makam Pahlawan Nasional Radin Inten II di kaki Gunung Rajabasa.',
    deskripsi: 'Kompleks Cagar Budaya Makam Radin Inten II berada di lokasi bekas benteng pertahanan perang gerilya Benteng Cempaka. Radin Inten II memimpin perlawanan sengit rakyat Lampung melawan ekspansi militer kolonial Belanda dari tahun 1850 hingga gugur pada 1856. Di kompleks ini terdapat sisa sengketa parit pertahanan, sumur keramat, meriam perunggu, dan makam pahlawan nasional.',
    status: 'Cagar Budaya & Monumen Pahlawan Nasional',
    artefakUtama: 'Sisa Parit Pertahanan Benteng Cempaka, Meriam Perunggu Belanda, Makam Agung Radin Inten II, Sumur Keramat',
    poinPenting: [
      'Radin Inten II diangkat sebagai Pahlawan Nasional Indonesia berdasarkan SK Presiden RI No. 082/TK/1986',
      'Benteng Cempaka dibangun secara taktis menggunakan parit beracun dan bambu berdurik',
      'Simbol perjuangan kedaulatan masyarakat Lampung melawan penjajahan kolonial',
      'Lokasi ziarah kebudayaan dan kebangsaan di Lampung Selatan'
    ],
    gambar: '/images/radin_inten_portrait_1786982189901.png'
  },
  {
    id: 'war-4',
    nama: 'Situs Prasasti Palas Pasemah (Sriwijaya)',
    kategori: 'Prasasti & Naskah Kuno',
    periode: 'Abad ke-7 Masehi (Sekitar 683 M)',
    lokasi: 'Desa Palas Pasemah, Palas, Lampung Selatan',
    ringkasan: 'Prasasti batu bertuliskan Melayu Kuno huruf Pallawa proklamasi kekuasaan Kedatuan Sriwijaya di Lampung.',
    deskripsi: 'Prasasti Palas Pasemah ditemukan di tepi Way Pisang pada tahun 1956. Prasasti batu melintang ini terpahat 13 baris kalimat berbahasa Melayu Kuno beraksara Pallawa. Berisi kutukan (persumpahan) raja Sriwijaya Dapunta Hyang Sri Jayanasa terhadap wilayah Lampung yang tunduk dan setia pada kekuasaan Kedatuan Sriwijaya.',
    status: 'Prasasti Cagar Budaya Bersejarah Nasional',
    artefakUtama: 'Prasasti Batu Bertulis 13 Baris Aksara Pallawa Melayu Kuno',
    poinPenting: [
      'Bukti tertulis otentik tertua tentang masuknya pengaruh Kedatuan Sriwijaya di Lampung pada abad ke-7',
      'Menggunakan formula prasasti persumpahan Kutukan Karang Brahi / Kota Kapur',
      'Dilindungi di dalam bangunan Rumah Pelindung Cagar Budaya Palas Pasemah',
      'Objek penting ilmu epigrafi dan kebahasaan kuno nusantara'
    ],
    gambar: '/images/krakatau_volcano_1786982403736.png'
  },
  {
    id: 'war-5',
    nama: 'Museum Negeri Lampung "Ruwa Jurai"',
    kategori: 'Museum & Etnografi',
    periode: 'Diresmikan 24 September 1988',
    lokasi: 'Jl. ZA. Pagar Alam, Rajabasa, Kota Bandar Lampung',
    ringkasan: 'Museum penyimpanan lebih dari 4.700 koleksi artefak sejarah, etnografi, geologi, dan naskah kuno Lampung.',
    deskripsi: 'Museum Negeri Lampung "Ruwa Jurai" adalah pusat dokumentasi dan konservasi warisan sejarah kebudayaan Lampung. Gedung museum menyimpan koleksi etnografika, biologika, arkeologika, numismatika, dan keramik. Artefak unggulan meliputi Bejana Perunggu Purba, Naskah Daun Lontar/Kulit Kayu beraksara Lampung (Had Lampung), busana pengantin adat Siger Pepadun & Saibatin, dan perahu tradisional Lancang.',
    status: 'Museum Negeri Kelas A Provinsi Lampung',
    artefakUtama: 'Bejana Perunggu Purba, Naskah Lontar Aksara Lampung, Kain Tapis Kuno, Siger Emas Murni, Meriam Belanda',
    poinPenting: [
      'Menyimpan lebih dari 4.700 artefak bersejarah dari era prasejarah hingga modern',
      'Pusat edukasi formal sejarah kebudayaan dan literasi aksara Lampung',
      'Memiliki koleksi perahu tradisional peradaban pesisir Lampung',
      'Dilengkapi diorama adat Begawi dan prosesi pernikahan tradisional'
    ],
    gambar: '/images/tapis_lampung_1786982705291.png'
  },
  {
    id: 'war-6',
    nama: 'Rumah Kayu Cagar Budaya Nuwo Balak Olok Gading',
    kategori: 'Arsitektur Vernakular Kuno',
    periode: 'Abad ke-18 Masehi (Tahun 1750-an)',
    lokasi: 'Kelurahan Olok Gading, Telukbetung Barat, Bandar Lampung',
    ringkasan: 'Rumah panggung kayu purba berusia lebih dari 250 tahun yang dibangun tanpa paku besi dan tahan gempa.',
    deskripsi: 'Nuwo Balak Olok Gading adalah arsitektur cagar budaya rumah panggung kayu tradisional khas bangsawan adat Lampung. Berusia lebih dari dua abad, bangunan ini terbuat dari kayu Tembesu dan Bayur murni yang dirakit tanpa menggunakan paku besi (menggunakan sistem pasak kayu dan ikatan pen). Bangunan ini berdiri kokoh melewati sapuan gelombang dan guncangan gempa bumi dahsyat letusan Krakatau tahun 1883.',
    status: 'Cagar Budaya Arsitektur Vernakular',
    artefakUtama: 'Struktur Panggung Kayu Tembesu, Pasak Kayu Purba, Ijan Gelat (Tangga Utama), Ukiran Siger Kayu',
    poinPenting: [
      'Konstruksi sistem pasak kayu fleksibel yang terbukti tangguh terhadap guncangan gempa bumi',
      'Warisan arsitektur pemukiman awal kota pelabuhan kuno Telukbetung',
      'Memiliki ruang musyawarah adat (Sesat) dan ukiran ornamen geometris asli',
      'Menjadi cagar budaya konservasi pemukiman bersejarah'
    ],
    gambar: '/images/nuwo_sesat_1786982237672.png'
  }
];

export const WISATA_DATA = [
  {
    id: 'wis-1',
    nama: 'Pulau Pahawang',
    kategori: 'Wisata Bahari & Snorkeling',
    lokasi: 'Kecamatan Marga Puhut, Kabupaten Pesawaran',
    jamOperasional: '24 Jam (Jadwal Penyeberangan Kapal 06.00 - 17.00 WIB)',
    hargaTiket: 'Rp 15.000 (Masuk Pulau) / Rp 150.000 (Paket Snorkeling)',
    deskripsi: 'Pulau Pahawang terdiri dari Pahawang Besar dan Pahawang Kecil yang terkenal sebagai surga selam bawah laut (snorkeling & diving). Menawarkan keindahan taman terumbu karang alami, penangkaran Ikan Badut (Amphiprioninae / Nemo), pasir timbul Pahawang Kecil, dan perairan tenang jernih.',
    fasilitas: 'Dermaga Kapal Ketinting, persewaan alat snorkeling, penginapan homestay apung (water cottage), warung makanan laut, dan spot foto bawah laut.',
    poinPenting: [
      'Spot konservasi terumbu karang dan tempat biak Ikan Badut (Nemo)',
      'Pasir Timbul Pahawang Kecil yang hanya muncul saat air laut surut',
      'Penginapan villa kayu apung bergaya khas Maladewa'
    ],
    gambar: '/images/pahawang_island.png'
  },
  {
    id: 'wis-2',
    nama: 'Pantai Gigi Hiu (Pegadungan)',
    kategori: 'Wisata Alam & Geowisata',
    lokasi: 'Desa Pegadungan, Kecamatan Kelumbayan, Kabupaten Tanggamus',
    jamOperasional: '06.00 - 18.00 WIB',
    hargaTiket: 'Rp 20.000 / Orang',
    deskripsi: 'Pantai Gigi Hiu (dikenal juga sebagai Pantai Batu Layar) menyuguhkan bentang alam geowisata yang langka berupa deretan tebing karang lancip dan tajam menjulang hingga 15–30 meter yang diterjang ombak samudra lepas, menciptakan pemandangan fotogenik ikonik kelas dunia.',
    fasilitas: 'Area parkir kendaraan offroad, gazebo tempat istirahat, warung lokal warga, toilet umum, dan pemandu lokal.',
    poinPenting: [
      'Formasi tebing karang abrasi alami Samudra Hindia paling spektakuler di Sumatra',
      'Lokasi favorit fotografer lanskap internasional dan pemburu sunrise/sunset',
      'Dikelilingi tebing hijau hutan pesisir yang masih sangat asri'
    ],
    gambar: '/images/gigi_hiu_beach.jpg'
  },
  {
    id: 'wis-3',
    nama: 'Teluk Kiluan',
    kategori: 'Wisata Bahari & Ekowisata Fauna',
    lokasi: 'Desa Kiluan Negeri, Kelumbayan Barat, Kabupaten Tanggamus',
    jamOperasional: '06.00 - 17.00 WIB (Atraksi Lumba-lumba Pagi 06.00 - 09.00 WIB)',
    hargaTiket: 'Rp 10.000 (Tiket Masuk) / Rp 250.000 - Rp 350.000 (Sewa Kapal Jukung Lumba-Lumba)',
    deskripsi: 'Teluk Kiluan adalah suaka ekowisata perairan terbuka tempat singgah kawanan ratusan Lumba-Lumba Paruh Panjang (Stenella longirostris) dan Lumba-Lumba Hidung Botol. Wisatawan diajak berlayar ke tengah samudra menggunakan perahu jukung tradisional untuk menyaksikan lumba-lumba melompat bebas.',
    fasilitas: 'Perahu jukung cadik khas Kiluan, homestay ramah lingkungan, persewaan pelampung, spot kolam renang alami Laguna Gayau.',
    poinPenting: [
      'Migrasi habitat lumba-lumba liar terbesar di Selat Sunda dan Sumatra',
      'Kolam renang air laut alami (Laguna Gayau) di balik tebing karang',
      'Wisata bahari edukasi konservasi fauna laut'
    ],
    gambar: '/images/teluk_kiluan.png'
  },
  {
    id: 'wis-4',
    nama: 'Pantai Tanjung Setia Krui',
    kategori: 'Wisata Bahari & Surfing Dunia',
    lokasi: 'Pekon Tanjung Setia, Kecamatan Pesisir Selatan, Kabupaten Pesisir Barat',
    jamOperasional: '24 Jam',
    hargaTiket: 'Rp 10.000 / Orang',
    deskripsi: 'Pantai Tanjung Setia Krui berada tepat pada jalur ombak Samudra Hindia yang menghasilkan gulungan ombak konsisten tinggi (Left-hander wave) mencapai 4 hingga 7 meter. Menjadi tuan rumah kejuaraan berselancar dunia World Surf League (WSL) Krui Pro setiap tahunnya.',
    fasilitas: 'Surf camp & resort internasional, persewaan papan selancar, sekolah kursus selancar, kafe pesisir, dan toko perlengkapan ridding.',
    poinPenting: [
      'Salah satu spot ombak selancar (surfing) terbaik di dunia bersertifikasi WSL',
      'Pantai pasir putih halus dikelilingi rindang pepohonan kelapa',
      'Destinasi favorit wisatawan mancanegara dari Australia, Eropa, dan Amerika'
    ],
    gambar: '/images/tanjung_setia_beach.jpg'
  },
  {
    id: 'wis-5',
    nama: 'Danau Ranau & Gunung Seminung',
    kategori: 'Wisata Alam & Gunung',
    lokasi: 'Kecamatan Lumbok Seminung, Kabupaten Lampung Barat',
    jamOperasional: '24 Jam',
    hargaTiket: 'Rp 10.000 / Orang',
    deskripsi: 'Danau Ranau adalah danau vulkano-tektonik terbesar kedua di Sumatra (luas 125.9 km²) yang terletak di perbatasan Lampung Barat dan Ogan Komering Ulu Selatan. Danau berair jernih kebiruan ini diapit oleh keanggungan Gunung Seminung (1.881 mdpl) dan pemandian air panas alami.',
    fasilitas: 'Kapal motor keliling danau, pemandian air panas sulfur alami Lombok, villa dan dermaga wisata, persewaan perahu dayung, dan kedai kopi Liwa.',
    poinPenting: [
      'Danau vulkanik purba berudara sejuk khas dataran tinggi Bukit Barisan',
      'Pemandian air panas alami mengandung belerang di kaki Gunung Seminung',
      'Sentra budidaya ikan mujair ranau dan kopi robusta Liwa'
    ],
    gambar: '/images/danau_ranau.png'
  },
  {
    id: 'wis-6',
    nama: 'Air Terjun Way Lalaan',
    kategori: 'Wisata Alam & Geowisata',
    lokasi: 'Kecamatan Kota Agung Timur, Kabupaten Tanggamus',
    jamOperasional: '08.00 - 17.00 WIB',
    hargaTiket: 'Rp 15.000 / Orang',
    deskripsi: 'Air Terjun Way Lalaan adalah objek wisata air terjun bertingkat legendaris di kaki Gunung Tanggamus yang sudah ditata sejak masa pemerintahan kolonial Belanda tahun 1937. Gemericik air jernih jatuh dari ketinggian 11 meter menembus kolam tebing batu hitam yang asri.',
    fasilitas: 'Tangga batu bertingkat antik, pendopo keluarga, kantin kuliner gulai taboh, mushola, taman bermain anak, dan toilet bersih.',
    poinPenting: [
      'Objek wisata alam tertua Lampung yang tercatat sejak era 1937',
      'Aliran air berasal dari mata air pegunungan alami Gunung Tanggamus',
      'Akses sangat strategis di pinggir jalan lintas barat Sumatra'
    ],
    gambar: '/images/way_lalaan_waterfall.jpg'
  },
  {
    id: 'wis-7',
    nama: 'Ekowisata Pusat Konservasi Gajah Way Kambas',
    kategori: 'Ekowisata & Eko-Edukasi',
    lokasi: 'Labuhan Ratu, Kabupaten Lampung Timur',
    jamOperasional: '08.00 - 16.00 WIB',
    hargaTiket: 'Rp 20.000 (Domestik) / Rp 150.000 (Mancanegara)',
    deskripsi: 'Pusat Konservasi Gajah (PKG) Taman Nasional Way Kambas menyuguhkan ekowisata eko-edukasi di mana pengunjung dapat berinteraksi langsung dengan mamalia terbesar Sumatra. Wisatawan dapat memandikan gajah di sungai, memberi makan, serta mempelajari perilaku sosial gajah.',
    fasilitas: 'Pusat informasi edukasi fauna, pemandu ranger hutan (polhut), area trekking hutan, menara pandang satwa, dan museum konservasi.',
    poinPenting: [
      'Pusat suaka pelatihan gajah Sumatra terbesar di Asia Tenggara',
      'Pengalaman memandikan gajah ramah anak dan keluarga',
      'Taman Warisan ASEAN (ASEAN Heritage Park)'
    ],
    gambar: '/images/way_kambas_elephant.jpg'
  },
  {
    id: 'wis-8',
    nama: 'Puncak Mas & Teropong Kota Bandar Lampung',
    kategori: 'Wisata Perkotaan & Rekreasi',
    lokasi: 'Kelurahan Sukadanaham, Kecamatan Tanjungkarang Barat, Kota Bandar Lampung',
    jamOperasional: '08.00 - 22.00 WIB',
    hargaTiket: 'Rp 20.000 / Orang',
    deskripsi: 'Puncak Mas Sukadanaham menawarkan destinasi rekreasi keluarga di atas perbukitan Kota Bandar Lampung. Menyajikan pemandangan lanskap (citylight) Kota Bandar Lampung dan garis pantai Teluk Lampung dari ketinggian, dilengkapi wahana rumah pohon, sepeda gantung, dan kafe outdoor.',
    fasilitas: 'Rumah pohon bersusun, sepeda terbang (zip bike), studio foto 3D, wahana balon udara, mushola, dan kedai kuliner modern.',
    poinPenting: [
      'Spot pemandangan panorama lanskap Teluk Lampung & Citylight malam hari',
      'Berudara sejuk perbukitan Sukadanaham yang rindang',
      'Destinasi favorit wisatawan keluarga dan anak muda perkemahan'
    ],
    gambar: '/images/puncak_mas.png'
  }
];

export const EKONOMI_STATISTICS = [
  { sektor: 'Pertanian, Kehutanan & Perikanan', kontribusi: 28.4, nilai: 'Rp 112,4 Triliun', rincian: 'Kopi Robusta (No.2 Nasional), Lada Hitam (Black Gold), Singkong Tapioka, Kelapa Sawit, & Padi' },
  { sektor: 'Industri Pengolahan Agribisnis', kontribusi: 19.8, nilai: 'Rp 78,3 Triliun', rincian: 'Pabrik Gula Tebu, Olahan Nanas Kaleng (Great Giant Pineapple), Pengolahan CPO, & Semen Kurapan' },
  { sektor: 'Perdagangan Besar & Logistik', kontribusi: 14.2, nilai: 'Rp 56,1 Triliun', rincian: 'Pelabuhan Samudra Panjang, Pelabuhan Bakauheni, JTTS Freight Hub, & Pasar Perkotaan' },
  { sektor: 'Perikanan & Tangkap Laut', kontribusi: 11.5, nilai: 'Rp 45,5 Triliun', rincian: 'Budidaya Udang Vaname (Dipasena/Brantas), Ikan Marlin (Tuhuk), & Kerapu Pesisir Barat' },
  { sektor: 'Pariwisata, Kuliner & Jasa Kreatif', kontribusi: 10.1, nilai: 'Rp 39,9 Triliun', rincian: 'Wisata Bahari Pahawang/Kiluan/Krui, Perhotelan, Restoran Seruit, & UMKM Kriya Tapis' },
  { sektor: 'Konstruksi & Real Estate', kontribusi: 9.2, nilai: 'Rp 36,4 Triliun', rincian: 'Pembangunan Infrastruktur JTTS, Perumahan Bandar Lampung/Metro, & Kawasan Industri' },
  { sektor: 'Pertambangan & Energi Panas Bumi', kontribusi: 6.8, nilai: 'Rp 26,9 Triliun', rincian: 'PLTP Ulubelu Geothermal 220 MW, Batu Bara Logistik, & Pasir Kuarsa' }
];

export const LAMPUNG_DALAM_DATA = {
  ringkasan: {
    penduduk: '9.314.000 Jiwa (BPS 2024)',
    kabupaten: 13,
    kota: 2,
    kecamatan: 229,
    desaKelurahan: 2640,
    luasWilayah: '35.376,50 km²',
    pertumbuhanEkonomi: '4,82% (YoY 2024)',
    pdrbHargaBerlaku: 'Rp 435,8 Triliun (2024)'
  },
  tabelStatistik: [
    { tahun: 2024, indikator: 'Jumlah Penduduk Total', nilai: '9.314.000', satuan: 'Jiwa', sumber: 'BPS Provinsi Lampung' },
    { tahun: 2024, indikator: 'Pertumbuhan Ekonomi (PDRB)', nilai: '4.82', satuan: '% YoY', sumber: 'BPS Provinsi Lampung' },
    { tahun: 2024, indikator: 'PDRB Atas Dasar Harga Berlaku', nilai: '435.80', satuan: 'Triliun Rp', sumber: 'BPS Provinsi Lampung' },
    { tahun: 2024, indikator: 'Produksi Kopi Robusta', nilai: '118.000', satuan: 'Ton', sumber: 'Dinas Perkebunan Lampung' },
    { tahun: 2024, indikator: 'Produksi Padi / Beras', nilai: '2.740.000', satuan: 'Ton', sumber: 'Dinas Ketahanan Pangan' },
    { tahun: 2024, indikator: 'Produksi Singkong (Ubi Kayu)', nilai: '7.850.000', satuan: 'Ton', sumber: 'Dinas Pertanian Lampung' },
    { tahun: 2024, indikator: 'Volume Ekspor Nanas Kaleng', nilai: '185.000', satuan: 'Ton', sumber: 'Bea Cukai Panjang' },
    { tahun: 2024, indikator: 'Tingkat Pengangguran Terbuka', nilai: '4.12', satuan: '%', sumber: 'BPS Provinsi Lampung' },
    { tahun: 2023, indikator: 'Indeks Pembangunan Manusia (IPM)', nilai: '72.45', satuan: 'Poin', sumber: 'BPS Provinsi Lampung' },
    { tahun: 2023, indikator: 'Nilai Ekspor Komoditas Utama', nilai: '4.620.000.000', satuan: 'USD', sumber: 'Dinas Perdagangan Lampung' }
  ]
};

export const PENDIDIKAN_SAINS_DATA = [
  {
    id: 'pen-1',
    nama: 'Universitas Lampung (UNILA)',
    kategori: 'Perguruan Tinggi & Riset',
    tahunBerdiri: '1965 (23 September)',
    lokasi: 'Jl. Prof. Dr. Sumantri Brojonegoro No.1, Bandar Lampung',
    ringkasan: 'Perguruan Tinggi Negeri tertua dan terbesar di Provinsi Lampung berpredikat Akreditasi Unggul BAN-PT.',
    deskripsi: 'Universitas Lampung (Unila) didirikan berdasarkan Keputusan Presiden RI No. 73 Tahun 1965. Unila menaungi 8 Fakultas (Kedokteran, Teknik, Pertanian, MIPA, Hukum, Ekonomi & Bisnis, FISIP, dan FKIP) serta Lembaga Penelitian dan Pengabdian kepada Masyarakat (LPPM). Unila menjadi pionir dalam penelitian etnobotani tanaman kopi robusta, pengolahan kelapa sawit, digitalisasi sastra Lampung, dan kajian riset hukum adat Nusantara.',
    status: 'PTN Berakreditasi Unggul & Pusat Penelitian Budaya',
    fakultasRiset: '8 Fakultas Utama, Laboratorium Terpadu MIPA, Pusat Studi Budaya & Bahasa Lampung',
    poinPenting: [
      'PTN tertua di Provinsi Lampung yang melahirkan ribuan cendekiawan dan pemimpin daerah',
      'Pelopor kajian ilmiah etnografi dan digitalisasi naskah kuno Aksara Lampung',
      'Pusat riset komoditas unggulan pertanian kopi, singkong, dan kelapa sawit Sumatra',
      'Memiliki Rumah Sakit Perguruan Tinggi Negeri (RSPTN) riset kedokteran tropis'
    ],
    gambar: '/images/rektorat_unila_1788241405322.png'
  },
  {
    id: 'pen-2',
    nama: 'Institut Teknologi Sumatera (ITERA)',
    kategori: 'Perguruan Tinggi & Riset',
    tahunBerdiri: '2014 (6 Oktober)',
    lokasi: 'Terusan Ryacudu, Way Huwi, Lampung Selatan',
    ringkasan: 'Institut Teknologi Negeri unggulan Sumatra pelopor riset kebumian, sains atmosfer, dan astronomi.',
    deskripsi: 'Institut Teknologi Sumatera (ITERA) didirikan melalui Peraturan Presiden RI No. 124 Tahun 2014 untuk memenuhi kebutuhan tenaga ahli sains dan teknologi di Pulau Sumatra. ITERA menaungi 3 Jurusan Utama (Sains, Teknologi Infrastruktur & Kewilayahan, Teknologi Industri). ITERA memelopori riset terbarukan seperti Energi Panas Bumi (Geothermal), Kebumian Vulkanologi Krakatau, serta astrofisika melalui Observatorium Astronomi ITERA (OAIL).',
    status: 'PTN Teknologi Unggulan & Observatorium Nasional',
    fakultasRiset: 'Jurusan Sains, Teknologi Infrastruktur, OAIL, Pusat Riset Energi Terbarukan',
    poinPenting: [
      'Pusat riset sains dan teknologi terapan terdepan untuk percepatan pembangunan Pulau Sumatra',
      'Mengelola Observatorium Astronomi ITERA Lampung (OAIL) dengan fasilitas kubah teropong canggih',
      'Mengembangkan pusat keanekaragaman hayati Kebun Raya ITERA seluas 75 hektar',
      'Fokus pada riset mitigasi bencana geologi dan sains antariksa'
    ],
    gambar: '/images/itera_campus_1788241525186.png'
  },
  {
    id: 'pen-3',
    nama: 'UIN Raden Inten Lampung',
    kategori: 'Perguruan Tinggi & Riset',
    tahunBerdiri: '1968 (Status UIN 2017)',
    lokasi: 'Jl. Letkol H. Endro Suratmin, Sukarame, Bandar Lampung',
    ringkasan: 'Perguruan Tinggi Keagamaan Islam Negeri terkemuka dan pelopor Green Campus UI GreenMetric.',
    deskripsi: 'UIN Raden Inten Lampung merupakan universitas Islam negeri terbesar di Lampung yang diakui secara internasional atas komitmen kelestarian lingkungan (Peringkat 1 PTKIN Berkelanjutan UI GreenMetric). Kampus ini mengintegrasikan ilmu sains, etika hukum Islam, dan kearifan lokal Lampung, khususnya riset penyesuaian Hukum Adat Kuntara Raja Niti dengan nilai-nilai kemanusiaan.',
    status: 'Green Campus Internasional & PTKIN Unggulan',
    fakultasRiset: 'Fakultas Tarbiyah, Syariah, Ushuluddin, Dakwah, Ekonomi Islam, Sains & Teknologi',
    poinPenting: [
      'Peringkat teratas PTKIN paling ramah lingkungan di Indonesia versi UI GreenMetric',
      'Pusat pengkajian hukum adat Lampung Kuntara Raja Niti dan filosofi Piil Pesenggiri',
      'Mengembangkan riset etnosains kebudayaan Islam-Lampung',
      'Memiliki museum naskah keagamaan Melayu-Lampung kuno'
    ],
    gambar: '/images/uin_raden_intan_1788241684215.png'
  },
  {
    id: 'pen-4',
    nama: 'Observatorium Astronomi ITERA Lampung (OAIL)',
    kategori: 'Observatorium & Astronomi',
    tahunBerdiri: '2017 (Pusat Sains Antariksa)',
    lokasi: 'Gedung OAT ITERA & Stasiun Observasi Gunung Betung, Lampung',
    ringkasan: 'Pusat pengamatan astronomi dan sains antariksa modern pertama di Pulau Sumatra.',
    deskripsi: 'Observatorium Astronomi ITERA Lampung (OAIL) adalah pusat riset astronomi terpadu yang memadukan stasiun pengamatan antariksa kampus dan stasiun pengamat bukit. Dilengkapi Teleskop Refraktor dan Teleskop Otomatis canggih untuk pengamatan benda langit, penentuan awal bulan Hijriah (Hilal), serta riset suksesi radiasi atmosfer pasca-erupsi Krakatau.',
    status: 'Stasiun Observasi Astronomi Utama Sumatra',
    fakultasRiset: 'Kubah Teleskop Utama, Sistem Digital Pengamat Hilal, Laboratorium Astrofisika',
    poinPenting: [
      'Pusat rujukan pengamatan astronomi dan ruwiyatul hilal resmi pemerintah di Sumatra',
      'Menjadi sarana edukasi sains antariksa bagi mahasiswa dan masyarakat umum',
      'Melakukan riset polusi cahaya dan pemetaan benda langit khatulistiwa',
      'Mitra kerja sama pengamatan ruang angkasa internasional'
    ],
    gambar: '/images/oail_itera_observatory_1788241765775.png'
  },
  {
    id: 'pen-5',
    nama: 'Kebun Raya Liwa (KRL - Konservasi Flora)',
    kategori: 'Kebun Raya & Etnobotani',
    tahunBerdiri: '2017 (Kerjasama BRIN & Pemkab Lampung Barat)',
    lokasi: 'Pekon Way Empulau Ulu, Balik Bukit, Lampung Barat',
    ringkasan: 'Pusat konservasi tumbuhan etnobotani pegunungan Bukit Barisan Selatan seluas 86,6 hektar.',
    deskripsi: 'Kebun Raya Liwa (KRL) didirikan sebagai kawasan konservasi ex-situ flora pegunungan Sumatra seluas 86,6 hektar di ketinggian 800-1.000 mdpl. Berada di bawah pembinaan Badan Riset dan Inovasi Nasional (BRIN), KRL memfokuskan riset pada keanekaragaman tanaman obat tradisional suku Lampung, koleksi anggrek liar pegunungan, serta flora langka Bukit Barisan Selatan.',
    status: 'Kebun Raya Tematik Konservasi Pegunungan BRIN',
    fakultasRiset: 'Taman Araceae, Taman Anggrek Liar, Taman Obat Etnobotani Lampung',
    poinPenting: [
      'Pusat penyelamatan dan eksplorasi tumbuhan obat tradisional khasiat adat Lampung',
      'Kawasan riset ilmiah kehati (keanekaragaman hayati) pegunungan Bukit Barisan',
      'Destinasi wisata edukasi lingkungan berbasis konsolidasi alam dan sains',
      'Koleksi ribuan spesimen flora langka termasuk spesies Kantung Semar dan Ferns'
    ],
    gambar: '/images/kebun_raya_liwa_1788241951694.png'
  },
  {
    id: 'pen-6',
    nama: 'Balai Bahasa Provinsi Lampung (Kemendikbudristek)',
    kategori: 'Bahasa & Digitalisasi Manuskrip',
    tahunBerdiri: '1999 (UPT Kebudayaan & Keperagaan)',
    lokasi: 'Jl. Basuki Rahmat No. 71, Telukbetung, Bandar Lampung',
    ringkasan: 'Lembaga pemerintah pembinaan, pengembangan, dan preservasi digital Bahasa & Sastra Lampung.',
    deskripsi: 'Balai Bahasa Provinsi Lampung bertugas mengendalikan pelestarian bahasa dan sastra daerah Lampung (Dialek Api & Dialek Nyow). Lembaga ini aktif menerbitkan Kamus Bahasa Lampung, digitalisasi font Aksara Lampung (Had Lampung), standardisasi kurikulum Muatan Lokal di sekolah, serta penelitian puisi lisan tradisional Pisaan, Bandung, dan Wawancan.',
    status: 'UPT Badan Pengembangan Bahasa Kemendikbudristek',
    fakultasRiset: 'Tim Pengembang Aksara Digital, Laboratorium Kebahasaan, Perpustakaan Manuskrip',
    poinPenting: [
      'Pelopor digitalisasi font Aksara Lampung (Had Lampung) standar Unicode',
      'Penerbit Kamus Lengkap Bahasa Lampung Dialek Api & Nyow',
      'Penyelenggara Festival Tunas Bahasa Ibu (FTBI) pelestarian bahasa daerah anak sekolah',
      'Peneliti sastra tutur lisan kuno dan manuskrip kulit kayu Lampung'
    ],
    gambar: '/images/balai_bahasa_lampung_1788242152957.png'
  }
];

export const LAMPUNG_MASA_DEPAN_DATA = [
  {
    id: 'fut-1',
    judul: 'Bakauheni Harbour City (BHC) & Menara Siger Icon Park',
    bidang: 'Pariwisata Maritim & Infrastruktur Strategis',
    targetTahun: '2024 - 2030',
    lokasi: 'Bakauheni, Kabupaten Lampung Selatan',
    ringkasan: 'Kawasan terpadu pariwisata maritim internasional seluas 214 hektar di pintu gerbang utama peradaban Pulau Sumatra.',
    deskripsi: 'Bakauheni Harbour City (BHC) dirancang sebagai megaproyek pariwisata terpadu maritim yang mengintegrasikan Menara Siger Icon Park, Krakatau Park theme park, amphiteater kebudayaan Nusantara, museum maritim, resort tepi pantai, marina yacht, dan pusat konvensi modern. BHC menjadi magnet pertumbuhan ekonomi pariwisata baru yang menyambut jutaan wisatawan penyeberangan Selat Sunda.',
    indikatorDampak: 'Proyeksi 3,5 juta wisatawan/tahun, penyerapan 15.000 tenaga kerja lokal, dan hub ekonomi kreatif Sumatra.',
    poinStrategis: [
      'Menara Siger sebagai landmark ikonik budaya & titik nol Jalan Lintas Sumatra',
      'Taman hiburan tematik Krakatau Park dengan wahana edukasi sains vulkanologi',
      'Sentra promosi UMKM kriya Tapis dan kuliner khas Lampung'
    ],
    gambar: '/images/radin_inten_portrait_1786982189901.png'
  },
  {
    id: 'fut-2',
    judul: 'Kawasan Industri Terpadu Way Pisang & Pelabuhan Panjang Hub',
    bidang: 'Industri Manufaktur & Logistik Ekspor',
    targetTahun: '2025 - 2032',
    lokasi: 'Lampung Selatan & Kota Bandar Lampung',
    ringkasan: 'Kawasan industri manufaktur berbasis hilirisasi komoditas unggulan daerah dan modernisasi Pelabuhan Samudra Panjang.',
    deskripsi: 'Pengembangan kawasan industri terpadu Way Pisang seluas 1.000+ hektar yang didukung oleh konektivitas Jalan Tol Trans Sumatra (JTTS) dan Pelabuhan Samudra Panjang. Terfokus pada hilirisasi industri pengolahan kopi robusta, kelapa sawit (CPO), gula, singkong tapioka, serta pengolahan hasil laut siap ekspor.',
    indikatorDampak: 'Peningkatan nilai tambah ekspor komoditas hingga 250% dan efisiensi biaya logistik Sumatra-Jawa.',
    poinStrategis: [
      'Hilirisasi industri kopi dan cokelat siap saji berstandar ekspor internasional',
      'Terminal peti kemas otomatis Pelabuhan Panjang berbasis green port',
      'Integrasi rel kereta api logistik angkutan barang Tanjung Enim - Bandar Lampung'
    ],
    gambar: '/images/bandar_lampung_city_1786982645922.png'
  },
  {
    id: 'fut-3',
    judul: 'Trans-Sumatra Geothermal Energy & Green Belt',
    bidang: 'Energi Terbarukan & Transisi Hijau',
    targetTahun: '2024 - 2035',
    lokasi: 'Ulubelu (Tanggamus), Rajabasa (Lampung Selatan), & Suoh (Lampung Barat)',
    ringkasan: 'Pemanfaatan potensi energi panas bumi (geothermal) sabuk vulkanik Bukit Barisan untuk mewujudkan kemandirian energi bersih.',
    deskripsi: 'Lampung memelopori transisi energi hijau di Indonesia dengan memaksimalkan potensi panas bumi Ulubelu (PLTP kapasitas 220 MW+), Gunung Rajabasa, dan Danau Suoh. Ditargetkan bauran energi terbarukan Provinsi Lampung mencapai 38% pada 2030, memasok listrik hijau bagi kawasan industri dan jaringan listrik Sumatra-Jawa.',
    indikatorDampak: 'Reduksi emisi karbon 1,2 juta ton CO2/tahun dan penyedia tenaga listrik hijau stabil.',
    poinStrategis: [
      'Pembangkit Listrik Tenaga Panas Bumi (PLTP) Ulubelu penopang sistem kelistrikan Sumatra',
      'Riset teknologi geowisata dan pemanfaatan fluida panas bumi untuk pengeringan biji kopi',
      'Program reforestasi hijau sabuk hutan lindung pegunungan Bukit Barisan'
    ],
    gambar: '/images/gigi_hiu_beach_1786982645922.png'
  },
  {
    id: 'fut-4',
    judul: 'Smart Province & Digital Precision Agriculture',
    bidang: 'Teknologi Informasi & Pertanian Presisi',
    targetTahun: '2024 - 2028',
    lokasi: 'Seluruh Kabupaten/Kota Provinsi Lampung',
    ringkasan: 'Penerapan ekosistem internet of things (IoT) dan sensor kecerdasan buatan (AI) untuk optimalisasi hasil panen agrikultur.',
    deskripsi: 'Program Lampung Smart Province mengintegrasikan jaringan sensor cuaca IoT, analisis citra satelit tanah, dan aplikasi seluler petani untuk mendeteksi kelembaban tanah, kebutuhan pupuk presisi, serta perkiraan panen kopi dan padi. Selain itu, platform ini menghubungkan petani langsung ke pasar digital tanpa perantara.',
    indikatorDampak: 'Peningkatan produktivitas panen kopi dan padi 30% serta transparansi harga di tingkat petani.',
    poinStrategis: [
      'Sensor IoT tanah dan stasiun cuaca mini mikro di perkebunan kopi Liwa & Tanggamus',
      'Aplikasi Kartu Petani Berjaya (KPB) Digital integrasi pupuk subsidi & asuransi tani',
      'E-Commerce agrikultur rantai pasok pasarnya langsung ke konsumen'
    ],
    gambar: '/images/tapis_lampung_1786982705291.png'
  },
  {
    id: 'fut-5',
    judul: 'Lampung Cultural Preservation AI & Digital Had Lampung',
    bidang: 'Preservasi Kebudayaan & Pendidikan AI',
    targetTahun: '2024 - 2030',
    lokasi: 'Pusat Bahasa & Universitas Negeri Lampung',
    ringkasan: 'Digitalisasi manuskrip kuno beraksara Lampung (Had Lampung) menggunakan teknologi OCR dan Natural Language Processing (NLP).',
    deskripsi: 'Proyek preservasi kebudayaan digital yang digagas oleh para akademisi perguruan tinggi di Lampung untuk mendigitalisasi ribuan naskah kulit kayu (Pustaha) beraksara Kaganga Lampung. Mengembangkan font Unicode standar Had Lampung, kamus penerjemah otomatis berteknologi AI, serta modul pembelajaran interaktif berbasis AR/VR.',
    indikatorDampak: 'Penyelamatan 100% manuskrip langka kuno Lampung dan integrasi kurikulum bahasa daerah di sekolah.',
    poinStrategis: [
      'Pengembangan OCR Aksara Lampung untuk transliterasi otomatis naskah kuno',
      'Aplikasi pembelajaran interaktif aksara Lampung untuk siswa sekolah dasar & menengah',
      'Perpustakaan digital arsip warisan kebudayaan takbenda (WBTb) Lampung'
    ],
    gambar: '/images/nuwo_sesat_1786982237672.png'
  }
];

export const PERPUSTAKAAN_DIGITAL_DATA = [
  {
    id: 'pdf-1',
    judul: 'Sejarah & Kebudayaan Lampung: Dari Sekala Brak ke Lampung Modern',
    penulis: 'Prof. Admi Syarif, Ph.D. & Tim Peneliti',
    tahun: 2023,
    kategori: 'Sejarah & Peninggalan',
    penerbit: 'Pustaka Lampung Press',
    ukuran: '4.8 MB',
    filePdf: '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf',
    ringkasan: 'Dokumentasi komprehensif perjalanan rumpun Sekala Brak, tata adat Pepadun & Saibatin, serta transformasi sejarah Lampung.'
  },
  {
    id: 'pdf-2',
    judul: 'Kamus Lengkap Bahasa Lampung Dialek A & O',
    penulis: "Drs. H. M. Said Ja'far & Tim Linguistik",
    tahun: 2022,
    kategori: 'Bahasa & Sastra',
    penerbit: 'Dinas Pendidikan & Kebudayaan Lampung',
    ukuran: '3.2 MB',
    filePdf: '/pdf/Kamus_Bahasa_Lampung.pdf',
    ringkasan: 'Perbandingan kosakata dialek Belalau (A) dan Abung (O) beserta pedoman tata penulisan Aksara Kaganga Lampung.'
  },
  {
    id: 'pdf-3',
    judul: 'Warisan Kuliner Khas Lampung: Resep & Nilai Filosofis',
    penulis: 'Prof. Admi Syarif, Ph.D.',
    tahun: 2026,
    kategori: 'Kuliner Tradisional',
    penerbit: 'Lampung Culture Heritage Institute',
    ukuran: '5.1 MB',
    filePdf: '/pdf/Kuliner_Lampung_Admi_Syarif.pdf',
    ringkasan: 'Kajian akademik mengenai asal-usul Seruit, Gulai Taboh, Sekubal, serta tata cara Nyeruit dalam persaudaraan Lampung.'
  },
  {
    id: 'pdf-4',
    judul: 'Inventarisasi Kudapan & Minuman Tradisional Lampung',
    penulis: 'Prof. Admi Syarif, Ph.D.',
    tahun: 2026,
    kategori: 'Kudapan Kue dan Minuman Khas Lampung',
    penerbit: 'Prof. Admi Syarif, Ph.D. Press & Unila',
    ukuran: '4.8 MB',
    filePdf: '/pdf/Kuliner_dan_Kudapan_Lampung.pdf',
    ringkasan: 'Katalog resep autentik dan analisis sejarah kue Tat, Bebai Makhing, Babang, Lempok Durian, Sekubal, dan Es Serbat Kweni.'
  },
  {
    id: 'pdf-5',
    judul: 'Etnografi Masyarakat Adat Pepadun & Saibatin Lampung',
    penulis: 'Dr. Mukhlis Basri, M.Si.',
    tahun: 2021,
    kategori: 'Tentang Lampung',
    penerbit: 'Universitas Lampung Press',
    ukuran: '4.2 MB',
    filePdf: '/pdf/Etnografi_Masyarakat_Adat_Lampung.pdf',
    ringkasan: 'Studi mendalam tata kelola adat, sistem kepemimpinan pepadun (Begawi), serta hierarki keadatana Saibatin.'
  },
  {
    id: 'pdf-6',
    judul: 'Biografi Pahlawan Nasional Radin Inten II (1834-1856)',
    penulis: 'Drs. Suparman Kromo',
    tahun: 2020,
    kategori: 'Tokoh',
    penerbit: 'Dinas Kebudayaan Provinsi Lampung',
    ukuran: '3.8 MB',
    filePdf: '/pdf/Biografi_Radin_Inten_II.pdf',
    ringkasan: 'Rekaman sejarah perlawanan Benteng Cempaka Radin Inten II melawan agresi kolonial Belanda di Lampung Selatan.'
  },
  {
    id: 'pdf-7',
    judul: 'Atlas Wisata Bahari & Geowisata Lampung',
    penulis: 'Dinas Pariwisata & Ekonomi Kreatif Lampung',
    tahun: 2024,
    kategori: 'Wisata & Geowisata',
    penerbit: 'Lampung Tourism Board',
    ukuran: '7.5 MB',
    filePdf: '/pdf/Atlas_Wisata_Lampung.pdf',
    ringkasan: 'Panduan destinasi unggulan Pahawang, Gigi Hiu, Teluk Kiluan, Tanjung Setia Krui, serta rute geowisata Krakatau.'
  },
  {
    id: 'pdf-8',
    judul: 'Konservasi Taman Nasional Way Kambas & Ekosistem Hutan',
    penulis: 'Balai Taman Nasional Way Kambas',
    tahun: 2023,
    kategori: 'Alam & Lingkungan',
    penerbit: 'Kementerian LHK RI',
    ukuran: '5.8 MB',
    filePdf: '/pdf/Konservasi_Way_Kambas.pdf',
    ringkasan: 'Riset perlindungan habitat Gajah & Badak Sumatra, keanekaragaman hayati rawa air tawar, dan restorasi hutan.'
  },
  {
    id: 'pdf-9',
    judul: 'Katalog Cagar Budaya & Situs Megalitikum Lampung',
    penulis: 'Balai Pelestarian Kebudayaan Wilayah VII',
    tahun: 2022,
    kategori: 'Warisan & Cagar Budaya',
    penerbit: 'Kemendikbudristek RI',
    ukuran: '6.1 MB',
    filePdf: '/pdf/Katalog_Cagar_Budaya_Lampung.pdf',
    ringkasan: 'Dokumentasi Situs Pugung Raharjo, Batu Brak Liwa, Prasasti Palas Pasemah, dan Arsitektur Nuwo Sesat.'
  },
  {
    id: 'pdf-10',
    judul: 'Direktori Wilayah Administratif & Otonomi Lampung',
    penulis: 'Biro Pemerintahan Sekretariat Daerah Lampung',
    tahun: 2024,
    kategori: 'Wilayah Administratif',
    penerbit: 'Pemprov Lampung Press',
    ukuran: '4.5 MB',
    filePdf: '/pdf/Direktori_Wilayah_Lampung.pdf',
    ringkasan: 'Profil 15 Kabupaten/Kota, peta wilayah, statistik kecamatan, desa/pekon, serta komoditas unggulan daerah.'
  },
  {
    id: 'pdf-11',
    judul: 'Seni Musik Tradisional Gitar Tunggal & Tari Melinting',
    penulis: 'Dra. Hj. Nurhayati, M.Sn.',
    tahun: 2021,
    kategori: 'Seni & Tradisi',
    penerbit: 'Taman Budaya Lampung',
    ukuran: '3.6 MB',
    filePdf: '/pdf/Seni_Musik_dan_Tari_Lampung.pdf',
    ringkasan: 'Notasi instrumen Gitar Tunggal, Cangget Agung, dan struktur gerak Tari Melinting warisan Kerajaan Melinting.'
  },
  {
    id: 'pdf-12',
    judul: 'Perkembangan Perguruan Tinggi & Sains Lampung',
    penulis: 'Lembaga Penelitian Unila & Itera',
    tahun: 2024,
    kategori: 'Pendidikan & Sains',
    penerbit: 'Akademika Press',
    ukuran: '4.9 MB',
    filePdf: '/pdf/Pendidikan_dan_Sains_Lampung.pdf',
    ringkasan: 'Peta jalan inovasi teknologi astronomi OAIL ITERA, riset agribisnis UNILA, dan jaringan kampus Lampung.'
  },
  {
    id: 'pdf-13',
    judul: 'Masterplan Strategis Lampung Masa Depan 2045',
    penulis: 'Bappeda Provinsi Lampung',
    tahun: 2025,
    kategori: 'Lampung Masa Depan',
    penerbit: 'Bappeda Lampung Press',
    ukuran: '8.2 MB',
    filePdf: '/pdf/Masterplan_Lampung_Masa_Depan.pdf',
    ringkasan: 'Rencana induk Bakauheni Harbour City, pengembangan energi geothermal, pertanian presisi IoT, & AI budaya.'
  },
  {
    id: 'pdf-14',
    judul: 'Laporan Statistik & Indikator Ekonomi PDRB Lampung',
    penulis: 'Badan Pusat Statistik & Bappeda Lampung',
    tahun: 2024,
    kategori: 'Ekonomi & PDRB',
    penerbit: 'BPS Provinsi Lampung Press',
    ukuran: '6.2 MB',
    filePdf: '/pdf/Direktori_Wilayah_Lampung.pdf',
    ringkasan: 'Publikasi resmi indikator makro ekonomi, angka PDRB, pertumbuhan sektor agribisnis, serta statistik ekspor impor Lampung.'
  },
  {
    id: 'pdf-15',
    judul: 'Katalog Produk Unggulan, Kain Tapis & Oleh-Oleh Khas Lampung',
    penulis: 'Dekranasda & Dinas Perindustrian Provinsi Lampung',
    tahun: 2024,
    kategori: 'Oleh-Oleh Khas',
    penerbit: 'Dekranasda Lampung Press',
    ukuran: '5.4 MB',
    filePdf: '/pdf/Katalog_Oleh_Oleh_Lampung.pdf',
    ringkasan: 'Panduan komprehensif sentra kerajinan Tapis, Kopi Robusta Tanggamus/Liwa, Lada Hitam, Keripik Pisang Gang PU, dan suvenir khas Lampung.'
  },
  {
    id: 'pdf-16',
    judul: 'Antologi Peribahasa, Pantun & Dialek Sastra Lisan Lampung',
    penulis: 'Drs. H. Zawawi Imron & Tim Sastra Daerah',
    tahun: 2023,
    kategori: 'Peribahasa, Pantun & Bahasa Gaul',
    penerbit: 'Pustaka Sastra Lampung',
    ukuran: '3.9 MB',
    filePdf: '/pdf/Peribahasa_dan_Sastra_Lampung.pdf',
    ringkasan: 'Kumpulan peribahasa kuno (Pisaan, Pepacur), pantun adat pepadun-saibatin, dan dokumentasi ragam dialek bahasa lisan Lampung.'
  },
  {
    id: 'pdf-17',
    judul: 'Tata Ritual Adat Daur Hidup: Kelahiran, Perkawinan & Kematian Lampung',
    penulis: 'Penyimbang Adat Agung Pepadun & Saibatin',
    tahun: 2024,
    kategori: 'Kelahiran, Perkawinan & Kematian',
    penerbit: 'Lembaga Adat Lampung Press',
    ukuran: '4.7 MB',
    filePdf: '/pdf/Adat_Daur_Hidup_Lampung.pdf',
    ringkasan: 'Panduan pelaksanaan ritual adat Manjau, Begawi Ageng perkawinan, upacara kelahiran bayi (Ngebabakh), dan tata cara kematian.'
  }
];

export const KUDAPAN_MINUMAN_DATA = [
  {
    id: 'kud-1',
    nama: 'Kue Tat Lampung',
    kategori: 'Kudapan Panggang Adat',
    bahan: 'Tepung Terigu, Selai Nanas Murni Lampung, Telur Ayam/Bebek, Margarin, Mentega, Gula Pasir, Garam',
    asal: 'Lampung Selatan, Lampung Tengah, & Pesisir',
    deskripsi: 'Kue Tat adalah kudapan panggang legendaris khas Lampung bertekstur empuk renyah dengan isian selai nanas murni pilihan di dalamnya. Dahulu, Kue Tat adalah hidangan istimewa para raja dan tetua adat yang disajikan pada perayaan agung Begawi Pepadun maupun Kerajaan Saibatin, serta menjadi hantaran wajib sesumbar pengantin.',
    sejarahTradisi: 'Merupakan lambang kehormatan tertinggi tuan rumah bagi tamu agung adat. Pola hiasan ukiran atasnya menggambarkan struktur Siger Lampung.',
    gambar: '/images/kue_tat_lampung.jpg'
  },
  {
    id: 'kud-2',
    nama: 'Bebai Makhing (Bebai Maring)',
    kategori: 'Kudapan Basah Tradisional',
    bahan: 'Tepung Ketan Putih, Santan Kelapa Kental, Gula Aren/Merah Asli, Garam Halus, Daun Pandan',
    asal: 'Pesisir Barat (Krui) & Lampung Barat',
    deskripsi: 'Bebai Makhing (artinya "Wanita Sakit" dalam bahasa Lampung pesisir) dinamai demikian karena rasa gurih manis harum kudapan ini dipercaya sanggup membangkitkan selera makan siapapun. Bertekstur kenyal lembut dengan keharuman santan kelapa pekat yang dikukus rapat dalam bungkus daun pisang batu.',
    sejarahTradisi: 'Kudapan penghangat suasana pada jamuan silaturahmi sanak saudara dan ritual syukuran panen kelapa pesisir.',
    gambar: '/images/bebai_makhing.jpg'
  },
  {
    id: 'kud-3',
    nama: 'Kue Babang (Lapis Pandan Lampung)',
    kategori: 'Kue Lapis Tradisional',
    bahan: 'Tepung Ketan, Santan Kelapa, Telur Bebek/Ayam, Gula Pasir, Perasan Pandan & Suji',
    asal: 'Tulang Bawang & Lampung Utara',
    deskripsi: 'Kue Babang adalah kue basah lapis khas masyarakat pedalaman Lampung. Dibuat dengan memanggang lapisan adonan tepung ketan dan santan secara bertahap di atas bara api perlahan, menghasilkan susunan warna berselang-seling hijau pandan dan kuning telur yang cantik bertekstur elastis kenyal.',
    sejarahTradisi: 'Sajian kudapan penutup jamuan adat makan bersama Nyeruit saat musyawarah adat pepadun.',
    gambar: '/images/kue_babang_lapis_pandan.jpg'
  },
  {
    id: 'kud-4',
    nama: 'Lempok Durian Lampung',
    kategori: 'Olahan Buah Manis',
    bahan: 'Daging Durian Murni (100%), Gula Aren/Merah, Garam Halus (Tanpa campuran tepung)',
    asal: 'Menggala, Tulang Bawang & Lampung Utara',
    deskripsi: 'Lempok Durian Lampung berbeda dari dodol biasa karena diproduksi murni dari 100% daging buah durian panen raya tanpa campuran tepung sedikitpun. Dimasak sambil diaduk kontinyu selama 4-5 jam dalam kawah tembaga hingga berwarna cokelat mengkilap, kenyal, dan memancarkan aroma durian karamel yang pekat.',
    sejarahTradisi: 'Teknik pengawetan durian alami warisan leluhur Lampung yang sanggup bertahan hingga berbulan-bulan tanpa pengawet buatan.',
    gambar: '/images/lempok_durian.jpg'
  },
  {
    id: 'kud-5',
    nama: 'Kue Engkak Ketan',
    kategori: 'Kudapan Panggang Lapis',
    bahan: 'Tepung Ketan Putih, Santan Kelapa Pekat, Telur Ayam, Gula Pasir, Mentega',
    asal: 'Bandar Lampung & Lampung Selatan',
    deskripsi: 'Kue Engkak Ketan adalah kudapan memanggang lapis demi lapis yang memiliki tekstur mirip lapis legit namun jauh lebih kenyal berkat penggunaan tepung ketan. Kombinasi gurih santan kelapa dan manis legit menjadikannya kue mewah klasik khas Lampung.',
    sejarahTradisi: 'Hantaran wajib lamaran (Sesumbar) dan perayaan hari besar keagamaan di Lampung.',
    gambar: '/images/kue_engkak.png'
  },
  {
    id: 'kud-6',
    nama: 'Es Serbat Kweni (Serbat Mangga)',
    kategori: 'Minuman Segar Khas',
    bahan: 'Serutan Mangga Kweni Matang, Sirup Gula Aren/Merah, Es Batu Serut, Air Pandan, Selasih',
    asal: 'Bandar Lampung & Pesawaran',
    deskripsi: 'Es Serbat Kweni adalah minuman khas paling populer di Lampung yang terbuat dari perasan dan parutan daging mangga kweni segar dipadukan dengan kuah sirup gula aren dingin. Aromanya wangi semerbak dengan rasa manis asam segar yang menggugah selera.',
    sejarahTradisi: 'Minuman pendamping wajib untuk menetralkan rasa pedas gurih setelah tradisi makan bersama Nyeruit.',
    gambar: '/images/es_serbat_kweni.jpg'
  },
  {
    id: 'kud-7',
    nama: 'Kopi Robusta Petik Merah Liwa',
    kategori: 'Minuman Khas Dataran Tinggi',
    bahan: 'Biji Kopi Robusta Pilihan Petik Merah (Liwa & Ulubelu), Sangrai Kayu Tradisional',
    asal: 'Lampung Barat (Liwa) & Tanggamus (Ulubelu)',
    deskripsi: 'Seduhan kopi robusta legendaris dari dataran tinggi pegunungan Lampung Barat. Diolah dari biji kopi petik merah sempurna yang disangrai kayu tradisional, menghasilkan aroma smoky yang mantap, body kental (full-bodied), keasaman rendah, serta rasa rempah karamel alami.',
    sejarahTradisi: 'Minuman kehormatan diplomasi adat saat musyawarah dan lambang keramahtamahan warga Lampung.',
    gambar: '/images/kopi_robusta_lampung.png'
  },
  {
    id: 'kud-8',
    nama: 'Kue Sagon Kelapa Lampung',
    kategori: 'Kudapan Kering Tradisional',
    bahan: 'Kelapa Parut Sangrai, Tepung Ketan, Gula Halus, Vanili, Garam',
    asal: 'Lampung Selatan & Pesawaran',
    deskripsi: 'Kue Sagon Kelapa adalah kudapan renyah khas berbahan dasar parutan kelapa tua yang disangrai kering bersama tepung ketan. Saat digigit, kue ini lumer di dalam mulut dan melepaskan aroma harum gurih kelapa bakar yang manis.',
    sejarahTradisi: 'Kudapan teman minum kopi robusta Lampung pada sore hari saat berkumpul di rumah adat.',
    gambar: '/images/kue_sagon_kelapa.jpg'
  },
  {
    id: 'kud-9',
    nama: 'Sekubal (Subal Ketan Santan)',
    kategori: 'Kudapan Ketan Tradisional',
    bahan: 'Beras Ketan Putih, Santan Kelapa Kental, Garam, Daun Pisang Batu',
    asal: 'Seluruh Wilayah Provinsi Lampung',
    deskripsi: 'Sekubal adalah kudapan ketan gurih khas Lampung yang disusun rapat dalam gulungan daun pisang berbentuk tabung, lalu dikukus hingga 8-10 jam. Bertekstur kenyal padat dan tahan lama, biasa disajikan bersama bumbu rendang atau sambal tempoyak.',
    sejarahTradisi: 'Makanan sakral perayaan Idul Fitri, Idul Adha, serta pesta pernikahan Begawi Pepadun.',
    gambar: '/images/sekubal_lampung.jpg'
  },
  {
    id: 'kud-10',
    nama: 'Wedang Jahe Rempah Liwa',
    kategori: 'Minuman Penghangat Rempah',
    bahan: 'Jahe Merah Geprek, Gula Aren Liwa, Kayu Manis, Cengkeh, Pandan',
    asal: 'Dataran Tinggi Liwa, Lampung Barat',
    deskripsi: 'Minuman kesehatan alami khas dataran tinggi Liwa yang memanfaatkan rebusan jahe merah pedas, gula aren murni, dan rempah kayu manis. Sangat efektif menghangatkan tubuh di kawasan pegunungan dingin Sekala Brak.',
    sejarahTradisi: 'Minuman kebugaran tradisional warga pegunungan Lampung saat musim panen kopi.',
    gambar: '/images/wedang_jahe.jpg'
  },
  {
    id: 'kud-11',
    nama: 'Lapis Legit Lampung',
    kategori: 'Kudapan Panggang Mewah Adat',
    bahan: 'Kuning Telur Ayam/Bebek (20-30 Butir), Mentega Wijsman/Margarin Super, Gula Pasir Halus, Tepung Terigu, Bumbu Spekkoek (Kayu Manis, Kapulaga, Cengkeh, Pala), Susu Kental Manis',
    asal: 'Bandar Lampung, Telukbetung & Lampung Selatan',
    deskripsi: 'Lapis Legit Lampung adalah hidangan kue panggang lapis tradisional bernilai tinggi yang terkenal dengan rasa manis gurih lezat dan aroma rempah spekkoek yang kaya. Dipanggang lapis demi lapis secara bertahap dengan sabar menggunakan puluhan kuning telur murni dan mentega berkualitas tinggi, menghasilkan tekstur basah berminyak yang lumer dan sangat lembut di mulut.',
    sejarahTradisi: 'Disajikan khusus pada acara kehormatan istimewa Begawi Adat Lampung Pepadun & Saibatin, penanda hantaran mulia pengantin, serta hantaran agung Hari Raya Idul Fitri.',
    gambar: '/images/lapis_legit_lampung.jpg'
  }
];

export const PERIBAHASA_PANTUN_GAUL_DATA = {
  peribahasa: [
    {
      id: 'prb-1',
      ungkapan: 'Mak Kawa Ki Mak Tuhu',
      artian: 'Tidak akan berhasil jika tidak bersungguh-sungguh.',
      maknaBudaya: 'Pesan filosofis tentang pentingnya tekun, kerja keras, dan kebulatan niat dalam meraih cita-cita.',
      kategori: 'Nasehat Kerja Keras & Kebijaksanaan'
    },
    {
      id: 'prb-2',
      ungkapan: 'Kik Pandai Nyekhuit, Dang Lupa Kuruh Sumbu',
      artian: 'Jika sudah bisa menikmati jamuan makan bersama (nyeruit), jangan lupa berterima kasih.',
      maknaBudaya: 'Falsafah etika rasa bersyukur, tahu balas budi, serta menjaga sopan santun terhadap tuan rumah dan sesama.',
      kategori: 'Etika & Keramahan Nemui Nyimah'
    },
    {
      id: 'prb-3',
      ungkapan: 'Nengah Nyappur Di Majelis, Mak Sombong Di Hati',
      artian: 'Pandai bergaul dan beradaptasi di mana pun berada tanpa menyimpan kesombongan.',
      maknaBudaya: 'Pengejawantahan pilar Piil Pesenggiri "Nengah Nyappur" untuk menjalin silaturahmi yang inklusif.',
      kategori: 'Pilar Falsafah Piil Pesenggiri'
    },
    {
      id: 'prb-4',
      ungkapan: 'Nutuk Arus Mak Kegelian, Nutuk Windu Mak Kebidangan',
      artian: 'Mengikuti arus perkembangan zaman tanpa menjadi hanyut dan kehilangan kepribadian diri.',
      maknaBudaya: 'Sikap berpikiran terbuka (open-minded) terhadap modernisasi namun tetap memegang teguh jati diri adat Lampung.',
      kategori: 'Adaptasi & Ketahanan Budaya'
    },
    {
      id: 'prb-5',
      ungkapan: 'Sakai Sambayan Ringan Sama Dijinjing',
      artian: 'Gotong royong membuat beban berat menjadi ringan karena dipikul bersama-sama.',
      maknaBudaya: 'Solidaritas sosial tanpa pamrih yang menjadi napas kehidupan gotong royong warga desa/pekon di Lampung.',
      kategori: 'Gotong Royong & Solidaritas'
    },
    {
      id: 'prb-6',
      ungkapan: 'Juluk Adok Dijaga Benakh',
      artian: 'Gelar dan nama baik yang disandang harus dijaga dengan tingkah laku yang luhur.',
      maknaBudaya: 'Menjaga kehormatan kepribadian sesuai bobot gelar adat yang diberikan oleh penyimbang adat.',
      kategori: 'Kehormatan & Harga Diri'
    }
  ],
  pantun: [
    {
      id: 'ptn-1',
      jenis: 'Segata / Pisaan Penyambutan (Tabik Pun)',
      baitLampung: 'Tepuk sirih di tampan emas,\nTabik pun saudara seunyay;\nLamun hati terasa bebas,\nBudaya Lampung dijaga seuney.',
      terjemahan: 'Menyajikan sirih di talam emas,\nSalam hormat saudara sekalian;\nBila hati merasa lapang,\nBudaya Lampung mari kita jaga bersama.',
      makna: 'Pantun penyambutan salam hangat Nemui Nyimah khas pembukaan acara adat dan pertemuan.'
    },
    {
      id: 'ptn-2',
      jenis: 'Segata Menganai Bebai (Pantun Muda-Mudi)',
      baitLampung: 'Kilang kilat di Puncak Pesagi,\nNginum kopi di tepi Danau;\nDang lali janji di hati,\nCinta suci mak bakal galau.',
      terjemahan: 'Sinar kilat di Puncak Pesagi,\nMinum kopi di tepi Danau;\nJangan lupa janji di hati,\nCinta suci tidak akan ragu.',
      makna: 'Pantun romantis muda-mudi Lampung (Menganai & Bebai) saat prosesi perkenalan adat.'
    },
    {
      id: 'ptn-3',
      jenis: 'Bandung Sindiran Halus & Humor',
      baitLampung: 'Mangan seruit ditambah mampai,\nSambal tempoyak rasanya pedas;\nKik tidur jangan terlalu santai,\nNanti rezeki dipatok unggas.',
      terjemahan: 'Makan seruit ditambah lalapan mampai,\nSambal tempoyak rasanya pedas;\nKalau tidur jangan terlalu santai,\nNanti rezeki dipatok unggas.',
      makna: 'Pantun sindiran bersenda gurau untuk memotivasi anak muda agar bangun pagi dan giat bekerja.'
    },
    {
      id: 'ptn-4',
      jenis: 'Wawancan Adat & Nasehat Keadatan',
      baitLampung: 'Tumbuh pohon di lereng bukit,\nBunga mekar harum semerbak;\nJuluk adok dijaga sedikit,\nNama bangsa Lampung jadi bertambah semarak.',
      terjemahan: 'Tumbuh pohon di lereng bukit,\nBunga mekar harum semerbak;\nMenjaga gelar walau sedikit,\nNama bangsa Lampung kian semarak.',
      makna: 'Pantun nasehat petua adat dari tetua majelis Begawi Pepadun / Saibatin.'
    }
  ],
  bahasaGaul: [
    {
      id: 'gaul-1',
      istilah: 'Yay / Yai',
      ragam: 'Panggilan Karib Anak Muda',
      arti: 'Bro / Abang / Mas / Teman Laki-laki Akrab',
      contoh: 'Oiy Yay, haga kemana kita malam minggu ini?',
      asalUsul: 'Berasal dari pergeseran sebutan penghormatan kekeluargaan "Kiai / Yay" di Bandar Lampung.',
      populritas: 'Sangat Populer (Digunakan sehari-hari di pergaulan perkotaan Lampung)'
    },
    {
      id: 'gaul-2',
      istilah: 'Helau Nihan',
      ragam: 'Pujian / Kekinian',
      arti: 'Keren Banget / Cantik Parah / Bagus Sekali',
      contoh: 'Pemandangan di Pantai Gigi Hiu ini helau nihan eiy!',
      asalUsul: 'Berasal dari kata Dialek A "Helau" (Bagus/Cantik) + "Nihan" (Sangat/Banget).',
      populritas: 'Populer di Media Sosial & Anak Muda'
    },
    {
      id: 'gaul-3',
      istilah: 'Ngingok / Mengigok',
      ragam: 'Nostalgia / Perasaan',
      arti: 'Ingat / Teringat Kenangan / Gagal Move On',
      contoh: 'Nyak lagi ngingok masa-masa sekolah di Tanjungkarang dulu.',
      asalUsul: 'Kosakata bahasa Lampung "Ingok" (Ingat) yang diadopsi menjadi slank anak nongkrong.',
      populritas: 'Populer di kalangan remaja & mahasiswa'
    },
    {
      id: 'gaul-4',
      istilah: 'Luah / Meluah',
      ragam: 'Aktivitas Nongkrong',
      arti: 'Keluar / Hangout / Jalan-jalan Santai Malam Hari',
      contoh: 'Ayo Yay, luah kita ke Pahawang atau nongkrong di cafe Sukarame!',
      asalUsul: 'Kosakata dasar "Luah" (Keluar) dalam Dialek Api/Nyow.',
      populritas: 'Populer di komunitas anak pergerakan & mahasiswa'
    },
    {
      id: 'gaul-5',
      istilah: 'Menganai Hits',
      ragam: 'Julukan Pemuda',
      arti: 'Bujang / Pemuda Tampan & Gaya Kekinian',
      contoh: 'Menganai hits Lampung lagi kumpul di event Festival Krakatau.',
      asalUsul: 'Perpaduan istilah adat "Menganai" (Pemuda bujang) dengan tren modern.',
      populritas: 'Populer di kalangan pegiat busana Tapis & kreator konten'
    },
    {
      id: 'gaul-6',
      istilah: 'Sebani',
      ragam: 'Pujian Kecantikan',
      arti: 'Gadis Cantik Jelita / Anggun Maksimal',
      contoh: 'Muli Lampung itu memang terkenal sebani dan ramah tamah.',
      asalUsul: 'Kata serapan bahasa daerah pesisir Lampung untuk memuji keindahan paras.',
      populritas: 'Populer di lingkungan sanggar tari & seni'
    },
    {
      id: 'gaul-7',
      istilah: 'Tabik Pun Yay!',
      ragam: 'Sapaan Gaul Populer',
      arti: 'Halo Bro! / Salam Hormat Kawan!',
      contoh: 'Tabik pun Yay! Selamat datang di Bandar Lampung!',
      asalUsul: 'Kombinasi sapaan sakral "Tabik Pun" dengan idiom gaul "Yay".',
      populritas: 'Menjadi tag line ikonik pariwisata & anak muda Lampung'
    }
  ]
};

-- ====================================================================
-- ENSIKLOPEDIA LAMPUNG DIGITAL - DATABASE STRUCTURE & SEED DUMP (MYSQL/MARIADB)
-- Updated: 2026-09-03
-- Description: Relasi Terpadu Perpustakaan Digital PDF dengan Buku Referensi, Kategori, Penulis, & Penerbit
-- ====================================================================

SET FOREIGN_KEY_CHECKS = 0;

-- --------------------------------------------------------
-- 1. TABEL ADMIN USERS & AUTENTIKASI
-- --------------------------------------------------------
DROP TABLE IF EXISTS `admin_users`;
CREATE TABLE `admin_users` (
  `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `username` varchar(100) NOT NULL UNIQUE,
  `nama_lengkap` varchar(191) NOT NULL,
  `email` varchar(191) NOT NULL UNIQUE,
  `password` varchar(255) NOT NULL,
  `role` varchar(50) NOT NULL DEFAULT 'Administrator',
  `avatar` varchar(255) DEFAULT NULL,
  `last_login` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `admin_users` (`id`, `username`, `nama_lengkap`, `email`, `password`, `role`, `avatar`) VALUES
(1, 'admin', 'Administrator Utama Ensiklopedia', 'admin@ensiklopedialampung.id', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Super Admin', 'admin_avatar.jpg'),
(2, 'redaksi_unila', 'Prof. Admi Syarif, Ph.D.', 'admi.syarif@unila.ac.id', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Editor Kebudayaan', 'admisyarif.jpg');

-- --------------------------------------------------------
-- 2. TABEL KATEGORI ENSIKLOPEDIA & BUKU
-- --------------------------------------------------------
DROP TABLE IF EXISTS `kategori_buku`;
CREATE TABLE `kategori_buku` (
  `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `nama_kategori` varchar(191) NOT NULL,
  `slug` varchar(191) NOT NULL UNIQUE,
  `deskripsi` text DEFAULT NULL,
  `warna_label` varchar(50) DEFAULT '#1d4ed8',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `kategori_buku` (`id`, `nama_kategori`, `slug`, `deskripsi`, `warna_label`) VALUES
(1, 'Sejarah & Peninggalan', 'sejarah-peninggalan', 'Literasi naskah biografi dan pertempuran pahlawan daerah Lampung', '#b45309'),
(2, 'Tentang Lampung', 'tentang-lampung', 'Profil umum, geografi, demografi, falsafah, dan dualisme adat Pepadun & Saibatin', '#78350f'),
(3, 'Bahasa & Kamus', 'bahasa-kamus', 'Panduan Dialek Api & Nyow, Tata Bahasa dan Kamus Digital Terpadu', '#1d4ed8'),
(4, 'Tokoh & Peneliti Lampung', 'tokoh-peneliti-lampung', 'Biografi pahlawan nasional, seniman, pakar kecerdasan buatan, dan peneliti pembangun Lampung', '#dc2626'),
(5, 'Seni & Tradisi', 'seni-tradisi', 'Dokumentasi tari melinting, musik gitar tunggal, dan sastra tutur', '#9333ea'),
(6, 'Kuliner Tradisional & Kudapan', 'kuliner-tradisional', 'Resep otentik, sejarah, dan dokumentasi kudapan kue & minuman khas', '#db2777'),
(7, 'Wilayah Administratif', 'wilayah-administratif', 'Profil 15 kabupaten/kota, statistik wilayah, dan potensi daerah', '#059669'),
(8, 'Wisata & Geowisata', 'wisata-geowisata', 'Panduan destinasi bahari pesisir, pulau Pahawang, dan ekowisata', '#0284c7'),
(9, 'Kudapan Kue dan Minuman Khas Lampung', 'kudapan-kue-dan-minuman-khas-lampung', 'Resep otentik, dokumentasi sejarah kue Tat, Bebai Makhing, Sekubal, Lempok, Es Serbat Kweni & Kopi Robusta Liwa', '#db2777'),
(10, 'Kelahiran, Perkawinan & Kematian', 'kelahiran-perkawinan-kematian', 'Siklus hidup adat Lampung: ritual kelahiran, prosesi Begawi perkawinan & selamatan kematian', '#4338ca'),
(11, 'Oleh-Oleh Khas Lampung', 'oleh-oleh-khas-lampung', 'Panduan belanja Kain Tapis, Kopi Robusta Liwa/Tanggamus, Lada Hitam, Keripik Pisang & Suvenir Siger', '#b45309'),
(12, 'Pendidikan & Sains', 'pendidikan-sains', 'Perguruan tinggi unggulan UNILA, ITERA, UIN & Observatorium OAIL', '#2563eb'),
(13, 'Alam & Lingkungan', 'alam-lingkungan', 'Konservasi taman nasional, keanekaragaman hayati, dan ekosistem hutan', '#047857'),
(14, 'Perpustakaan Digital PDF', 'perpustakaan-digital', 'Katalog repositori buku referensi PDF ilmiah & jurnal kebudayaan', '#0d9488'),
(15, 'Flora & Fauna', 'flora-fauna', 'Keanekaragaman satwa langka endemik Gajah, Badak, Harimau, & Flora khas Lampung', '#047857'),
(16, 'Peribahasa, Pantun & Bahasa Gaul', 'peribahasa-pantun-bahasa-gaul', 'Khazanah ungkapan hikmah peribahasa adat, sastra lisan (Segata/Pisaan) & prokem anak muda Lampung', '#6d28d9'),
(17, 'Warisan & Cagar Budaya', 'warisan-cagar-budaya', 'Dokumentasi situs megalitikum, prasasti purba, dan cagar budaya', '#b45309'),
(18, 'Lampung Masa Depan', 'lampung-masa-depan', 'Masterplan strategis 2045, Bakauheni Harbour City, energi terbarukan, IoT & AI', '#0284c7'),
(19, 'Ekonomi & PDRB', 'ekonomi-pdrb', 'Indikator ekonomi makro, statistik PDRB, ekspor-impor komoditas', '#059669');

-- --------------------------------------------------------
-- 3. TABEL PENULIS / PENELITI
-- --------------------------------------------------------
DROP TABLE IF EXISTS `penulis`;
CREATE TABLE `penulis` (
  `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `nama_penulis` varchar(191) NOT NULL,
  `gelar` varchar(100) DEFAULT NULL,
  `institusi` varchar(191) DEFAULT NULL,
  `biografi` text DEFAULT NULL,
  `foto_penulis` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `penulis` (`id`, `nama_penulis`, `gelar`, `institusi`, `biografi`, `foto_penulis`) VALUES
(1, 'Drs. Muhammad Iskandar', 'M.Hum.', 'Masyarakat Sejarawan Indonesia (MSI) Lampung', 'Sejarawan daerah Lampung yang mendedikasikan penelitian pada perang pertahanan abad ke-19.', 'iskandar.jpg'),
(2, 'Prof. Dr. H. Hadara Nawawi', 'M.Si.', 'Universitas Lampung (UNILA)', 'Guru Besar bidang kebahasaan dan pelestarian aksara tradisional KaGaNga.', 'hadara.jpg'),
(3, 'Siti Rahmah', 'S.Pd.', 'Komunitas Literasi Lampung', 'Pemerhati folklor dan sastra tutur lisan anak nusantara.', 'sitirahmah.jpg'),
(4, 'H. Anshori Djausal', 'M.T.', 'Lembaga Adat Lampung Pepadun-Saibatin', 'Tokoh kebudayaan, arsitek arsitektur tradisional Lampung, dan kolektor Kain Tapis.', 'anshori.jpg'),
(5, 'Dr. Eng. Rahmat Hidayat', 'ST., M.Sc.', 'Laboratorium Geofisika Selat Sunda', 'Peneliti geologi kebumian dan vulkanologi Anak Krakatau.', 'rahmat.jpg'),
(6, 'Prof. Admi Syarif', 'Ph.D.', 'Universitas Lampung (UNILA)', 'Guru Besar dan Peneliti Senior Universitas Lampung (Unila) yang mendedikasikan riset serta karya literasi budaya bagi kemajuan Sang Bumi Ruwa Jurai.', 'admisyarif.jpg'),
(7, 'Drs. H. M. Said Ja\'far', 'M.Pd.', 'Dinas Pendidikan & Kebudayaan Lampung', 'Peneliti bahasa daerah dan tata aksara Lampung.', 'said_jafar.jpg'),
(8, 'Dr. Mukhlis Basri', 'M.Si.', 'Universitas Lampung Press', 'Pakar sosiologi antropologi adat Lampung.', 'mukhlis_basri.jpg'),
(9, 'Drs. Suparman Kromo', 'M.Si.', 'Dinas Kebudayaan Provinsi Lampung', 'Peneliti sejarah perjuangan pahlawan nasional Lampung.', 'suparman.jpg'),
(10, 'Dinas Pariwisata & Ekonomi Kreatif Lampung', 'Instansi', 'Pemerintah Provinsi Lampung', 'Lembaga pengelola bidang kebudayaan, geowisata, dan promosi bahari.', 'dispar_lampung.jpg'),
(11, 'Balai Taman Nasional Way Kambas', 'Instansi', 'Kementerian LHK RI', 'Otoritas konservasi fauna endemik Gajah & Badak Sumatra.', 'tnwk.jpg'),
(12, 'Balai Pelestarian Kebudayaan Wilayah VII', 'Instansi', 'Kemendikbudristek RI', 'Lembaga perlindungan situs sejarah dan cagar budaya Lampung.', 'bpk_VII.jpg'),
(13, 'Biro Pemerintahan Sekretariat Daerah Lampung', 'Instansi', 'Pemprov Lampung', 'Otoritas direktori wilayah administratif dan otonomi daerah.', 'biro_pem.jpg'),
(14, 'Dra. Hj. Nurhayati', 'M.Sn.', 'Taman Budaya Lampung', 'Pemerhati dan pengkaji seni tari tradisional Melinting dan musik gitar tunggal.', 'nurhayati.jpg'),
(15, 'Lembaga Penelitian Unila & Itera', 'Tim Akademik', 'UNILA & ITERA', 'Konsorsium riset perguruan tinggi negeri di Lampung.', 'lppm_unila.jpg'),
(16, 'Bappeda Provinsi Lampung', 'Instansi', 'Pemerintah Provinsi Lampung', 'Badan Perencanaan Pembangunan Daerah Provinsi Lampung.', 'bappeda.jpg'),
(17, 'Badan Pusat Statistik & Bappeda Lampung', 'Instansi', 'BPS & Pemprov Lampung', 'Lembaga penyedia data statistik dan PDRB resmi.', 'bps.jpg'),
(18, 'Dekranasda & Dinas Perindustrian Lampung', 'Instansi', 'Dekranasda Provinsi Lampung', 'Lembaga pengembang kriya Kain Tapis dan kerajinan UMKM.', 'dekranasda.jpg'),
(19, 'Drs. H. Zawawi Imron', 'M.Hum.', 'Pustaka Sastra Lampung', 'Pemerhati sastra tutur lisan, pantun, dan peribahasa adat.', 'zawawi.jpg'),
(20, 'Penyimbang Adat Agung Pepadun & Saibatin', 'Majelis Adat', 'Lembaga Adat Lampung', 'Majelis keadatan pemangku ritual adat daur hidup Lampung.', 'majelis_adat.jpg');

-- --------------------------------------------------------
-- 4. TABEL PENERBIT
-- --------------------------------------------------------
DROP TABLE IF EXISTS `penerbit`;
CREATE TABLE `penerbit` (
  `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `nama_penerbit` varchar(191) NOT NULL,
  `kota` varchar(100) DEFAULT 'Bandar Lampung',
  `website` varchar(191) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `penerbit` (`id`, `nama_penerbit`, `kota`, `website`) VALUES
(1, 'Dinas Perpustakaan & Kearsipan Provinsi Lampung', 'Bandar Lampung', 'https://perpustakaan.lampungprov.go.id'),
(2, 'Unila Press (Universitas Lampung)', 'Bandar Lampung', 'https://unilapress.unila.ac.id'),
(3, 'Dinas Pariwisata & Kebudayaan Lampung', 'Bandar Lampung', 'https://parbud.lampungprov.go.id'),
(4, 'Lembaga Adat Lampung Press', 'Metro', 'https://adatlampung.org'),
(5, 'Lampung Scientific Publishing', 'Kalianda', 'https://lampungscientific.com'),
(6, 'Prof. Admi Syarif, Ph.D. Press & Unila', 'Bandar Lampung', 'https://unila.ac.id'),
(7, 'Pustaka Lampung Press', 'Bandar Lampung', 'https://pustakalampung.id'),
(8, 'Dinas Pendidikan & Kebudayaan Lampung', 'Bandar Lampung', 'https://disdikbud.lampungprov.go.id'),
(9, 'Lampung Culture Heritage Institute', 'Bandar Lampung', 'https://lampungheritage.org'),
(10, 'Dinas Kebudayaan Provinsi Lampung', 'Bandar Lampung', 'https://disbud.lampungprov.go.id'),
(11, 'Lampung Tourism Board', 'Bandar Lampung', 'https://lampungtourism.com'),
(12, 'Kementerian LHK RI', 'Jakarta', 'https://menlhk.go.id'),
(13, 'Kemendikbudristek RI', 'Jakarta', 'https://kemdikbud.go.id'),
(14, 'Pemprov Lampung Press', 'Bandar Lampung', 'https://lampungprov.go.id'),
(15, 'Taman Budaya Lampung', 'Bandar Lampung', 'https://tamanbudaya.lampungprov.go.id'),
(16, 'Akademika Press', 'Bandar Lampung', 'https://akademikapress.com'),
(17, 'Bappeda Lampung Press', 'Bandar Lampung', 'https://bappeda.lampungprov.go.id'),
(18, 'BPS Provinsi Lampung Press', 'Bandar Lampung', 'https://lampung.bps.go.id'),
(19, 'Dekranasda Lampung Press', 'Bandar Lampung', 'https://dekranasda.lampungprov.go.id'),
(20, 'Pustaka Sastra Lampung', 'Metro', 'https://pustakasastra.org');

-- --------------------------------------------------------
-- 5. TABEL ARTIKEL PENGETAHUAN (UTAMA - REFERENSI ENSIKLOPEDIA)
-- --------------------------------------------------------
DROP TABLE IF EXISTS `artikel_pengetahuan`;
CREATE TABLE `artikel_pengetahuan` (
  `id` varchar(100) NOT NULL,
  `judul` varchar(255) NOT NULL,
  `judul_buku` varchar(255) DEFAULT NULL,
  `slug` varchar(191) DEFAULT NULL,
  `kategori` varchar(100) NOT NULL DEFAULT 'Sejarah',
  `wilayah` varchar(100) DEFAULT 'Seluruh Lampung',
  `wilayah_lampung` varchar(100) DEFAULT 'Lampung',
  `penulis` varchar(191) DEFAULT 'Admin Redaksi Ensiklopedia',
  `tanggal` varchar(50) DEFAULT '2026-01-01',
  `status` varchar(50) DEFAULT 'Dipublikasi',
  `gambar` longtext DEFAULT NULL,
  `gambar_sampul` varchar(255) DEFAULT NULL,
  `ringkasan` text DEFAULT NULL,
  `abstrak` text DEFAULT NULL,
  `konten` longtext DEFAULT NULL,
  `isi_naskah` longtext DEFAULT NULL,
  `referensi` text DEFAULT NULL,
  `poin_keunggulan` json DEFAULT NULL,
  `jumlah_dibaca` bigint(20) UNSIGNED DEFAULT 0,
  `is_bestseller` tinyint(1) DEFAULT 0,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_art_kategori` (`kategori`),
  KEY `idx_art_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `artikel_pengetahuan` (`id`, `judul`, `judul_buku`, `slug`, `kategori`, `wilayah`, `wilayah_lampung`, `penulis`, `tanggal`, `status`, `gambar`, `gambar_sampul`, `ringkasan`, `abstrak`, `konten`, `isi_naskah`, `referensi`, `poin_keunggulan`, `jumlah_dibaca`, `is_bestseller`) VALUES
('1', 'Sejarah & Kebudayaan Lampung: Dari Sekala Brak ke Lampung Modern', 'Sejarah & Kebudayaan Lampung: Dari Sekala Brak ke Lampung Modern', 'sejarah-kebudayaan-lampung-sekala-brak', 'Sejarah', 'Seluruh Lampung', 'Seluruh Lampung', 'Admin Redaksi Ensiklopedia', '2026-01-01', 'Dipublikasi', '/images/sejarah_lampung.jpg', NULL, 'Dokumentasi komprehensif perjalanan rumpun Sekala Brak, tata adat Pepadun & Saibatin, serta transformasi sejarah Lampung.', 'Dokumentasi komprehensif perjalanan rumpun Sekala Brak, tata adat Pepadun & Saibatin, serta transformasi sejarah Lampung.', '<h1>Sejarah & Kebudayaan Lampung</h1><p>Buku ini menguraikan asal usul rumpun Sekala Brak dan perkembangan dua pilar adat Pepadun dan Saibatin.</p>', '<h1>Sejarah & Kebudayaan Lampung</h1><p>Buku ini menguraikan asal usul rumpun Sekala Brak dan perkembangan dua pilar adat Pepadun dan Saibatin.</p>', '', NULL, 1850, 0),
('10', 'Direktori Wilayah Administratif & Otonomi Lampung', 'Direktori Wilayah Administratif & Otonomi Lampung', 'direktori-wilayah-administratif-otonomi-lampung', 'Sejarah', 'Seluruh Lampung', 'Seluruh Lampung', 'Admin Redaksi Ensiklopedia', '2026-01-01', 'Dipublikasi', '/images/direktori_wilayah.jpg', NULL, 'Profil 15 Kabupaten/Kota, peta wilayah, statistik kecamatan, desa/pekon, serta komoditas unggulan daerah.', 'Profil 15 Kabupaten/Kota, peta wilayah, statistik kecamatan, desa/pekon, serta komoditas unggulan daerah.', '<h1>Direktori Wilayah Administratif Lampung</h1><p>Data geografi, demografi, potensi ekonomi, dan pembagian wilayah administrasi Lampung.</p>', '<h1>Direktori Wilayah Administratif Lampung</h1><p>Data geografi, demografi, potensi ekonomi, dan pembagian wilayah administrasi Lampung.</p>', '', NULL, 990, 0),
('11', 'Seni Musik Tradisional Gitar Tunggal & Tari Melinting', 'Seni Musik Tradisional Gitar Tunggal & Tari Melinting', 'seni-musik-tradisional-gitar-tunggal-tari-melinting', 'Sejarah', 'Seluruh Lampung', 'Seluruh Lampung', 'Admin Redaksi Ensiklopedia', '2026-01-01', 'Dipublikasi', '/images/seni_tradisi.jpg', NULL, 'Notasi instrumen Gitar Tunggal, Cangget Agung, dan struktur gerak Tari Melinting warisan Kerajaan Melinting.', 'Notasi instrumen Gitar Tunggal, Cangget Agung, dan struktur gerak Tari Melinting warisan Kerajaan Melinting.', '<h1>Seni Musik & Tari Tradisional Lampung</h1><p>Dokumentasi seni pertunjukan, petikan gitar tunggal, dan tarian sakral keraton Melinting.</p>', '<h1>Seni Musik & Tari Tradisional Lampung</h1><p>Dokumentasi seni pertunjukan, petikan gitar tunggal, dan tarian sakral keraton Melinting.</p>', '', NULL, 1430, 0),
('12', 'Perkembangan Perguruan Tinggi & Sains Lampung', 'Perkembangan Perguruan Tinggi & Sains Lampung', 'perkembangan-perguruan-tinggi-sains-lampung', 'Sejarah', 'Seluruh Lampung', 'Seluruh Lampung', 'Admin Redaksi Ensiklopedia', '2026-01-01', 'Dipublikasi', '/images/pendidikan_sains.jpg', NULL, 'Peta jalan inovasi teknologi astronomi OAIL ITERA, riset agribisnis UNILA, dan jaringan kampus Lampung.', 'Peta jalan inovasi teknologi astronomi OAIL ITERA, riset agribisnis UNILA, dan jaringan kampus Lampung.', '<h1>Perkembangan Perguruan Tinggi & Sains</h1><p>Profil riset unggulan UNILA, ITERA, UIN Raden Inten, dan fasilitas OAIL.</p>', '<h1>Perkembangan Perguruan Tinggi & Sains</h1><p>Profil riset unggulan UNILA, ITERA, UIN Raden Inten, dan fasilitas OAIL.</p>', '', NULL, 1120, 0),
('13', 'Masterplan Strategis Lampung Masa Depan 2045', 'Masterplan Strategis Lampung Masa Depan 2045', 'masterplan-strategis-lampung-masa-depan-2045', 'Sejarah', 'Seluruh Lampung', 'Seluruh Lampung', 'Admin Redaksi Ensiklopedia', '2026-01-01', 'Dipublikasi', '/images/lampung_masa_depan.jpg', NULL, 'Rencana induk Bakauheni Harbour City, pengembangan energi geothermal, pertanian presisi IoT, & AI budaya.', 'Rencana induk Bakauheni Harbour City, pengembangan energi geothermal, pertanian presisi IoT, & AI budaya.', '<h1>Masterplan Strategis Lampung Masa Depan 2045</h1><p>Visi pembangunan berkelanjutan, Bakauheni Harbour City, dan digitalisasi budaya.</p>', '<h1>Masterplan Strategis Lampung Masa Depan 2045</h1><p>Visi pembangunan berkelanjutan, Bakauheni Harbour City, dan digitalisasi budaya.</p>', '', NULL, 1670, 0),
('14', 'Laporan Statistik & Indikator Ekonomi PDRB Lampung', 'Laporan Statistik & Indikator Ekonomi PDRB Lampung', 'laporan-statistik-indikator-ekonomi-pdrb-lampung', 'Sejarah', 'Seluruh Lampung', 'Seluruh Lampung', 'Admin Redaksi Ensiklopedia', '2026-01-01', 'Dipublikasi', '/images/laporan_statistik.jpg', NULL, 'Publikasi resmi indikator makro ekonomi, angka PDRB, pertumbuhan sektor agribisnis, serta statistik ekspor impor Lampung.', 'Publikasi resmi indikator makro ekonomi, angka PDRB, pertumbuhan sektor agribisnis, serta statistik ekspor impor Lampung.', '<h1>Laporan Statistik & Indikator Ekonomi PDRB</h1><p>Data PDRB, ekspor komoditas kopi dan lada, serta struktur ekonomi agribisnis.</p>', '<h1>Laporan Statistik & Indikator Ekonomi PDRB</h1><p>Data PDRB, ekspor komoditas kopi dan lada, serta struktur ekonomi agribisnis.</p>', '', NULL, 1040, 0),
('15', 'Katalog Produk Unggulan, Kain Tapis & Oleh-Oleh Khas Lampung', 'Katalog Produk Unggulan, Kain Tapis & Oleh-Oleh Khas Lampung', 'katalog-produk-unggulan-kain-tapis-oleh-oleh', 'Sejarah', 'Seluruh Lampung', 'Seluruh Lampung', 'Admin Redaksi Ensiklopedia', '2026-01-01', 'Dipublikasi', '/images/katalog_tapis.jpg', NULL, 'Panduan komprehensif sentra kerajinan Tapis, Kopi Robusta Tanggamus/Liwa, Lada Hitam, Keripik Pisang Gang PU, dan suvenir khas Lampung.', 'Panduan komprehensif sentra kerajinan Tapis, Kopi Robusta Tanggamus/Liwa, Lada Hitam, Keripik Pisang Gang PU, dan suvenir khas Lampung.', '<h1>Katalog Produk Unggulan & Oleh-Oleh</h1><p>Sentra pengrajin Kain Tapis, kopi robusta, keripik pisang, dan suvenir khas Siger.</p>', '<h1>Katalog Produk Unggulan & Oleh-Oleh</h1><p>Sentra pengrajin Kain Tapis, kopi robusta, keripik pisang, dan suvenir khas Siger.</p>', '', NULL, 1580, 0),
('16', 'Antologi Peribahasa, Pantun & Dialek Sastra Lisan Lampung', 'Antologi Peribahasa, Pantun & Dialek Sastra Lisan Lampung', 'antologi-peribahasa-pantun-dialek-sastra-lisan', 'Sejarah', 'Seluruh Lampung', 'Seluruh Lampung', 'Admin Redaksi Ensiklopedia', '2026-01-01', 'Dipublikasi', '/images/peribahasa_pantun.jpg', NULL, 'Kumpulan peribahasa kuno (Pisaan, Pepacur), pantun adat pepadun-saibatin, dan dokumentasi ragam dialek bahasa lisan Lampung.', 'Kumpulan peribahasa kuno (Pisaan, Pepacur), pantun adat pepadun-saibatin, dan dokumentasi ragam dialek bahasa lisan Lampung.', '<h1>Antologi Peribahasa & Pantun Lampung</h1><p>Khazanah sastra lisan, ungkapan hikmah peribahasa, pantun Segata, dan istilah bahasa gaul.</p>', '<h1>Antologi Peribahasa & Pantun Lampung</h1><p>Khazanah sastra lisan, ungkapan hikmah peribahasa, pantun Segata, dan istilah bahasa gaul.</p>', '', NULL, 1390, 0),
('17', 'Tata Ritual Adat Daur Hidup: Kelahiran, Perkawinan & Kematian Lampung', 'Tata Ritual Adat Daur Hidup: Kelahiran, Perkawinan & Kematian Lampung', 'tata-ritual-adat-daur-hidup-kelahiran-perkawinan-kematian', 'Sejarah', 'Seluruh Lampung', 'Seluruh Lampung', 'Admin Redaksi Ensiklopedia', '2026-01-01', 'Dipublikasi', '/images/daur_hidup_adat.jpg', NULL, 'Panduan pelaksanaan ritual adat Manjau, Begawi Ageng perkawinan, upacara kelahiran bayi (Ngebabakh), dan tata cara kematian.', 'Panduan pelaksanaan ritual adat Manjau, Begawi Ageng perkawinan, upacara kelahiran bayi (Ngebabakh), dan tata cara kematian.', '<h1>Tata Ritual Adat Daur Hidup Lampung</h1><p>Urutan prosesi adat daur hidup manusia dari kelahiran, perkawinan Begawi, hingga selamatan kematian.</p>', '<h1>Tata Ritual Adat Daur Hidup Lampung</h1><p>Urutan prosesi adat daur hidup manusia dari kelahiran, perkawinan Begawi, hingga selamatan kematian.</p>', '', NULL, 1470, 0),
('2', 'Kamus Lengkap Bahasa Lampung Dialek A & O', 'Kamus Lengkap Bahasa Lampung Dialek A & O', 'kamus-lengkap-bahasa-lampung-dialek-a-o', 'Sejarah', 'Seluruh Lampung', 'Seluruh Lampung', 'Admin Redaksi Ensiklopedia', '2026-01-01', 'Dipublikasi', '/images/kamus_lampung.jpg', NULL, 'Perbandingan kosakata dialek Belalau (A) dan Abung (O) beserta pedoman tata penulisan Aksara Kaganga Lampung.', 'Perbandingan kosakata dialek Belalau (A) dan Abung (O) beserta pedoman tata penulisan Aksara Kaganga Lampung.', '<h1>Kamus Lengkap Bahasa Lampung</h1><p>Memuat rincian kosakata dialek Belalau (Api) dan Abung (Nyow) beserta tata bahasa dan Had Lampung.</p>', '<h1>Kamus Lengkap Bahasa Lampung</h1><p>Memuat rincian kosakata dialek Belalau (Api) dan Abung (Nyow) beserta tata bahasa dan Had Lampung.</p>', '', NULL, 1420, 0),
('3', 'Warisan Kuliner Khas Lampung: Resep & Nilai Filosofis', 'Warisan Kuliner Khas Lampung: Resep & Nilai Filosofis', 'warisan-kuliner-khas-lampung-resep-filosofis', 'Sejarah', 'Seluruh Lampung', 'Seluruh Lampung', 'Admin Redaksi Ensiklopedia', '2026-01-01', 'Dipublikasi', '/images/kuliner_lampung.jpg', NULL, 'Kajian akademik mengenai asal-usul Seruit, Gulai Taboh, Sekubal, serta tata cara Nyeruit dalam persaudaraan Lampung.', 'Kajian akademik mengenai asal-usul Seruit, Gulai Taboh, Sekubal, serta tata cara Nyeruit dalam persaudaraan Lampung.', '<h1>Warisan Kuliner Khas Lampung</h1><p>Resep dan makna antropologis di balik tradisi makan bersama Nyeruit dan masakan khas Lampung.</p>', '<h1>Warisan Kuliner Khas Lampung</h1><p>Resep dan makna antropologis di balik tradisi makan bersama Nyeruit dan masakan khas Lampung.</p>', '', NULL, 1650, 0),
('4', 'Inventarisasi Kudapan & Minuman Tradisional Lampung', 'Inventarisasi Kudapan & Minuman Tradisional Lampung', 'inventarisasi-kudapan-minuman-tradisional-lampung', 'Kudapan & Minuman', 'Provinsi Lampung', 'Provinsi Lampung', 'Prof. Admi Syarif, Ph.D.', '2026-03-01', 'Dipublikasi', '/images/kue_tat_lampung.jpg', NULL, 'Kajian komprehensif inventarisasi resep autentik, bahan alami, serta nilai sejarah dan filosofis kudapan kue adat dan minuman khas Lampung sesuai dengan buku referensi resmi karya Prof. Admi Syarif, Ph.D.', 'Kajian komprehensif inventarisasi resep autentik, bahan alami, serta nilai sejarah dan filosofis kudapan kue adat dan minuman khas Lampung sesuai dengan buku referensi resmi karya Prof. Admi Syarif, Ph.D.', 'Buku Referensi Resmi: Inventarisasi Kudapan & Minuman Tradisional Lampung
Penulis: Prof. Admi Syarif, Ph.D.
Penerbit: Prof. Admi Syarif, Ph.D. Press & Universitas Lampung (UNILA)
Tahun Publikasi: 2026
Kategori Pustaka: Kudapan Kue dan Minuman Khas Lampung
Status Pustaka: Buku Referensi Resmi Terverifikasi di Perpustakaan Digital Ensiklopedia

RINGKASAN & LATAR BELAKANG PENELITIAN BUKU:
Buku \"Inventarisasi Kudapan & Minuman Tradisional Lampung\" merupakan karya akademik dan kultural komprehensif yang disusun oleh Prof. Admi Syarif, Ph.D. Buku ini mendokumentasikan secara ilmiah kekayaan gastronomi manis dan minuman khas masyarakat adat Lampung (Pepadun dan Saibatin), mencakup formula resep autentik, teknik pembuatan tradisional, nilai filosofis, serta panduan preservasi di era modern.', 'Buku Referensi Resmi: Inventarisasi Kudapan & Minuman Tradisional Lampung
Penulis: Prof. Admi Syarif, Ph.D.
Penerbit: Prof. Admi Syarif, Ph.D. Press & Universitas Lampung (UNILA)
Tahun Publikasi: 2026
Kategori Pustaka: Kudapan Kue dan Minuman Khas Lampung
Status Pustaka: Buku Referensi Resmi Terverifikasi di Perpustakaan Digital Ensiklopedia

RINGKASAN & LATAR BELAKANG PENELITIAN BUKU:
Buku \"Inventarisasi Kudapan & Minuman Tradisional Lampung\" merupakan karya akademik dan kultural komprehensif yang disusun oleh Prof. Admi Syarif, Ph.D. Buku ini mendokumentasikan secara ilmiah kekayaan gastronomi manis dan minuman khas masyarakat adat Lampung (Pepadun dan Saibatin), mencakup formula resep autentik, teknik pembuatan tradisional, nilai filosofis, serta panduan preservasi di era modern.', 'Buku Referensi Digital: \"Inventarisasi Kudapan & Minuman Tradisional Lampung\" (2026), karya Prof. Admi Syarif, Ph.D.', NULL, 1510, 0),
('5', 'Etnografi Masyarakat Adat Pepadun & Saibatin Lampung', 'Etnografi Masyarakat Adat Pepadun & Saibatin Lampung', 'etnografi-masyarakat-adat-pepadun-saibatin', 'Sejarah', 'Seluruh Lampung', 'Seluruh Lampung', 'Admin Redaksi Ensiklopedia', '2026-01-01', 'Dipublikasi', '/images/etnografi_lampung.jpg', NULL, 'Studi mendalam tata kelola adat, sistem kepemimpinan pepadun (Begawi), serta hierarki keadatana Saibatin.', 'Studi mendalam tata kelola adat, sistem kepemimpinan pepadun (Begawi), serta hierarki keadatana Saibatin.', '<h1>Etnografi Masyarakat Adat Pepadun & Saibatin</h1><p>Membedah struktur sosial adat istiadat, gelar adat (Adok), upacara Begawi Cakak Pepadun, dan tenun Kain Tapis.</p>', '<h1>Etnografi Masyarakat Adat Pepadun & Saibatin</h1><p>Membedah struktur sosial adat istiadat, gelar adat (Adok), upacara Begawi Cakak Pepadun, dan tenun Kain Tapis.</p>', '', NULL, 1980, 0),
('6', 'Biografi Pahlawan Nasional Radin Inten II (1834-1856)', 'Biografi Pahlawan Nasional Radin Inten II (1834-1856)', 'biografi-pahlawan-nasional-radin-inten-ii', 'Sejarah', 'Seluruh Lampung', 'Seluruh Lampung', 'Admin Redaksi Ensiklopedia', '2026-01-01', 'Dipublikasi', '/images/radin_intan.jpg', NULL, 'Rekaman sejarah perlawanan Benteng Cempaka Radin Inten II melawan agresi kolonial Belanda di Lampung Selatan.', 'Rekaman sejarah perlawanan Benteng Cempaka Radin Inten II melawan agresi kolonial Belanda di Lampung Selatan.', '<h1>Biografi Pahlawan Nasional Radin Inten II</h1><p>Ulasan taktik perang benteng di lereng Gunung Rajabasa dan perjuangan Radin Inten II.</p>', '<h1>Biografi Pahlawan Nasional Radin Inten II</h1><p>Ulasan taktik perang benteng di lereng Gunung Rajabasa dan perjuangan Radin Inten II.</p>', '', NULL, 2100, 0),
('7', 'Atlas Wisata Bahari & Geowisata Lampung', 'Atlas Wisata Bahari & Geowisata Lampung', 'atlas-wisata-bahari-geowisata-lampung', 'Sejarah', 'Seluruh Lampung', 'Seluruh Lampung', 'Admin Redaksi Ensiklopedia', '2026-01-01', 'Dipublikasi', '/images/atlas_wisata.jpg', NULL, 'Panduan destinasi unggulan Pahawang, Gigi Hiu, Teluk Kiluan, Tanjung Setia Krui, serta rute geowisata Krakatau.', 'Panduan destinasi unggulan Pahawang, Gigi Hiu, Teluk Kiluan, Tanjung Setia Krui, serta rute geowisata Krakatau.', '<h1>Atlas Wisata Bahari & Geowisata Lampung</h1><p>Panduan lengkap geowisata dan ekowisata bahari kelas dunia di Provinsi Lampung.</p>', '<h1>Atlas Wisata Bahari & Geowisata Lampung</h1><p>Panduan lengkap geowisata dan ekowisata bahari kelas dunia di Provinsi Lampung.</p>', '', NULL, 1350, 0),
('8', 'Konservasi Taman Nasional Way Kambas & Ekosistem Hutan', 'Konservasi Taman Nasional Way Kambas & Ekosistem Hutan', 'konservasi-taman-nasional-way-kambas', 'Sejarah', 'Seluruh Lampung', 'Seluruh Lampung', 'Admin Redaksi Ensiklopedia', '2026-01-01', 'Dipublikasi', '/images/way_kambas.jpg', NULL, 'Riset perlindungan habitat Gajah & Badak Sumatra, keanekaragaman hayati rawa air tawar, dan restorasi hutan.', 'Riset perlindungan habitat Gajah & Badak Sumatra, keanekaragaman hayati rawa air tawar, dan restorasi hutan.', '<h1>Konservasi Taman Nasional Way Kambas</h1><p>Kajian perlindungan fauna langka endemik Sumatra dan ekosistem hutan rawa.</p>', '<h1>Konservasi Taman Nasional Way Kambas</h1><p>Kajian perlindungan fauna langka endemik Sumatra dan ekosistem hutan rawa.</p>', '', NULL, 1180, 0),
('9', 'Katalog Cagar Budaya & Situs Megalitikum Lampung', 'Katalog Cagar Budaya & Situs Megalitikum Lampung', 'katalog-cagar-budaya-situs-megalitikum-lampung', 'Sejarah', 'Seluruh Lampung', 'Seluruh Lampung', 'Admin Redaksi Ensiklopedia', '2026-01-01', 'Dipublikasi', '/images/cagar_budaya.jpg', NULL, 'Dokumentasi Situs Pugung Raharjo, Batu Brak Liwa, Prasasti Palas Pasemah, dan Arsitektur Nuwo Sesat.', 'Dokumentasi Situs Pugung Raharjo, Batu Brak Liwa, Prasasti Palas Pasemah, dan Arsitektur Nuwo Sesat.', '<h1>Katalog Cagar Budaya & Situs Megalitikum</h1><p>Inventarisasi arkeologi situs purbakala megalitikum dan arsitektur kuno Lampung.</p>', '<h1>Katalog Cagar Budaya & Situs Megalitikum</h1><p>Inventarisasi arkeologi situs purbakala megalitikum dan arsitektur kuno Lampung.</p>', '', NULL, 1290, 0),
('sej-1', 'Pemukiman Purba & Kebudayaan Megalitikum', 'Pemukiman Purba & Kebudayaan Megalitikum', 'pemukiman-purba-kebudayaan-megalitikum', 'Sejarah', 'Lampung Timur', 'Lampung Timur', 'Tim Sejarah & Budaya Lampung', 'Sebelum Abad ke-7', 'Dipublikasi', '/images/pugung_raharjo_1786981706314.png', NULL, 'Jejak peradaban manusia purba di Lampung dapat ditemukan di Situs Purbakala Pugung Raharjo, Lampung Timur, yang menampilkan menhir, dolmen, dan punden berundak.', 'Jejak peradaban manusia purba di Lampung dapat ditemukan di Situs Purbakala Pugung Raharjo, Lampung Timur, yang menampilkan menhir, dolmen, dan punden berundak.', 'Kabupaten Lampung Timur menyimpan bukti kuat keberadaan komunitas megalitikum yang berkebangsaan maritim dan agraris. Penemuan kapak batu, manik-manik kuno, dan susunan benteng tanah ganda membuktikan bahwa Lampung telah mendiami pos penting jalur perdagangan laut nusantara barat sejak era prasejarah.', 'Kabupaten Lampung Timur menyimpan bukti kuat keberadaan komunitas megalitikum yang berkebangsaan maritim dan agraris. Penemuan kapak batu, manik-manik kuno, dan susunan benteng tanah ganda membuktikan bahwa Lampung telah mendiami pos penting jalur perdagangan laut nusantara barat sejak era prasejarah.', 'Dinas Kebudayaan & Pariwisata Provinsi Lampung', NULL, 0, 0),
('sej-2', 'Kerajaan Sekala Brak & Tulang Bawang', 'Kerajaan Sekala Brak & Tulang Bawang', 'kerajaan-sekala-brak-tulang-bawang', 'Sejarah', 'Lampung Barat & Tulang Bawang', 'Lampung Barat & Tulang Bawang', 'Tim Sejarah & Budaya Lampung', 'Abad 7 - 16 M', 'Dipublikasi', '/images/sekala_brak_1786982171982.png', NULL, 'Kerajaan Sekala Brak di lereng Gunung Pesagi merupakan asal muasal nenek moyang suku Lampung, bersanding dengan kemasyhuran Kerajaan Tulang Bawang.', 'Kerajaan Sekala Brak di lereng Gunung Pesagi merupakan asal muasal nenek moyang suku Lampung, bersanding dengan kemasyhuran Kerajaan Tulang Bawang.', 'Sekala Brak mekar menjadi pusat kebudayaan Lampung dengan pembagian 4 Buay (Kepaksian): Buay Bejalan Diway, Buay Pernong, Buay Nyerupa, dan Buay Belunguh. Dari rumpun Sekala Brak inilah terpancar dua sistem tata adat besar Lampung yaitu Pepadun dan Saibatin yang menjunjung tinggi falsafah Piil Pesenggiri.', 'Sekala Brak mekar menjadi pusat kebudayaan Lampung dengan pembagian 4 Buay (Kepaksian): Buay Bejalan Diway, Buay Pernong, Buay Nyerupa, dan Buay Belunguh. Dari rumpun Sekala Brak inilah terpancar dua sistem tata adat besar Lampung yaitu Pepadun dan Saibatin yang menjunjung tinggi falsafah Piil Pesenggiri.', 'Dinas Kebudayaan & Pariwisata Provinsi Lampung', NULL, 0, 0),
('sej-3', 'Perlawanan Radin Inten II & Perdagangan Lada', 'Perlawanan Radin Inten II & Perdagangan Lada', 'perlawanan-radin-inten-ii-perdagangan-lada', 'Sejarah', 'Lampung Selatan', 'Lampung Selatan', 'Tim Sejarah & Budaya Lampung', '1800 - 1942', 'Dipublikasi', '/images/raden_intan_ii_portrait_1788246925042.jpg', NULL, 'Pemerintah Kolonial Belanda tergiur emas hijau (lada hitam Lampung), memicu perang berkepanjangan pimpinan Pahlawan Nasional Radin Inten II.', 'Pemerintah Kolonial Belanda tergiur emas hijau (lada hitam Lampung), memicu perang berkepanjangan pimpinan Pahlawan Nasional Radin Inten II.', 'Lada Hitam Lampung (Black Gold) menjadi magnet komoditas global. Radin Inten II memimpin benteng perang di Gunung Rajabasa menentang penjajahan VOC & Belanda hingga titik darah penghabisan pada tahun 1856 dalam usia sangat muda 22 tahun.', 'Lada Hitam Lampung (Black Gold) menjadi magnet komoditas global. Radin Inten II memimpin benteng perang di Gunung Rajabasa menentang penjajahan VOC & Belanda hingga titik darah penghabisan pada tahun 1856 dalam usia sangat muda 22 tahun.', 'Dinas Kebudayaan & Pariwisata Provinsi Lampung', NULL, 0, 0),
('sej-4', 'Pendudukan Jepang & Agresi Militer', 'Pendudukan Jepang & Agresi Militer', 'pendudukan-jepang-agresi-militer', 'Sejarah', 'Bandar Lampung & Lampung Utara', 'Bandar Lampung & Lampung Utara', 'Tim Sejarah & Budaya Lampung', '1942 - 1949', 'Dipublikasi', '/images/nuwo_sesat_1786982237672.png', NULL, 'Rakyat Lampung aktif membakar semangat gerilya melalui Laskar Payan Kurung dan barisan pemuda mempertahankan kemerdekaan RI.', 'Rakyat Lampung aktif membakar semangat gerilya melalui Laskar Payan Kurung dan barisan pemuda mempertahankan kemerdekaan RI.', 'Selama masa kependudukan Jepang dan Agresi Militer Belanda, wilayah Tanjungkarang-Telukbetung dan Kotabumi menjadi ajang pertempuran sengit. Tokoh pejuang Lampung bahu membahu dengan tentara nasional menjaga kedaulatan Sumatra Selatan bagian selatan.', 'Selama masa kependudukan Jepang dan Agresi Militer Belanda, wilayah Tanjungkarang-Telukbetung dan Kotabumi menjadi ajang pertempuran sengit. Tokoh pejuang Lampung bahu membahu dengan tentara nasional menjaga kedaulatan Sumatra Selatan bagian selatan.', 'Dinas Kebudayaan & Pariwisata Provinsi Lampung', NULL, 0, 0),
('sej-5', 'Kelahiran Provinsi Lampung', 'Kelahiran Provinsi Lampung', 'kelahiran-provinsi-lampung', 'Sejarah', 'Provinsi Lampung', 'Provinsi Lampung', 'Tim Sejarah & Budaya Lampung', '18 Maret 1964', 'Dipublikasi', '/images/siger_lampung.png', NULL, 'Lampung resmi mekar menjadi Provinsi mandiri terpisah dari Sumatra Selatan berdasarkan Perpu No. 3 Tahun 1964.', 'Lampung resmi mekar menjadi Provinsi mandiri terpisah dari Sumatra Selatan berdasarkan Perpu No. 3 Tahun 1964.', 'Perjuangan para tokoh adat dan pemerintahan Lampung membuahkan hasil dengan berdirinya Provinsi Lampung beribu kota di Tanjungkarang-Telukbetung (sekarang Kota Bandar Lampung). Kusno Danupoyo dilantik sebagai Gubernur Lampung pertama.', 'Perjuangan para tokoh adat dan pemerintahan Lampung membuahkan hasil dengan berdirinya Provinsi Lampung beribu kota di Tanjungkarang-Telukbetung (sekarang Kota Bandar Lampung). Kusno Danupoyo dilantik sebagai Gubernur Lampung pertama.', 'Dinas Kebudayaan & Pariwisata Provinsi Lampung', NULL, 0, 0),
('sej-6', 'Era Otonomi & Pintu Gerbang Sumatra', 'Era Otonomi & Pintu Gerbang Sumatra', 'era-otonomi-pintu-gerbang-sumatra', 'Sejarah', 'Seluruh Provinsi', 'Seluruh Provinsi', 'Tim Sejarah & Budaya Lampung', '2000 - Sekarang', 'Dipublikasi', '/images/bandar_lampung_city_1786982645922.png', NULL, 'Pembangunan Jalan Tol Trans Sumatra (JTTS), Dermaga Eksekutif Bakauheni, dan pertumbuhan ekonomi berbasis pertanian dan pariwisata.', 'Pembangunan Jalan Tol Trans Sumatra (JTTS), Dermaga Eksekutif Bakauheni, dan pertumbuhan ekonomi berbasis pertanian dan pariwisata.', 'Lampung menegaskan posisinya sebagai koridor konektivitas utama Jawa-Sumatra dengan kemajuan pesat di bidang agribisnis, pendidikan tinggi (ITERA & UNILA), pariwisata bahari Pahawang & Kiluan, serta proyek strategis Bakauheni Harbour City.', 'Lampung menegaskan posisinya sebagai koridor konektivitas utama Jawa-Sumatra dengan kemajuan pesat di bidang agribisnis, pendidikan tinggi (ITERA & UNILA), pariwisata bahari Pahawang & Kiluan, serta proyek strategis Bakauheni Harbour City.', 'Dinas Kebudayaan & Pariwisata Provinsi Lampung', NULL, 0, 0),
('seni-1', 'Tari Sigeh Penguten (Tari Sembah)', 'Tari Sigeh Penguten (Tari Sembah)', 'tari-sigeh-penguten-tari-sembah-', 'Seni & Tradisi', 'Seluruh Provinsi Lampung', 'Seluruh Provinsi Lampung', 'Sanggar Adat & Komunitas Seni Lampung', '2026-02-01', 'Dipublikasi', '/images/tari_sigeh_penguten.png', NULL, 'Tarian sakral penyambutan tamu agung khas Lampung yang melambangkan penghormatan dan kehangatan tata krama Nemui Nyimah.', 'Tarian sakral penyambutan tamu agung khas Lampung yang melambangkan penghormatan dan kehangatan tata krama Nemui Nyimah.', 'Tari Sigeh Penguten adalah perpaduan ragam gerak tari dari rumpun Pepadun dan Saibatin. Penari mengenakan busana agung adat lengkap bertahtakan Mahkota Siger di kepala, membawa Tepak (kotak sirih emas). Pada bagian puncak tarian, para penari mempersembahkan sekapur sirih kepada tamu kehormatan sebagai tanda penyambutan resmi dan persaudaraan.', 'Tari Sigeh Penguten adalah perpaduan ragam gerak tari dari rumpun Pepadun dan Saibatin. Penari mengenakan busana agung adat lengkap bertahtakan Mahkota Siger di kepala, membawa Tepak (kotak sirih emas). Pada bagian puncak tarian, para penari mempersembahkan sekapur sirih kepada tamu kehormatan sebagai tanda penyambutan resmi dan persaudaraan.', 'Katalog Warisan Budaya Takbenda (WBTb)', NULL, 0, 0),
('seni-2', 'Gamolan Pekhing (Gamolan Cetik)', 'Gamolan Pekhing (Gamolan Cetik)', 'gamolan-pekhing-gamolan-cetik-', 'Seni & Tradisi', 'Lampung Barat & Pesisir Barat', 'Lampung Barat & Pesisir Barat', 'Sanggar Adat & Komunitas Seni Lampung', '2026-02-01', 'Dipublikasi', '/images/gamolan_pekhing.png', NULL, 'Alat musik pukul bambu purba khas Lampung Barat yang diakui sebagai Warisan Budaya Takbenda (WBTb) Indonesia.', 'Alat musik pukul bambu purba khas Lampung Barat yang diakui sebagai Warisan Budaya Takbenda (WBTb) Indonesia.', 'Gamolan Pekhing adalah instrumen musik bambu purba yang diperkirakan berkembang sejak zaman Kerajaan Sekala Brak dan mendahului gamelan perunggu di Jawa. Terdiri dari 7 bilah bambu betung yang diikat rapat di atas selokah kayu resonator. Dimainkan dengan dua pemukul kayu berlapis karet untuk menghasilkan nada pentatonis khas nada 1, 2, 3, 5, 6, 7.', 'Gamolan Pekhing adalah instrumen musik bambu purba yang diperkirakan berkembang sejak zaman Kerajaan Sekala Brak dan mendahului gamelan perunggu di Jawa. Terdiri dari 7 bilah bambu betung yang diikat rapat di atas selokah kayu resonator. Dimainkan dengan dua pemukul kayu berlapis karet untuk menghasilkan nada pentatonis khas nada 1, 2, 3, 5, 6, 7.', 'Katalog Warisan Budaya Takbenda (WBTb)', NULL, 0, 0),
('seni-3', 'Tari Melinting (Klasik Istana)', 'Tari Melinting (Klasik Istana)', 'tari-melinting-klasik-istana-', 'Seni & Tradisi', 'Labuhan Maringgai, Lampung Timur', 'Labuhan Maringgai, Lampung Timur', 'Sanggar Adat & Komunitas Seni Lampung', '2026-02-01', 'Dipublikasi', '/images/tari_melinting.jpg', NULL, 'Tari istana klasik keraton Melinting yang diciptakan oleh Ratu Melinting pada abad ke-16 di Lampung Timur.', 'Tari istana klasik keraton Melinting yang diciptakan oleh Ratu Melinting pada abad ke-16 di Lampung Timur.', 'Tari Melinting diciptakan oleh Penembahan Mas Ratu Melinting (Raja Kerajaan Melinting) untuk ritual istana. Pembawaan tarian ini memadukan gerakan linsei, babar kipas, dan melompat anggun yang dibawakan oleh bujang-gadis istana dengan properti kipas lipat berwarna-warni.', 'Tari Melinting diciptakan oleh Penembahan Mas Ratu Melinting (Raja Kerajaan Melinting) untuk ritual istana. Pembawaan tarian ini memadukan gerakan linsei, babar kipas, dan melompat anggun yang dibawakan oleh bujang-gadis istana dengan properti kipas lipat berwarna-warni.', 'Katalog Warisan Budaya Takbenda (WBTb)', NULL, 0, 0),
('seni-4', 'Pesta Sekura & Seni Topeng Sekura', 'Pesta Sekura & Seni Topeng Sekura', 'pesta-sekura-seni-topeng-sekura', 'Seni & Tradisi', 'Liwa, Lampung Barat & Pesisir Barat', 'Liwa, Lampung Barat & Pesisir Barat', 'Sanggar Adat & Komunitas Seni Lampung', '2026-02-01', 'Dipublikasi', '/images/pesta_sekura.png', NULL, 'Tradisi Pesta Topeng kayu Sekura khas masyarakat Saibatin Pesisir Barat saat merayakan Hari Raya Idul Fitri.', 'Tradisi Pesta Topeng kayu Sekura khas masyarakat Saibatin Pesisir Barat saat merayakan Hari Raya Idul Fitri.', 'Sekura adalah tradisi pesta topeng rakyat paling spektakuler di Pesisir Barat dan Liwa. Warga mengenakan topeng kayu tradisional (Sekura Betik/Karakter Halus & Sekura Kamak/Karakter Lucu) berbaju rumbai kain warna-warni. Berkeliling dari pekon (desa) ke pekon lain untuk bersilaturahmi, atraksi panjat pinang, dan bersendau gurau.', 'Sekura adalah tradisi pesta topeng rakyat paling spektakuler di Pesisir Barat dan Liwa. Warga mengenakan topeng kayu tradisional (Sekura Betik/Karakter Halus & Sekura Kamak/Karakter Lucu) berbaju rumbai kain warna-warni. Berkeliling dari pekon (desa) ke pekon lain untuk bersilaturahmi, atraksi panjat pinang, dan bersendau gurau.', 'Katalog Warisan Budaya Takbenda (WBTb)', NULL, 0, 0),
('seni-5', 'Tari Cangget (Ritual Begawi Pepadun)', 'Tari Cangget (Ritual Begawi Pepadun)', 'tari-cangget-ritual-begawi-pepadun-', 'Seni & Tradisi', 'Kotabumi, Abung, Tulang Bawang, Central Lampung', 'Kotabumi, Abung, Tulang Bawang, Central Lampung', 'Sanggar Adat & Komunitas Seni Lampung', '2026-02-01', 'Dipublikasi', '/images/tari_cangget.png', NULL, 'Tarian ritual sakral pemuda-pemudi adat Pepadun saat pelaksanaaan upacara Begawi Cakak Pepadun.', 'Tarian ritual sakral pemuda-pemudi adat Pepadun saat pelaksanaaan upacara Begawi Cakak Pepadun.', 'Tari Cangget adalah tarian sakral tua yang ditarikan di Balai Nuwo Sesat. Berfungsi sebagai media pertemuan dan perkenalan adat bagi Muli (gadis) dan Menganai (bujang) dari berbagai Buay/Marga. Ragam jenis Cangget meliputi Cangget Ngettir, Cangget Bakha, dan Cangget Agung saat pemberian gelar Sutan.', 'Tari Cangget adalah tarian sakral tua yang ditarikan di Balai Nuwo Sesat. Berfungsi sebagai media pertemuan dan perkenalan adat bagi Muli (gadis) dan Menganai (bujang) dari berbagai Buay/Marga. Ragam jenis Cangget meliputi Cangget Ngettir, Cangget Bakha, dan Cangget Agung saat pemberian gelar Sutan.', 'Katalog Warisan Budaya Takbenda (WBTb)', NULL, 0, 0),
('tentang-1', 'Profil Umum & Identitas Provinsi Lampung', 'Profil Umum & Identitas Provinsi Lampung', 'profil-umum-identitas-provinsi-lampung', 'Tentang Lampung', 'Provinsi Lampung (15 Kabupaten/Kota)', 'Provinsi Lampung (15 Kabupaten/Kota)', 'Pemerintah Provinsi Lampung', '2026-01-01', 'Dipublikasi', '/images/siger_lampung.png', NULL, 'Gambaran umum Provinsi Lampung sebagai pintu gerbang Pulau Sumatra dengan semboyan resmi Sang Bumi Ruwa Jurai.', 'Gambaran umum Provinsi Lampung sebagai pintu gerbang Pulau Sumatra dengan semboyan resmi Sang Bumi Ruwa Jurai.', 'Provinsi Lampung resmi berdiri pada tanggal 18 Maret 1964 berdasarkan Peraturan Pemerintah Pengganti Undang-Undang Nomor 3 Tahun 1964 (UU No. 14 Tahun 1964). Beribu kota di Bandar Lampung, wilayah ini membentang di ujung paling selatan Pulau Sumatra dan berfungsi sebagai poros utama penghubung antar-pulau Jawa dan Sumatra.

Semboyan resmi Provinsi Lampung adalah \"Sang Bumi Ruwa Jurai\" yang berasal dari bahasa Lampung, bermakna \"Satu Rumah/Bumi yang Dihuni oleh Dua Jurai/Garis Keturunan Utama\" (Adat Saibatin di pesisir dan Adat Pepadun di pedalaman), sekaligus mencerminkan keterbukaan dan keharmonisan sosial warga pendatang yang hidup berdampingan secara damai.', 'Provinsi Lampung resmi berdiri pada tanggal 18 Maret 1964 berdasarkan Peraturan Pemerintah Pengganti Undang-Undang Nomor 3 Tahun 1964 (UU No. 14 Tahun 1964). Beribu kota di Bandar Lampung, wilayah ini membentang di ujung paling selatan Pulau Sumatra dan berfungsi sebagai poros utama penghubung antar-pulau Jawa dan Sumatra.

Semboyan resmi Provinsi Lampung adalah \"Sang Bumi Ruwa Jurai\" yang berasal dari bahasa Lampung, bermakna \"Satu Rumah/Bumi yang Dihuni oleh Dua Jurai/Garis Keturunan Utama\" (Adat Saibatin di pesisir dan Adat Pepadun di pedalaman), sekaligus mencerminkan keterbukaan dan keharmonisan sosial warga pendatang yang hidup berdampingan secara damai.', 'Buku Profil Daerah Sang Bumi Ruwa Jurai', NULL, 0, 0),
('tentang-2', 'Kondisi Geografis, Bentang Alam & Geowisata', 'Kondisi Geografis, Bentang Alam & Geowisata', 'kondisi-geografis-bentang-alam-geowisata', 'Tentang Lampung', 'Pesisir Selat Sunda, Bukit Barisan & Samudra Hindia', 'Pesisir Selat Sunda, Bukit Barisan & Samudra Hindia', 'Pemerintah Provinsi Lampung', '2026-01-01', 'Dipublikasi', '/images/krakatau_volcano_1786982403736.png', NULL, 'Letak strategis Lampung di Selat Sunda dengan topografi unik pegunungan Bukit Barisan, pesisir pantai, dan gunung api Krakatau.', 'Letak strategis Lampung di Selat Sunda dengan topografi unik pegunungan Bukit Barisan, pesisir pantai, dan gunung api Krakatau.', 'Secara geografis, Lampung memiliki luas wilayah daratan mencapai ±35.376 km² yang diapit oleh Samudra Hindia di sebelah barat, Selat Sunda di sebelah selatan, Laut Jawa di sebelah timur, serta berbatasan langsung dengan Provinsi Sumatra Selatan dan Bengkulu di sebelah utara.

Bentang alam Lampung sangat beragam, mulai dari gugusan Pegunungan Bukit Barisan Selatan yang hijau, puncak Gunung Pesagi (2.262 mdpl), danau Ranau di dataran tinggi, hingga alur sungai-sungai besar (Way Tulang Bawang, Way Seputih, Way Sekampung) yang menyuburkan lahan pertanian. Di perairan Selat Sunda berdiri kompleks gunung api vulkanik Krakatau yang tersohor di dunia.', 'Secara geografis, Lampung memiliki luas wilayah daratan mencapai ±35.376 km² yang diapit oleh Samudra Hindia di sebelah barat, Selat Sunda di sebelah selatan, Laut Jawa di sebelah timur, serta berbatasan langsung dengan Provinsi Sumatra Selatan dan Bengkulu di sebelah utara.

Bentang alam Lampung sangat beragam, mulai dari gugusan Pegunungan Bukit Barisan Selatan yang hijau, puncak Gunung Pesagi (2.262 mdpl), danau Ranau di dataran tinggi, hingga alur sungai-sungai besar (Way Tulang Bawang, Way Seputih, Way Sekampung) yang menyuburkan lahan pertanian. Di perairan Selat Sunda berdiri kompleks gunung api vulkanik Krakatau yang tersohor di dunia.', 'Buku Profil Daerah Sang Bumi Ruwa Jurai', NULL, 0, 0),
('tentang-3', 'Demografi, Kemajemukan & Akulturasi Etnis', 'Demografi, Kemajemukan & Akulturasi Etnis', 'demografi-kemajemukan-akulturasi-etnis', 'Tentang Lampung', '13 Kabupaten & 2 Kota Otonom', '13 Kabupaten & 2 Kota Otonom', 'Pemerintah Provinsi Lampung', '2026-01-01', 'Dipublikasi', '/images/bandar_lampung_city_1786982645922.png', NULL, 'Kepadatan penduduk Lampung mencapai ~9 juta jiwa dengan kemajemukan etnis dan tradisi gotong royong yang harmonis.', 'Kepadatan penduduk Lampung mencapai ~9 juta jiwa dengan kemajemukan etnis dan tradisi gotong royong yang harmonis.', 'Berdasarkan data BPS terbaru, jumlah penduduk Provinsi Lampung mencapai sekitar 9,00 juta jiwa. Masyarakat Lampung dikenal sangat majemuk dan toleran. Suku asli Lampung (ulun Lampung) berasal dari rumpun keturunan purba Sekala Brak yang terbagi dalam masyarakat adat Saibatin dan Pepadun.

Sejak dimulainya program kolonisasi transmigrasi pertama pada tahun 1935 di Bagelen (Metro) hingga era modern, Lampung berkembang menjadi miniatur Indonesia tempat berbaurnya warga suku Jawa, Sunda, Bali, Minang, Semendo, dan Batak. Kemajemukan ini diikat erat oleh nilai Nengah Nyappur (inklusif bergaul) dan Sakai Sambayan (gotong royong).', 'Berdasarkan data BPS terbaru, jumlah penduduk Provinsi Lampung mencapai sekitar 9,00 juta jiwa. Masyarakat Lampung dikenal sangat majemuk dan toleran. Suku asli Lampung (ulun Lampung) berasal dari rumpun keturunan purba Sekala Brak yang terbagi dalam masyarakat adat Saibatin dan Pepadun.

Sejak dimulainya program kolonisasi transmigrasi pertama pada tahun 1935 di Bagelen (Metro) hingga era modern, Lampung berkembang menjadi miniatur Indonesia tempat berbaurnya warga suku Jawa, Sunda, Bali, Minang, Semendo, dan Batak. Kemajemukan ini diikat erat oleh nilai Nengah Nyappur (inklusif bergaul) dan Sakai Sambayan (gotong royong).', 'Buku Profil Daerah Sang Bumi Ruwa Jurai', NULL, 0, 0),
('tentang-4', 'Dua Pilar Kebudayaan Adat: Saibatin & Pepadun', 'Dua Pilar Kebudayaan Adat: Saibatin & Pepadun', 'dua-pilar-kebudayaan-adat-saibatin-pepadun', 'Tentang Lampung', 'Pesisir (Saibatin) & Pedalaman (Pepadun)', 'Pesisir (Saibatin) & Pedalaman (Pepadun)', 'Pemerintah Provinsi Lampung', '2026-01-01', 'Dipublikasi', '/images/sekala_brak_1786982171982.png', NULL, 'Struktur adat aristokratis Saibatin di wilayah pesisir bersanding harmonis dengan adat demokratis Pepadun di pedalaman.', 'Struktur adat aristokratis Saibatin di wilayah pesisir bersanding harmonis dengan adat demokratis Pepadun di pedalaman.', 'Kebudayaan asli suku Lampung ditopang oleh dua pilar struktur keadatan utama:

1. Adat Saibatin (Pesisir):
Menganut sistem kepemimpinan aristokratis patrilineal di mana gelar pimpinan adat diwariskan secara lurus murni kepada anak laki-laki tertua (Sultan/Pangeran/Pun). Memiliki ciri khas mahkota Siger bertanduk 7 lekuk.

2. Adat Pepadun (Pedalaman):
Menganut sistem kepemimpinan demokratis terbuka di mana gelar adat tinggi (Sutan, Pengiran) dapat diraih melalui karya, kontribusi sosial, musyawarah para Penyimbang, dan ritual upacara Begawi Cakak Pepadun. Memiliki ciri khas mahkota Siger bertanduk 9 lekuk (Abung Siwo Mego).', 'Kebudayaan asli suku Lampung ditopang oleh dua pilar struktur keadatan utama:

1. Adat Saibatin (Pesisir):
Menganut sistem kepemimpinan aristokratis patrilineal di mana gelar pimpinan adat diwariskan secara lurus murni kepada anak laki-laki tertua (Sultan/Pangeran/Pun). Memiliki ciri khas mahkota Siger bertanduk 7 lekuk.

2. Adat Pepadun (Pedalaman):
Menganut sistem kepemimpinan demokratis terbuka di mana gelar adat tinggi (Sutan, Pengiran) dapat diraih melalui karya, kontribusi sosial, musyawarah para Penyimbang, dan ritual upacara Begawi Cakak Pepadun. Memiliki ciri khas mahkota Siger bertanduk 9 lekuk (Abung Siwo Mego).', 'Buku Profil Daerah Sang Bumi Ruwa Jurai', NULL, 0, 0),
('tentang-5', 'Etos Moralitas & Falsafah Hidup Piil Pesenggiri', 'Etos Moralitas & Falsafah Hidup Piil Pesenggiri', 'etos-moralitas-falsafah-hidup-piil-pesenggiri', 'Tentang Lampung', 'Seluruh Wilayah Provinsi Lampung', 'Seluruh Wilayah Provinsi Lampung', 'Pemerintah Provinsi Lampung', '2026-01-01', 'Dipublikasi', '/images/piil_pesenggiri_monument.png', NULL, 'Empat pilar pedoman etika moralitas, harga diri, dan keramahtamahan warga Lampung dalam kehidupan sosial.', 'Empat pilar pedoman etika moralitas, harga diri, dan keramahtamahan warga Lampung dalam kehidupan sosial.', 'Piil Pesenggiri adalah nilai etika moralitas tertinggi masyarakat Lampung yang menegaskan kehormatan, martabat, dan harga diri. Piil Pesenggiri ditopang oleh 4 pilar tingkah laku sosial utama:

1. Juluk Adok: Menjaga kehormatan nama baik sesuai gelar adat yang disandang.
2. Nemui Nyimah: Murah hati, ramah tamah, dan santun dalam menyambut serta melayani tamu tanpa membeda-bedakan golongan.
3. Nengah Nyappur: Keterbukaan sosial, toleransi, berwawasan luas, serta aktif dalam pergaulan bermasyarakat.
4. Sakai Sambayan: Prinsip gotong royong, tolong-menolong, dan solidaritas sosial tanpa pamrih.', 'Piil Pesenggiri adalah nilai etika moralitas tertinggi masyarakat Lampung yang menegaskan kehormatan, martabat, dan harga diri. Piil Pesenggiri ditopang oleh 4 pilar tingkah laku sosial utama:

1. Juluk Adok: Menjaga kehormatan nama baik sesuai gelar adat yang disandang.
2. Nemui Nyimah: Murah hati, ramah tamah, dan santun dalam menyambut serta melayani tamu tanpa membeda-bedakan golongan.
3. Nengah Nyappur: Keterbukaan sosial, toleransi, berwawasan luas, serta aktif dalam pergaulan bermasyarakat.
4. Sakai Sambayan: Prinsip gotong royong, tolong-menolong, dan solidaritas sosial tanpa pamrih.', 'Buku Profil Daerah Sang Bumi Ruwa Jurai', NULL, 0, 0),
('tentang-6', 'Potensi Ekonomi, Komoditas Unggulan & Prospek Pembangunan', 'Potensi Ekonomi, Komoditas Unggulan & Prospek Pembangunan', 'potensi-ekonomi-komoditas-unggulan-prospek-pembangunan', 'Tentang Lampung', 'Seluruh Provinsi Lampung', 'Seluruh Provinsi Lampung', 'Pemerintah Provinsi Lampung', '2026-01-01', 'Dipublikasi', '/images/potensi_ekonomi_ebt_1788246753890.jpg', NULL, 'Lampung sebagai produsen utama Kopi Robusta, Lada Hitam, Tapioka, Nanas, dan pusat pariwisata strategis Bakauheni Harbour City.', 'Lampung sebagai produsen utama Kopi Robusta, Lada Hitam, Tapioka, Nanas, dan pusat pariwisata strategis Bakauheni Harbour City.', 'Perekonomian Provinsi Lampung didukung oleh sektor agribisnis, agroindustri, perikanan, dan pariwisata bahari:

1. Komoditas Pertanian & Perkebunan:
Lampung merupakan penghasil Kopi Robusta terbesar di Indonesia (asal Liwa & Tanggamus), produsen utama Lada Hitam (Lampung Black Pepper / Emas Hijau), tepung tapioka/singkong, kelapa sawit, gula tebu, serta nanas kaleng ekspor (Great Giant Pineapple).

2. Pariwisata & Prospek Strategis:
Dengan selesainya Tol Trans Sumatra (JTTS), Dermaga Eksekutif Bakauheni, kawasan terpadu Bakauheni Harbour City (BHC), dan keindahan bahari Pahawang, Kiluan & Krui, Lampung menjadi pusat pertumbuhan ekonomi baru di Pulau Sumatra.', 'Perekonomian Provinsi Lampung didukung oleh sektor agribisnis, agroindustri, perikanan, dan pariwisata bahari:

1. Komoditas Pertanian & Perkebunan:
Lampung merupakan penghasil Kopi Robusta terbesar di Indonesia (asal Liwa & Tanggamus), produsen utama Lada Hitam (Lampung Black Pepper / Emas Hijau), tepung tapioka/singkong, kelapa sawit, gula tebu, serta nanas kaleng ekspor (Great Giant Pineapple).

2. Pariwisata & Prospek Strategis:
Dengan selesainya Tol Trans Sumatra (JTTS), Dermaga Eksekutif Bakauheni, kawasan terpadu Bakauheni Harbour City (BHC), dan keindahan bahari Pahawang, Kiluan & Krui, Lampung menjadi pusat pertumbuhan ekonomi baru di Pulau Sumatra.', 'Buku Profil Daerah Sang Bumi Ruwa Jurai', NULL, 0, 0),
('tok-1', 'Radin Inten II', 'Radin Inten II', 'radin-inten-ii', 'Tokoh', 'Lampung Selatan (Kalianda)', 'Lampung Selatan (Kalianda)', 'Dewan Riset Daerah Lampung', '2026', 'Dipublikasi', '/images/raden_intan_ii_portrait_1788246925042.jpg', NULL, 'Pahlawan Nasional Republik Indonesia', 'Pahlawan Nasional Republik Indonesia', 'Radin Inten II adalah raja Kesultanan Lampung dan pahlawan nasional Indonesia yang memimpin perlawanan gerilya rakyat Lampung terhadap penetrasi militer kolonial Belanda di kaki Gunung Rajabasa.', 'Radin Inten II adalah raja Kesultanan Lampung dan pahlawan nasional Indonesia yang memimpin perlawanan gerilya rakyat Lampung terhadap penetrasi militer kolonial Belanda di kaki Gunung Rajabasa.', 'Biografi Pahlawan & Tokoh Bersejarah Lampung', NULL, 0, 0),
('tok-3', 'H. Mr. Gele Harun Nasution', 'H. Mr. Gele Harun Nasution', 'h-mr-gele-harun-nasution', 'Tokoh', 'Bandar Lampung', 'Bandar Lampung', 'Dewan Riset Daerah Lampung', '2026', 'Dipublikasi', '/images/gele_harun_nasution.png', NULL, 'Residen Gerilya Lampung / Pejuang Kemerdekaan', 'Residen Gerilya Lampung / Pejuang Kemerdekaan', 'Mr. Gele Harun Nasution adalah advokat pertama di Lampung dan Residen Lampung pada masa Pemerintahan Darurat Republik Indonesia (PDRI) tahun 1948–1949.', 'Mr. Gele Harun Nasution adalah advokat pertama di Lampung dan Residen Lampung pada masa Pemerintahan Darurat Republik Indonesia (PDRI) tahun 1948–1949.', 'Biografi Pahlawan & Tokoh Bersejarah Lampung', NULL, 0, 0),
('tok-4', 'Pangeran Suhaimi Sultan Merah Daniel', 'Pangeran Suhaimi Sultan Merah Daniel', 'pangeran-suhaimi-sultan-merah-daniel', 'Tokoh', 'Lampung Barat (Liwa)', 'Lampung Barat (Liwa)', 'Dewan Riset Daerah Lampung', '2026', 'Dipublikasi', '/images/pangeran_suhaimi.png', NULL, 'Sultan Sekala Brak Ke-22', 'Sultan Sekala Brak Ke-22', 'Pemangku adat agung Kepaksian Pernong Sekala Brak yang berjasa besar melestarikan tradisi adat Saibatin serta memelihara manuskrip kuno beraksara Lampung.', 'Pemangku adat agung Kepaksian Pernong Sekala Brak yang berjasa besar melestarikan tradisi adat Saibatin serta memelihara manuskrip kuno beraksara Lampung.', 'Biografi Pahlawan & Tokoh Bersejarah Lampung', NULL, 0, 0),
('tok-5', 'Prof. Admi Syarif, Ph.D.', 'Prof. Admi Syarif, Ph.D.', 'prof-admi-syarif-ph-d-', 'Tokoh', 'Bandar Lampung', 'Bandar Lampung', 'Dewan Riset Daerah Lampung', '2026', 'Dipublikasi', '/images/prof_admi_syarif.png', NULL, 'Guru Besar Universitas Lampung', 'Guru Besar Universitas Lampung', 'Admi Syarif adalah guru besar bidang kecerdasan buatan, Universitas Lampung. Ia memperoleh gelar Ph.D. pada bidang Teknologi Informasi dan Industri dari Ashikaga Institute of Technology, Jepang pada 2004. Dia adalah anggota Dewan Riset Daerah (DRD) Provinsi Lampung, anggota Reviewer Penelitian Nasional (RPN), wakil ketua KADIN Lampung dan anggota Dewan pakar Majelis Penyimbang Adat Lampung (MPAL). Selama beberapa tahun terakhir, ia memiliki ketertarikan akan revitalisasi adat dan budaya Lampung dan banyak menulis di berbagai media/surat kabar.', 'Admi Syarif adalah guru besar bidang kecerdasan buatan, Universitas Lampung. Ia memperoleh gelar Ph.D. pada bidang Teknologi Informasi dan Industri dari Ashikaga Institute of Technology, Jepang pada 2004. Dia adalah anggota Dewan Riset Daerah (DRD) Provinsi Lampung, anggota Reviewer Penelitian Nasional (RPN), wakil ketua KADIN Lampung dan anggota Dewan pakar Majelis Penyimbang Adat Lampung (MPAL). Selama beberapa tahun terakhir, ia memiliki ketertarikan akan revitalisasi adat dan budaya Lampung dan banyak menulis di berbagai media/surat kabar.', 'Biografi Pahlawan & Tokoh Bersejarah Lampung', NULL, 0, 0),
('tok-6', 'H. Zainal Abidin Pagaralam', 'H. Zainal Abidin Pagaralam', 'h-zainal-abidin-pagaralam', 'Tokoh', 'Bandar Lampung', 'Bandar Lampung', 'Dewan Riset Daerah Lampung', '2026', 'Dipublikasi', '/images/zainal_abidin_pagaralam.jpg', NULL, 'Gubernur Provinsi Lampung Ke-2', 'Gubernur Provinsi Lampung Ke-2', 'Gubernur Provinsi Lampung periode 1966–1973 yang memimpin peletakan batu pertama fondasi pembangunan infrastruktur modern Provinsi Lampung.', 'Gubernur Provinsi Lampung periode 1966–1973 yang memimpin peletakan batu pertama fondasi pembangunan infrastruktur modern Provinsi Lampung.', 'Biografi Pahlawan & Tokoh Bersejarah Lampung', NULL, 0, 0),
('tok-7', 'Prof. Dr. Ir. Sumantri Brojonegoro', 'Prof. Dr. Ir. Sumantri Brojonegoro', 'prof-dr-ir-sumantri-brojonegoro', 'Tokoh', 'Bandar Lampung', 'Bandar Lampung', 'Dewan Riset Daerah Lampung', '2026', 'Dipublikasi', '/images/sumantri_brojonegoro.png', NULL, 'Menteri Pendidikan & Kebudayaan RI / Rektor UI', 'Menteri Pendidikan & Kebudayaan RI / Rektor UI', 'Cendekiawan dan tokoh pendidikan nasional kelahiran Tanjungkarang yang menjabat sebagai Rektor Universitas Indonesia (1964-1973) dan Menteri Pendidikan & Kebudayaan RI.', 'Cendekiawan dan tokoh pendidikan nasional kelahiran Tanjungkarang yang menjabat sebagai Rektor Universitas Indonesia (1964-1973) dan Menteri Pendidikan & Kebudayaan RI.', 'Biografi Pahlawan & Tokoh Bersejarah Lampung', NULL, 0, 0),
('tok-8', 'Sultan Edward Syah Pernong', 'Sultan Edward Syah Pernong', 'sultan-edward-syah-pernong', 'Tokoh', 'Lampung Barat (Liwa)', 'Lampung Barat (Liwa)', 'Dewan Riset Daerah Lampung', '2026', 'Dipublikasi', '/images/sultan_edward_syah_pernong.png', NULL, 'Sultan Sekala Brak Ke-23 / Tokoh Adat', 'Sultan Sekala Brak Ke-23 / Tokoh Adat', 'Sultan Kepaksian Pernong Sekala Brak Ke-23 yang aktif membina pelestarian adat istiadat, mahakarya kriya Tapis, dan seni pertunjukan WBTb Lampung.', 'Sultan Kepaksian Pernong Sekala Brak Ke-23 yang aktif membina pelestarian adat istiadat, mahakarya kriya Tapis, dan seni pertunjukan WBTb Lampung.', 'Biografi Pahlawan & Tokoh Bersejarah Lampung', NULL, 0, 0),
('ff-1', 'Gajah Sumatra (Elephas maximus sumatranus)', 'Gajah Sumatra (Elephas maximus sumatranus)', 'gajah-sumatra-elephas-maximus-sumatranus-', 'Flora & Fauna', 'Pusat Konservasi Gajah (PKG) Taman Nasional Way Kambas, Lampung Timur', 'Pusat Konservasi Gajah (PKG) Taman Nasional Way Kambas, Lampung Timur', 'Balai Konservasi Sumber Daya Alam (BKSDA)', '2026-02-20', 'Dipublikasi', '/images/way_kambas_elephant_1786982380121.png', NULL, 'Spesies endemik/konservasi: .', 'Spesies endemik/konservasi: .', 'Gajah Sumatra adalah anak jenis gajah asia yang bertubuh lebih kecil dengan warna kulit abu-abu gelap. Taman Nasional Way Kambas (TNWK) di Lampung merupakan salah satu suaka pelindungan gajah terpenting di Asia Tenggara. Di PKG Way Kambas, gajah diajarkan keterampilan mitigasi konflik satwa-manusia, patroli kehutanan (ERU - Elephant Response Unit), serta penangkaran alami.', 'Gajah Sumatra adalah anak jenis gajah asia yang bertubuh lebih kecil dengan warna kulit abu-abu gelap. Taman Nasional Way Kambas (TNWK) di Lampung merupakan salah satu suaka pelindungan gajah terpenting di Asia Tenggara. Di PKG Way Kambas, gajah diajarkan keterampilan mitigasi konflik satwa-manusia, patroli kehutanan (ERU - Elephant Response Unit), serta penangkaran alami.', 'Database Keanekaragaman Hayati TNWK & TNBBS', NULL, 0, 0),
('ff-2', 'Badak Sumatra (Dicerorhinus sumatrensis)', 'Badak Sumatra (Dicerorhinus sumatrensis)', 'badak-sumatra-dicerorhinus-sumatrensis-', 'Flora & Fauna', 'Suaka Rhino Sumatra (SRS) TN Way Kambas & TN Bukit Barisan Selatan', 'Suaka Rhino Sumatra (SRS) TN Way Kambas & TN Bukit Barisan Selatan', 'Balai Konservasi Sumber Daya Alam (BKSDA)', '2026-02-20', 'Dipublikasi', '/images/badak_sumatra_1788242304179.jpg', NULL, 'Spesies endemik/konservasi: .', 'Spesies endemik/konservasi: .', 'Badak Sumatra adalah spesies badak purba bermuka dua cula yang paling terancam punah di planet bumi. Taman Nasional Way Kambas menaungi Suaka Rhino Sumatra (SRS), sebuah fasilitas penangkaran semi-alami di mana kelahiran badak langka seperti Andatu, Delilah, dan Sedah Mirah berhasil diukir sebagai sejarah konservasi dunia.', 'Badak Sumatra adalah spesies badak purba bermuka dua cula yang paling terancam punah di planet bumi. Taman Nasional Way Kambas menaungi Suaka Rhino Sumatra (SRS), sebuah fasilitas penangkaran semi-alami di mana kelahiran badak langka seperti Andatu, Delilah, dan Sedah Mirah berhasil diukir sebagai sejarah konservasi dunia.', 'Database Keanekaragaman Hayati TNWK & TNBBS', NULL, 0, 0),
('ff-3', 'Harimau Sumatra (Panthera tigris sumatrae)', 'Harimau Sumatra (Panthera tigris sumatrae)', 'harimau-sumatra-panthera-tigris-sumatrae-', 'Flora & Fauna', 'Taman Nasional Bukit Barisan Selatan (TNBBS) & TN Way Kambas', 'Taman Nasional Bukit Barisan Selatan (TNBBS) & TN Way Kambas', 'Balai Konservasi Sumber Daya Alam (BKSDA)', '2026-02-20', 'Dipublikasi', '/images/harimau_sumatra_1788242456364.jpg', NULL, 'Spesies endemik/konservasi: .', 'Spesies endemik/konservasi: .', 'Harimau Sumatra memiliki garis loreng paling rapat dan warna kulit jingga gelap dibanding subspecies harimau lainnya. Kawasan Hutan Lindung Bukit Barisan Selatan (TNBBS) yang diakui sebagai UNESCO Tropical Rainforest Heritage of Sumatra merupakan salah satu benteng pertahanan landscape utama predator puncak ini untuk menjaga keseimbangan ekosistem rantai makanan.', 'Harimau Sumatra memiliki garis loreng paling rapat dan warna kulit jingga gelap dibanding subspecies harimau lainnya. Kawasan Hutan Lindung Bukit Barisan Selatan (TNBBS) yang diakui sebagai UNESCO Tropical Rainforest Heritage of Sumatra merupakan salah satu benteng pertahanan landscape utama predator puncak ini untuk menjaga keseimbangan ekosistem rantai makanan.', 'Database Keanekaragaman Hayati TNWK & TNBBS', NULL, 0, 0),
('ff-4', 'Bunga Bangkai Raksasa (Amorphophallus titanum)', 'Bunga Bangkai Raksasa (Amorphophallus titanum)', 'bunga-bangkai-raksasa-amorphophallus-titanum-', 'Flora & Fauna', 'Hutan Tropis Basah TN Bukit Barisan Selatan & Kebun Raya Liwa', 'Hutan Tropis Basah TN Bukit Barisan Selatan & Kebun Raya Liwa', 'Balai Konservasi Sumber Daya Alam (BKSDA)', '2026-02-20', 'Dipublikasi', '/images/bunga_bangkai_titanum_1788242664961.png', NULL, 'Spesies endemik/konservasi: .', 'Spesies endemik/konservasi: .', 'Amorphophallus titanum atau Bunga Bangkai Raksasa adalah tumbuhan endemik Sumatra yang menghasilkan tongkol bunga (spadix) menjulang tinggi hingga 3 meter. Bunga ini memancarkan bau menyengat mirip bangkai saat mekar sempurna untuk menarik kumbang bangkai dan lalat penyerbuk.', 'Amorphophallus titanum atau Bunga Bangkai Raksasa adalah tumbuhan endemik Sumatra yang menghasilkan tongkol bunga (spadix) menjulang tinggi hingga 3 meter. Bunga ini memancarkan bau menyengat mirip bangkai saat mekar sempurna untuk menarik kumbang bangkai dan lalat penyerbuk.', 'Database Keanekaragaman Hayati TNWK & TNBBS', NULL, 0, 0),
('ff-5', 'Pohon Damar Mata Kucing (Shorea javanica)', 'Pohon Damar Mata Kucing (Shorea javanica)', 'pohon-damar-mata-kucing-shorea-javanica-', 'Flora & Fauna', 'Kawasan Repong Damar Pesisir Barat (Krui)', 'Kawasan Repong Damar Pesisir Barat (Krui)', 'Balai Konservasi Sumber Daya Alam (BKSDA)', '2026-02-20', 'Dipublikasi', '/images/pohon_damar_mata_kucing_1788242956201.png', NULL, 'Spesies endemik/konservasi: .', 'Spesies endemik/konservasi: .', 'Pohon Damar Mata Kucing (Shorea javanica) adalah jenis pohon Dipterocarpaceae raksasa yang tingginya mencapai 40–50 meter. Di Pesisir Barat Lampung (Krui), masyarakat adat mengelola kearifan lokal \"Repong Damar\", sebuah sistem agroforestri purba yang diakui dunia karena sanggup menghasilkan getah damar transparan bening (Mata Kucing) untuk bahan baku cat, vernis, dan kosmetik tanpa merusak ekosistem hutan.', 'Pohon Damar Mata Kucing (Shorea javanica) adalah jenis pohon Dipterocarpaceae raksasa yang tingginya mencapai 40–50 meter. Di Pesisir Barat Lampung (Krui), masyarakat adat mengelola kearifan lokal \"Repong Damar\", sebuah sistem agroforestri purba yang diakui dunia karena sanggup menghasilkan getah damar transparan bening (Mata Kucing) untuk bahan baku cat, vernis, dan kosmetik tanpa merusak ekosistem hutan.', 'Database Keanekaragaman Hayati TNWK & TNBBS', NULL, 0, 0),
('ff-6', 'Tapir Asia / Tenuk (Tapirus indicus)', 'Tapir Asia / Tenuk (Tapirus indicus)', 'tapir-asia-tenuk-tapirus-indicus-', 'Flora & Fauna', 'Hutan Rawa Air Tawar TN Way Kambas & Hutan Pegunungan TNBBS', 'Hutan Rawa Air Tawar TN Way Kambas & Hutan Pegunungan TNBBS', 'Balai Konservasi Sumber Daya Alam (BKSDA)', '2026-02-20', 'Dipublikasi', '/images/tapir_asia_1788243177110.jpg', NULL, 'Spesies endemik/konservasi: .', 'Spesies endemik/konservasi: .', 'Tapir Asia (Tapirus indicus) atau warga lokal menyebutnya Tenuk/Cipan adalah mamalia herbivora unik dengan bentuk hidung fleksibel belalai pendek dan corak tubuh hitam-putih kontras. Tapir aktif di malam hari (nokturnal) dan menghuni rawa-rawa air tawar di Taman Nasional Way Kambas.', 'Tapir Asia (Tapirus indicus) atau warga lokal menyebutnya Tenuk/Cipan adalah mamalia herbivora unik dengan bentuk hidung fleksibel belalai pendek dan corak tubuh hitam-putih kontras. Tapir aktif di malam hari (nokturnal) dan menghuni rawa-rawa air tawar di Taman Nasional Way Kambas.', 'Database Keanekaragaman Hayati TNWK & TNBBS', NULL, 0, 0),
('ff-7', 'Lumba-lumba Spinner (Stenella longirostris)', 'Lumba-lumba Spinner (Stenella longirostris)', 'lumba-lumba-spinner-stenella-longirostris-', 'Flora & Fauna', 'Perairan Samudra Teluk Kiluan & Teluk Semangka, Tanggamus', 'Perairan Samudra Teluk Kiluan & Teluk Semangka, Tanggamus', 'Balai Konservasi Sumber Daya Alam (BKSDA)', '2026-02-20', 'Dipublikasi', '/images/lumba_lumba_spinner_1788243457759.jpg', NULL, 'Spesies endemik/konservasi: .', 'Spesies endemik/konservasi: .', 'Perairan Teluk Kiluan di Kabupaten Tanggamus merupakan habitat alami bagi ribuan koloni Lumba-lumba Paruh Panjang (Spinner Dolphin / Stenella longirostris). Perairan yang tenang dan hangat di mulut Selat Sunda ini menjadi arena berburu udang dan ikan kecil serta kawasan pengasuhan anak lumba-lumba.', 'Perairan Teluk Kiluan di Kabupaten Tanggamus merupakan habitat alami bagi ribuan koloni Lumba-lumba Paruh Panjang (Spinner Dolphin / Stenella longirostris). Perairan yang tenang dan hangat di mulut Selat Sunda ini menjadi arena berburu udang dan ikan kecil serta kawasan pengasuhan anak lumba-lumba.', 'Database Keanekaragaman Hayati TNWK & TNBBS', NULL, 0, 0),
('ff-8', 'Anggrek Liar & Tumbuhan Kantung Semar Liwa', 'Anggrek Liar & Tumbuhan Kantung Semar Liwa', 'anggrek-liar-tumbuhan-kantung-semar-liwa', 'Flora & Fauna', 'Dataran Tinggi Liwa, Gunung Pesagi & TN Bukit Barisan Selatan', 'Dataran Tinggi Liwa, Gunung Pesagi & TN Bukit Barisan Selatan', 'Balai Konservasi Sumber Daya Alam (BKSDA)', '2026-02-20', 'Dipublikasi', '/images/anggrek_liar_liwa_1788243643307.png', NULL, 'Spesies endemik/konservasi: .', 'Spesies endemik/konservasi: .', 'Dataran tinggi pegunungan Lampung Barat menyimpan kekayaan etnobotani jenis anggrek liar (Orchidaceae) dan kantung semar (Nepenthes spp.). Kebun Raya Liwa yang dibina oleh BRIN mengonservasi puluhan jenis anggrek spesifik seperti Anggrek Pensil dan Nepenthes gymnamphora yang tumbuh di lereng Gunung Pesagi.', 'Dataran tinggi pegunungan Lampung Barat menyimpan kekayaan etnobotani jenis anggrek liar (Orchidaceae) dan kantung semar (Nepenthes spp.). Kebun Raya Liwa yang dibina oleh BRIN mengonservasi puluhan jenis anggrek spesifik seperti Anggrek Pensil dan Nepenthes gymnamphora yang tumbuh di lereng Gunung Pesagi.', 'Database Keanekaragaman Hayati TNWK & TNBBS', NULL, 0, 0),
('kud-1', 'Kue Tat Lampung', 'Kue Tat Lampung', 'kue-tat-lampung', 'Kudapan & Minuman', 'Lampung Selatan, Lampung Tengah, & Pesisir', 'Lampung Selatan, Lampung Tengah, & Pesisir', 'Tim Riset Gastronomi Tradisional Lampung', '2026-02-18', 'Dipublikasi', '/images/kue_tat_lampung.jpg', NULL, 'Kudapan Panggang Adat khas dari Lampung Selatan, Lampung Tengah, & Pesisir dengan cita rasa autentik dan nilai sejarah tradisi leluhur.', 'Kudapan Panggang Adat khas dari Lampung Selatan, Lampung Tengah, & Pesisir dengan cita rasa autentik dan nilai sejarah tradisi leluhur.', 'Kue Tat adalah kudapan panggang legendaris khas Lampung bertekstur empuk renyah dengan isian selai nanas murni pilihan di dalamnya. Dahulu, Kue Tat adalah hidangan istimewa para raja dan tetua adat yang disajikan pada perayaan agung Begawi Pepadun maupun Kerajaan Saibatin, serta menjadi hantaran wajib sesumbar pengantin.

Kategori Kuliner: Kudapan Panggang Adat
Wilayah Asal: Lampung Selatan, Lampung Tengah, & Pesisir

Komposisi & Bahan Utama:
Tepung Terigu, Selai Nanas Murni Lampung, Telur Ayam/Bebek, Margarin, Mentega, Gula Pasir, Garam

Nilai Budaya & Sejarah Tradisi:
Merupakan lambang kehormatan tertinggi tuan rumah bagi tamu agung adat. Pola hiasan ukiran atasnya menggambarkan struktur Siger Lampung.', 'Kue Tat adalah kudapan panggang legendaris khas Lampung bertekstur empuk renyah dengan isian selai nanas murni pilihan di dalamnya. Dahulu, Kue Tat adalah hidangan istimewa para raja dan tetua adat yang disajikan pada perayaan agung Begawi Pepadun maupun Kerajaan Saibatin, serta menjadi hantaran wajib sesumbar pengantin.

Kategori Kuliner: Kudapan Panggang Adat
Wilayah Asal: Lampung Selatan, Lampung Tengah, & Pesisir

Komposisi & Bahan Utama:
Tepung Terigu, Selai Nanas Murni Lampung, Telur Ayam/Bebek, Margarin, Mentega, Gula Pasir, Garam

Nilai Budaya & Sejarah Tradisi:
Merupakan lambang kehormatan tertinggi tuan rumah bagi tamu agung adat. Pola hiasan ukiran atasnya menggambarkan struktur Siger Lampung.', 'Direktori & Inventarisasi Kudapan Tradisional serta Minuman Khas Sang Bumi Ruwa Jurai', NULL, 0, 0),
('kud-10', 'Wedang Jahe Rempah Liwa', 'Wedang Jahe Rempah Liwa', 'wedang-jahe-rempah-liwa', 'Kudapan & Minuman', 'Dataran Tinggi Liwa, Lampung Barat', 'Dataran Tinggi Liwa, Lampung Barat', 'Tim Riset Gastronomi Tradisional Lampung', '2026-02-18', 'Dipublikasi', '/images/wedang_jahe.jpg', NULL, 'Minuman Penghangat Rempah khas dari Dataran Tinggi Liwa, Lampung Barat dengan cita rasa autentik dan nilai sejarah tradisi leluhur.', 'Minuman Penghangat Rempah khas dari Dataran Tinggi Liwa, Lampung Barat dengan cita rasa autentik dan nilai sejarah tradisi leluhur.', 'Minuman kesehatan alami khas dataran tinggi Liwa yang memanfaatkan rebusan jahe merah pedas, gula aren murni, dan rempah kayu manis. Sangat efektif menghangatkan tubuh di kawasan pegunungan dingin Sekala Brak.

Kategori Kuliner: Minuman Penghangat Rempah
Wilayah Asal: Dataran Tinggi Liwa, Lampung Barat

Komposisi & Bahan Utama:
Jahe Merah Geprek, Gula Aren Liwa, Kayu Manis, Cengkeh, Pandan

Nilai Budaya & Sejarah Tradisi:
Minuman kebugaran tradisional warga pegunungan Lampung saat musim panen kopi.', 'Minuman kesehatan alami khas dataran tinggi Liwa yang memanfaatkan rebusan jahe merah pedas, gula aren murni, dan rempah kayu manis. Sangat efektif menghangatkan tubuh di kawasan pegunungan dingin Sekala Brak.

Kategori Kuliner: Minuman Penghangat Rempah
Wilayah Asal: Dataran Tinggi Liwa, Lampung Barat

Komposisi & Bahan Utama:
Jahe Merah Geprek, Gula Aren Liwa, Kayu Manis, Cengkeh, Pandan

Nilai Budaya & Sejarah Tradisi:
Minuman kebugaran tradisional warga pegunungan Lampung saat musim panen kopi.', 'Direktori & Inventarisasi Kudapan Tradisional serta Minuman Khas Sang Bumi Ruwa Jurai', NULL, 0, 0),
('kud-11', 'Lapis Legit Lampung', 'Lapis Legit Lampung', 'lapis-legit-lampung', 'Kudapan & Minuman', 'Bandar Lampung, Telukbetung & Lampung Selatan', 'Bandar Lampung, Telukbetung & Lampung Selatan', 'Tim Riset Gastronomi Tradisional Lampung', '2026-02-18', 'Dipublikasi', '/images/lapis_legit_lampung.jpg', NULL, 'Kudapan Panggang Mewah Adat khas dari Bandar Lampung, Telukbetung & Lampung Selatan dengan cita rasa autentik dan nilai sejarah tradisi leluhur.', 'Kudapan Panggang Mewah Adat khas dari Bandar Lampung, Telukbetung & Lampung Selatan dengan cita rasa autentik dan nilai sejarah tradisi leluhur.', 'Lapis Legit Lampung adalah hidangan kue panggang lapis tradisional bernilai tinggi yang terkenal dengan rasa manis gurih lezat dan aroma rempah spekkoek yang kaya. Dipanggang lapis demi lapis secara bertahap dengan sabar menggunakan puluhan kuning telur murni dan mentega berkualitas tinggi, menghasilkan tekstur basah berminyak yang lumer dan sangat lembut di mulut.

Kategori Kuliner: Kudapan Panggang Mewah Adat
Wilayah Asal: Bandar Lampung, Telukbetung & Lampung Selatan

Komposisi & Bahan Utama:
Kuning Telur Ayam/Bebek (20-30 Butir), Mentega Wijsman/Margarin Super, Gula Pasir Halus, Tepung Terigu, Bumbu Spekkoek (Kayu Manis, Kapulaga, Cengkeh, Pala), Susu Kental Manis

Nilai Budaya & Sejarah Tradisi:
Disajikan khusus pada acara kehormatan istimewa Begawi Adat Lampung Pepadun & Saibatin, penanda hantaran mulia pengantin, serta hantaran agung Hari Raya Idul Fitri.', 'Lapis Legit Lampung adalah hidangan kue panggang lapis tradisional bernilai tinggi yang terkenal dengan rasa manis gurih lezat dan aroma rempah spekkoek yang kaya. Dipanggang lapis demi lapis secara bertahap dengan sabar menggunakan puluhan kuning telur murni dan mentega berkualitas tinggi, menghasilkan tekstur basah berminyak yang lumer dan sangat lembut di mulut.

Kategori Kuliner: Kudapan Panggang Mewah Adat
Wilayah Asal: Bandar Lampung, Telukbetung & Lampung Selatan

Komposisi & Bahan Utama:
Kuning Telur Ayam/Bebek (20-30 Butir), Mentega Wijsman/Margarin Super, Gula Pasir Halus, Tepung Terigu, Bumbu Spekkoek (Kayu Manis, Kapulaga, Cengkeh, Pala), Susu Kental Manis

Nilai Budaya & Sejarah Tradisi:
Disajikan khusus pada acara kehormatan istimewa Begawi Adat Lampung Pepadun & Saibatin, penanda hantaran mulia pengantin, serta hantaran agung Hari Raya Idul Fitri.', 'Direktori & Inventarisasi Kudapan Tradisional serta Minuman Khas Sang Bumi Ruwa Jurai', NULL, 0, 0),
('kud-2', 'Bebai Makhing (Bebai Maring)', 'Bebai Makhing (Bebai Maring)', 'bebai-makhing-bebai-maring-', 'Kudapan & Minuman', 'Pesisir Barat (Krui) & Lampung Barat', 'Pesisir Barat (Krui) & Lampung Barat', 'Tim Riset Gastronomi Tradisional Lampung', '2026-02-18', 'Dipublikasi', '/images/bebai_makhing.jpg', NULL, 'Kudapan Basah Tradisional khas dari Pesisir Barat (Krui) & Lampung Barat dengan cita rasa autentik dan nilai sejarah tradisi leluhur.', 'Kudapan Basah Tradisional khas dari Pesisir Barat (Krui) & Lampung Barat dengan cita rasa autentik dan nilai sejarah tradisi leluhur.', 'Bebai Makhing (artinya \"Wanita Sakit\" dalam bahasa Lampung pesisir) dinamai demikian karena rasa gurih manis harum kudapan ini dipercaya sanggup membangkitkan selera makan siapapun. Bertekstur kenyal lembut dengan keharuman santan kelapa pekat yang dikukus rapat dalam bungkus daun pisang batu.

Kategori Kuliner: Kudapan Basah Tradisional
Wilayah Asal: Pesisir Barat (Krui) & Lampung Barat

Komposisi & Bahan Utama:
Tepung Ketan Putih, Santan Kelapa Kental, Gula Aren/Merah Asli, Garam Halus, Daun Pandan

Nilai Budaya & Sejarah Tradisi:
Kudapan penghangat suasana pada jamuan silaturahmi sanak saudara dan ritual syukuran panen kelapa pesisir.', 'Bebai Makhing (artinya \"Wanita Sakit\" dalam bahasa Lampung pesisir) dinamai demikian karena rasa gurih manis harum kudapan ini dipercaya sanggup membangkitkan selera makan siapapun. Bertekstur kenyal lembut dengan keharuman santan kelapa pekat yang dikukus rapat dalam bungkus daun pisang batu.

Kategori Kuliner: Kudapan Basah Tradisional
Wilayah Asal: Pesisir Barat (Krui) & Lampung Barat

Komposisi & Bahan Utama:
Tepung Ketan Putih, Santan Kelapa Kental, Gula Aren/Merah Asli, Garam Halus, Daun Pandan

Nilai Budaya & Sejarah Tradisi:
Kudapan penghangat suasana pada jamuan silaturahmi sanak saudara dan ritual syukuran panen kelapa pesisir.', 'Direktori & Inventarisasi Kudapan Tradisional serta Minuman Khas Sang Bumi Ruwa Jurai', NULL, 0, 0),
('kud-3', 'Kue Babang (Lapis Pandan Lampung)', 'Kue Babang (Lapis Pandan Lampung)', 'kue-babang-lapis-pandan-lampung-', 'Kudapan & Minuman', 'Tulang Bawang & Lampung Utara', 'Tulang Bawang & Lampung Utara', 'Tim Riset Gastronomi Tradisional Lampung', '2026-02-18', 'Dipublikasi', '/images/kue_babang_lapis_pandan.jpg', NULL, 'Kue Lapis Tradisional khas dari Tulang Bawang & Lampung Utara dengan cita rasa autentik dan nilai sejarah tradisi leluhur.', 'Kue Lapis Tradisional khas dari Tulang Bawang & Lampung Utara dengan cita rasa autentik dan nilai sejarah tradisi leluhur.', 'Kue Babang adalah kue basah lapis khas masyarakat pedalaman Lampung. Dibuat dengan memanggang lapisan adonan tepung ketan dan santan secara bertahap di atas bara api perlahan, menghasilkan susunan warna berselang-seling hijau pandan dan kuning telur yang cantik bertekstur elastis kenyal.

Kategori Kuliner: Kue Lapis Tradisional
Wilayah Asal: Tulang Bawang & Lampung Utara

Komposisi & Bahan Utama:
Tepung Ketan, Santan Kelapa, Telur Bebek/Ayam, Gula Pasir, Perasan Pandan & Suji

Nilai Budaya & Sejarah Tradisi:
Sajian kudapan penutup jamuan adat makan bersama Nyeruit saat musyawarah adat pepadun.', 'Kue Babang adalah kue basah lapis khas masyarakat pedalaman Lampung. Dibuat dengan memanggang lapisan adonan tepung ketan dan santan secara bertahap di atas bara api perlahan, menghasilkan susunan warna berselang-seling hijau pandan dan kuning telur yang cantik bertekstur elastis kenyal.

Kategori Kuliner: Kue Lapis Tradisional
Wilayah Asal: Tulang Bawang & Lampung Utara

Komposisi & Bahan Utama:
Tepung Ketan, Santan Kelapa, Telur Bebek/Ayam, Gula Pasir, Perasan Pandan & Suji

Nilai Budaya & Sejarah Tradisi:
Sajian kudapan penutup jamuan adat makan bersama Nyeruit saat musyawarah adat pepadun.', 'Direktori & Inventarisasi Kudapan Tradisional serta Minuman Khas Sang Bumi Ruwa Jurai', NULL, 0, 0),
('kud-4', 'Lempok Durian Lampung', 'Lempok Durian Lampung', 'lempok-durian-lampung', 'Kudapan & Minuman', 'Menggala, Tulang Bawang & Lampung Utara', 'Menggala, Tulang Bawang & Lampung Utara', 'Tim Riset Gastronomi Tradisional Lampung', '2026-02-18', 'Dipublikasi', '/images/lempok_durian.jpg', NULL, 'Olahan Buah Manis khas dari Menggala, Tulang Bawang & Lampung Utara dengan cita rasa autentik dan nilai sejarah tradisi leluhur.', 'Olahan Buah Manis khas dari Menggala, Tulang Bawang & Lampung Utara dengan cita rasa autentik dan nilai sejarah tradisi leluhur.', 'Lempok Durian Lampung berbeda dari dodol biasa karena diproduksi murni dari 100% daging buah durian panen raya tanpa campuran tepung sedikitpun. Dimasak sambil diaduk kontinyu selama 4-5 jam dalam kawah tembaga hingga berwarna cokelat mengkilap, kenyal, dan memancarkan aroma durian karamel yang pekat.

Kategori Kuliner: Olahan Buah Manis
Wilayah Asal: Menggala, Tulang Bawang & Lampung Utara

Komposisi & Bahan Utama:
Daging Durian Murni (100%), Gula Aren/Merah, Garam Halus (Tanpa campuran tepung)

Nilai Budaya & Sejarah Tradisi:
Teknik pengawetan durian alami warisan leluhur Lampung yang sanggup bertahan hingga berbulan-bulan tanpa pengawet buatan.', 'Lempok Durian Lampung berbeda dari dodol biasa karena diproduksi murni dari 100% daging buah durian panen raya tanpa campuran tepung sedikitpun. Dimasak sambil diaduk kontinyu selama 4-5 jam dalam kawah tembaga hingga berwarna cokelat mengkilap, kenyal, dan memancarkan aroma durian karamel yang pekat.

Kategori Kuliner: Olahan Buah Manis
Wilayah Asal: Menggala, Tulang Bawang & Lampung Utara

Komposisi & Bahan Utama:
Daging Durian Murni (100%), Gula Aren/Merah, Garam Halus (Tanpa campuran tepung)

Nilai Budaya & Sejarah Tradisi:
Teknik pengawetan durian alami warisan leluhur Lampung yang sanggup bertahan hingga berbulan-bulan tanpa pengawet buatan.', 'Direktori & Inventarisasi Kudapan Tradisional serta Minuman Khas Sang Bumi Ruwa Jurai', NULL, 0, 0),
('kud-6', 'Es Serbat Kweni (Serbat Mangga)', 'Es Serbat Kweni (Serbat Mangga)', 'es-serbat-kweni-serbat-mangga-', 'Kudapan & Minuman', 'Bandar Lampung & Pesawaran', 'Bandar Lampung & Pesawaran', 'Tim Riset Gastronomi Tradisional Lampung', '2026-02-18', 'Dipublikasi', '/images/es_serbat_kweni.jpg', NULL, 'Minuman Segar Khas khas dari Bandar Lampung & Pesawaran dengan cita rasa autentik dan nilai sejarah tradisi leluhur.', 'Minuman Segar Khas khas dari Bandar Lampung & Pesawaran dengan cita rasa autentik dan nilai sejarah tradisi leluhur.', 'Es Serbat Kweni adalah minuman khas paling populer di Lampung yang terbuat dari perasan dan parutan daging mangga kweni segar dipadukan dengan kuah sirup gula aren dingin. Aromanya wangi semerbak dengan rasa manis asam segar yang menggugah selera.

Kategori Kuliner: Minuman Segar Khas
Wilayah Asal: Bandar Lampung & Pesawaran

Komposisi & Bahan Utama:
Serutan Mangga Kweni Matang, Sirup Gula Aren/Merah, Es Batu Serut, Air Pandan, Selasih

Nilai Budaya & Sejarah Tradisi:
Minuman pendamping wajib untuk menetralkan rasa pedas gurih setelah tradisi makan bersama Nyeruit.', 'Es Serbat Kweni adalah minuman khas paling populer di Lampung yang terbuat dari perasan dan parutan daging mangga kweni segar dipadukan dengan kuah sirup gula aren dingin. Aromanya wangi semerbak dengan rasa manis asam segar yang menggugah selera.

Kategori Kuliner: Minuman Segar Khas
Wilayah Asal: Bandar Lampung & Pesawaran

Komposisi & Bahan Utama:
Serutan Mangga Kweni Matang, Sirup Gula Aren/Merah, Es Batu Serut, Air Pandan, Selasih

Nilai Budaya & Sejarah Tradisi:
Minuman pendamping wajib untuk menetralkan rasa pedas gurih setelah tradisi makan bersama Nyeruit.', 'Direktori & Inventarisasi Kudapan Tradisional serta Minuman Khas Sang Bumi Ruwa Jurai', NULL, 0, 0),
('kud-7', 'Kopi Robusta Petik Merah Liwa', 'Kopi Robusta Petik Merah Liwa', 'kopi-robusta-petik-merah-liwa', 'Kudapan & Minuman', 'Lampung Barat (Liwa) & Tanggamus (Ulubelu)', 'Lampung Barat (Liwa) & Tanggamus (Ulubelu)', 'Tim Riset Gastronomi Tradisional Lampung', '2026-02-18', 'Dipublikasi', '/images/kopi_robusta_lampung.png', NULL, 'Minuman Khas Dataran Tinggi khas dari Lampung Barat (Liwa) & Tanggamus (Ulubelu) dengan cita rasa autentik dan nilai sejarah tradisi leluhur.', 'Minuman Khas Dataran Tinggi khas dari Lampung Barat (Liwa) & Tanggamus (Ulubelu) dengan cita rasa autentik dan nilai sejarah tradisi leluhur.', 'Seduhan kopi robusta legendaris dari dataran tinggi pegunungan Lampung Barat. Diolah dari biji kopi petik merah sempurna yang disangrai kayu tradisional, menghasilkan aroma smoky yang mantap, body kental (full-bodied), keasaman rendah, serta rasa rempah karamel alami.

Kategori Kuliner: Minuman Khas Dataran Tinggi
Wilayah Asal: Lampung Barat (Liwa) & Tanggamus (Ulubelu)

Komposisi & Bahan Utama:
Biji Kopi Robusta Pilihan Petik Merah (Liwa & Ulubelu), Sangrai Kayu Tradisional

Nilai Budaya & Sejarah Tradisi:
Minuman kehormatan diplomasi adat saat musyawarah dan lambang keramahtamahan warga Lampung.', 'Seduhan kopi robusta legendaris dari dataran tinggi pegunungan Lampung Barat. Diolah dari biji kopi petik merah sempurna yang disangrai kayu tradisional, menghasilkan aroma smoky yang mantap, body kental (full-bodied), keasaman rendah, serta rasa rempah karamel alami.

Kategori Kuliner: Minuman Khas Dataran Tinggi
Wilayah Asal: Lampung Barat (Liwa) & Tanggamus (Ulubelu)

Komposisi & Bahan Utama:
Biji Kopi Robusta Pilihan Petik Merah (Liwa & Ulubelu), Sangrai Kayu Tradisional

Nilai Budaya & Sejarah Tradisi:
Minuman kehormatan diplomasi adat saat musyawarah dan lambang keramahtamahan warga Lampung.', 'Direktori & Inventarisasi Kudapan Tradisional serta Minuman Khas Sang Bumi Ruwa Jurai', NULL, 0, 0),
('kud-8', 'Kue Sagon Kelapa Lampung', 'Kue Sagon Kelapa Lampung', 'kue-sagon-kelapa-lampung', 'Kudapan & Minuman', 'Lampung Selatan & Pesawaran', 'Lampung Selatan & Pesawaran', 'Tim Riset Gastronomi Tradisional Lampung', '2026-02-18', 'Dipublikasi', '/images/kue_sagon_kelapa.jpg', NULL, 'Kudapan Kering Tradisional khas dari Lampung Selatan & Pesawaran dengan cita rasa autentik dan nilai sejarah tradisi leluhur.', 'Kudapan Kering Tradisional khas dari Lampung Selatan & Pesawaran dengan cita rasa autentik dan nilai sejarah tradisi leluhur.', 'Kue Sagon Kelapa adalah kudapan renyah khas berbahan dasar parutan kelapa tua yang disangrai kering bersama tepung ketan. Saat digigit, kue ini lumer di dalam mulut dan melepaskan aroma harum gurih kelapa bakar yang manis.

Kategori Kuliner: Kudapan Kering Tradisional
Wilayah Asal: Lampung Selatan & Pesawaran

Komposisi & Bahan Utama:
Kelapa Parut Sangrai, Tepung Ketan, Gula Halus, Vanili, Garam

Nilai Budaya & Sejarah Tradisi:
Kudapan teman minum kopi robusta Lampung pada sore hari saat berkumpul di rumah adat.', 'Kue Sagon Kelapa adalah kudapan renyah khas berbahan dasar parutan kelapa tua yang disangrai kering bersama tepung ketan. Saat digigit, kue ini lumer di dalam mulut dan melepaskan aroma harum gurih kelapa bakar yang manis.

Kategori Kuliner: Kudapan Kering Tradisional
Wilayah Asal: Lampung Selatan & Pesawaran

Komposisi & Bahan Utama:
Kelapa Parut Sangrai, Tepung Ketan, Gula Halus, Vanili, Garam

Nilai Budaya & Sejarah Tradisi:
Kudapan teman minum kopi robusta Lampung pada sore hari saat berkumpul di rumah adat.', 'Direktori & Inventarisasi Kudapan Tradisional serta Minuman Khas Sang Bumi Ruwa Jurai', NULL, 0, 0),
('kud-9', 'Sekubal (Subal Ketan Santan)', 'Sekubal (Subal Ketan Santan)', 'sekubal-subal-ketan-santan-', 'Kudapan & Minuman', 'Seluruh Wilayah Provinsi Lampung', 'Seluruh Wilayah Provinsi Lampung', 'Tim Riset Gastronomi Tradisional Lampung', '2026-02-18', 'Dipublikasi', '/images/sekubal_lampung.jpg', NULL, 'Kudapan Ketan Tradisional khas dari Seluruh Wilayah Provinsi Lampung dengan cita rasa autentik dan nilai sejarah tradisi leluhur.', 'Kudapan Ketan Tradisional khas dari Seluruh Wilayah Provinsi Lampung dengan cita rasa autentik dan nilai sejarah tradisi leluhur.', 'Sekubal adalah kudapan ketan gurih khas Lampung yang disusun rapat dalam gulungan daun pisang berbentuk tabung, lalu dikukus hingga 8-10 jam. Bertekstur kenyal padat dan tahan lama, biasa disajikan bersama bumbu rendang atau sambal tempoyak.

Kategori Kuliner: Kudapan Ketan Tradisional
Wilayah Asal: Seluruh Wilayah Provinsi Lampung

Komposisi & Bahan Utama:
Beras Ketan Putih, Santan Kelapa Kental, Garam, Daun Pisang Batu

Nilai Budaya & Sejarah Tradisi:
Makanan sakral perayaan Idul Fitri, Idul Adha, serta pesta pernikahan Begawi Pepadun.', 'Sekubal adalah kudapan ketan gurih khas Lampung yang disusun rapat dalam gulungan daun pisang berbentuk tabung, lalu dikukus hingga 8-10 jam. Bertekstur kenyal padat dan tahan lama, biasa disajikan bersama bumbu rendang atau sambal tempoyak.

Kategori Kuliner: Kudapan Ketan Tradisional
Wilayah Asal: Seluruh Wilayah Provinsi Lampung

Komposisi & Bahan Utama:
Beras Ketan Putih, Santan Kelapa Kental, Garam, Daun Pisang Batu

Nilai Budaya & Sejarah Tradisi:
Makanan sakral perayaan Idul Fitri, Idul Adha, serta pesta pernikahan Begawi Pepadun.', 'Direktori & Inventarisasi Kudapan Tradisional serta Minuman Khas Sang Bumi Ruwa Jurai', NULL, 0, 0),
('kud-ref-1', 'Filosofi & Adat Penyajian Kudapan Hantaran (Sesumbar) Pernikahan Adat Lampung', 'Filosofi & Adat Penyajian Kudapan Hantaran (Sesumbar) Pernikahan Adat Lampung', 'filosofi-adat-penyajian-kudapan-hantaran-sesumbar-pernikahan-adat-lampung', 'Kudapan & Minuman', 'Provinsi Lampung', 'Provinsi Lampung', 'Prof. Admi Syarif, Ph.D. & Tim Majelis Penyimbang Adat Lampung (MPAL)', '2026-03-01', 'Dipublikasi', '/images/sekubal_lampung.jpg', NULL, 'Kajian tata cara penyajian kudapan manis seperti Kue Tat, Lapis Legit, dan Sekubal dalam prosesi sesumbar hantaran agung Begawi adat Pepadun dan Saibatin.', 'Kajian tata cara penyajian kudapan manis seperti Kue Tat, Lapis Legit, dan Sekubal dalam prosesi sesumbar hantaran agung Begawi adat Pepadun dan Saibatin.', 'Dalam tata kehidupan masyarakat adat Lampung, baik masyarakat Saibatin maupun Pepadun, kudapan tradisional memegang peranan sakral yang melampaui fungsi kuliner harian. Pada upacara agung seperti Begawi, Cakak Pepadun, maupun prosesi lamaran dan pernikahan adat (Sesumbar), kudapan panggang dan basah disajikan sebagai simbol kehormatan keluarga, derajat kehormatan adat, dan perekat ikatan silaturahmi antarkedua belah pihak.', 'Dalam tata kehidupan masyarakat adat Lampung, baik masyarakat Saibatin maupun Pepadun, kudapan tradisional memegang peranan sakral yang melampaui fungsi kuliner harian. Pada upacara agung seperti Begawi, Cakak Pepadun, maupun prosesi lamaran dan pernikahan adat (Sesumbar), kudapan panggang dan basah disajikan sebagai simbol kehormatan keluarga, derajat kehormatan adat, dan perekat ikatan silaturahmi antarkedua belah pihak.', 'Dokumentasi Tata Upacara Adat & Gastronomi Nusantara, MPAL & Dinas Kebudayaan Provinsi Lampung', NULL, 0, 0),
('kud-ref-2', 'Sejarah Kopi Robusta Lampung: Emas Hitam di Bumi Sekala Brak & Lereng Tanggamus', 'Sejarah Kopi Robusta Lampung: Emas Hitam di Bumi Sekala Brak & Lereng Tanggamus', 'sejarah-kopi-robusta-lampung-emas-hitam-di-bumi-sekala-brak-lereng-tanggamus', 'Kudapan & Minuman', 'Lampung Barat & Tanggamus', 'Lampung Barat & Tanggamus', 'Dewan Riset Daerah (DRD) & Tim Peneliti Perkebunan Lampung', '2026-03-05', 'Dipublikasi', '/images/kopi_robusta_lampung.png', NULL, 'Menelusuri jejak sejarah budidaya kopi robusta di pegunungan Sekala Brak hingga kontribusi 70% ekspor kopi robusta nasional ke pasar dunia.', 'Menelusuri jejak sejarah budidaya kopi robusta di pegunungan Sekala Brak hingga kontribusi 70% ekspor kopi robusta nasional ke pasar dunia.', 'Provinsi Lampung dikenal luas sebagai salah satu sentra perkebunan kopi Robusta paling produktif dan tersohor di kancah internasional. Sejarah komoditas \"emas hitam\" ini berakar kuat sejak abad ke-19 dan berkembang luas di lereng dataran tinggi pegunungan Sekala Brak (Lampung Barat) serta perbukitan Tanggamus dan Ulubelu.', 'Provinsi Lampung dikenal luas sebagai salah satu sentra perkebunan kopi Robusta paling produktif dan tersohor di kancah internasional. Sejarah komoditas \"emas hitam\" ini berakar kuat sejak abad ke-19 dan berkembang luas di lereng dataran tinggi pegunungan Sekala Brak (Lampung Barat) serta perbukitan Tanggamus dan Ulubelu.', 'Buku Komoditas Perkebunan Unggulan Daerah & Profil Kopi Robusta Lampung (Dinas Perkebunan & BPS)', NULL, 0, 0),
('kud-ref-3', 'Khazanah Minuman Segar & Ramuan Rempah Tradisional Sang Bumi Ruwa Jurai', 'Khazanah Minuman Segar & Ramuan Rempah Tradisional Sang Bumi Ruwa Jurai', 'khazanah-minuman-segar-ramuan-rempah-tradisional-sang-bumi-ruwa-jurai', 'Kudapan & Minuman', 'Seluruh Wilayah Lampung', 'Seluruh Wilayah Lampung', 'Lembaga Pelestarian Kearifan Lokal & Riset Gastronomi Nusantara', '2026-03-10', 'Dipublikasi', '/images/es_serbat_kweni.jpg', NULL, 'Inventarisasi minuman alami penyegar cuaca tropis pesisir dan jamu rempah penghangat dataran tinggi yang kaya khasiat serta antioksidan.', 'Inventarisasi minuman alami penyegar cuaca tropis pesisir dan jamu rempah penghangat dataran tinggi yang kaya khasiat serta antioksidan.', 'Khazanah kuliner tradisional Lampung memiliki harmoni seimbang antara masakan gurih pedas kaya rempah dengan minuman penyegar dan ramuan herbal berkhasiat warisan leluhur.', 'Khazanah kuliner tradisional Lampung memiliki harmoni seimbang antara masakan gurih pedas kaya rempah dengan minuman penyegar dan ramuan herbal berkhasiat warisan leluhur.', 'Inventarisasi Minuman Segar & Ramuan Tradisional, Balai Pelestarian Nilai Budaya (BPNB)', NULL, 0, 0),
('kul-1', 'Seruit Lampung', 'Seruit Lampung', 'seruit-lampung', 'Kuliner Tradisional', 'Lampung Utara, Tulang Bawang, Way Kanan, Central Lampung', 'Lampung Utara, Tulang Bawang, Way Kanan, Central Lampung', 'Pakar Gastronomi Kuliner Lampung', '2026-02-15', 'Dipublikasi', '/images/seruit_lampung.jpg', NULL, 'Kuliner khas warisan dari Lampung Utara, Tulang Bawang, Way Kanan, Central Lampung.', 'Kuliner khas warisan dari Lampung Utara, Tulang Bawang, Way Kanan, Central Lampung.', 'Seruit adalah maheisi atau mahakarya kuliner khas Lampung berupa ramuan ikan bakar sungai segar yang dilumatkan bersama sambal terasi mentah, tempoyak durian fermentasi, perasan jeruk kunci, dan cacahan mangga muda dalam sebuah wadah cobek kayu. Tradisi memakan Seruit bersama-sama oleh keluarga besar dinamakan \"Nyeruit\".

Bahan Utama: Ikan Sungai Bakar (Ikan Baung/Nilam/Gabus), Sambal Terasi Mentah, Tempoyak (Durian Fermentasi), Mangga Muda (Mempelam), Air Jeruk Kunci, Lalapan Segar (Lembayung, Terung Lalap, Petai)
Makna Budaya: -', 'Seruit adalah maheisi atau mahakarya kuliner khas Lampung berupa ramuan ikan bakar sungai segar yang dilumatkan bersama sambal terasi mentah, tempoyak durian fermentasi, perasan jeruk kunci, dan cacahan mangga muda dalam sebuah wadah cobek kayu. Tradisi memakan Seruit bersama-sama oleh keluarga besar dinamakan \"Nyeruit\".

Bahan Utama: Ikan Sungai Bakar (Ikan Baung/Nilam/Gabus), Sambal Terasi Mentah, Tempoyak (Durian Fermentasi), Mangga Muda (Mempelam), Air Jeruk Kunci, Lalapan Segar (Lembayung, Terung Lalap, Petai)
Makna Budaya: -', 'Inventarisasi Masakan Nusantara Lampung', NULL, 0, 0),
('kul-2', 'Gulai Taboh', 'Gulai Taboh', 'gulai-taboh', 'Kuliner Tradisional', 'Pesisir Barat & Lampung Barat (Adat Saibatin)', 'Pesisir Barat & Lampung Barat (Adat Saibatin)', 'Pakar Gastronomi Kuliner Lampung', '2026-02-15', 'Dipublikasi', '/images/gulai_taboh.jpg', NULL, 'Kuliner khas warisan dari Pesisir Barat & Lampung Barat (Adat Saibatin).', 'Kuliner khas warisan dari Pesisir Barat & Lampung Barat (Adat Saibatin).', 'Gulai Taboh adalah gulai santan kental khas daerah pesisir barat Lampung yang diolah dengan memasak ikan asap (salai) atau ikan marlin segar bersama rebusan kacang merah, rebung muda, daun melinjo, dan rempah kunyit alami. Hidangan ini memadukan rasa gurih santan, harum ikan asap, dan kesegaran rempah Nusantara.

Bahan Utama: Ikan Salai (Asap) / Ikan Tuhuk Marlin Segar, Santan Kelapa Kental, Rebung Muda, Kacang Merah, Daun Melinjo, Kunyit, Lengkuas, Serai
Makna Budaya: -', 'Gulai Taboh adalah gulai santan kental khas daerah pesisir barat Lampung yang diolah dengan memasak ikan asap (salai) atau ikan marlin segar bersama rebusan kacang merah, rebung muda, daun melinjo, dan rempah kunyit alami. Hidangan ini memadukan rasa gurih santan, harum ikan asap, dan kesegaran rempah Nusantara.

Bahan Utama: Ikan Salai (Asap) / Ikan Tuhuk Marlin Segar, Santan Kelapa Kental, Rebung Muda, Kacang Merah, Daun Melinjo, Kunyit, Lengkuas, Serai
Makna Budaya: -', 'Inventarisasi Masakan Nusantara Lampung', NULL, 0, 0),
('kul-3', 'Sekubal (Subal)', 'Sekubal (Subal)', 'sekubal-subal-', 'Kuliner Tradisional', 'Seluruh Wilayah Provinsi Lampung', 'Seluruh Wilayah Provinsi Lampung', 'Pakar Gastronomi Kuliner Lampung', '2026-02-15', 'Dipublikasi', '/images/sekubal_lampung.jpg', NULL, 'Kuliner khas warisan dari Seluruh Wilayah Provinsi Lampung.', 'Kuliner khas warisan dari Seluruh Wilayah Provinsi Lampung.', 'Sekubal adalah kuliner tradisional khas Lampung berbahan dasar beras ketan dan santan kental yang disusun dalam gulungan daun pisang berbentuk tabung rapat, kemudian dikukus secara kontinyu selama 8 hingga 10 jam. Bertekstur kenyal, gurih, dan tahan lama, Sekubal biasa disantap dipadukan dengan rendang atau bumbu sambal tempoyak.

Bahan Utama: Beras Ketan Putih, Santan Kelapa Kental, Garam Halus, Daun Pisang Batu
Makna Budaya: -', 'Sekubal adalah kuliner tradisional khas Lampung berbahan dasar beras ketan dan santan kental yang disusun dalam gulungan daun pisang berbentuk tabung rapat, kemudian dikukus secara kontinyu selama 8 hingga 10 jam. Bertekstur kenyal, gurih, dan tahan lama, Sekubal biasa disantap dipadukan dengan rendang atau bumbu sambal tempoyak.

Bahan Utama: Beras Ketan Putih, Santan Kelapa Kental, Garam Halus, Daun Pisang Batu
Makna Budaya: -', 'Inventarisasi Masakan Nusantara Lampung', NULL, 0, 0),
('kul-4', 'Kue Engkak Ketan', 'Kue Engkak Ketan', 'kue-engkak-ketan', 'Kudapan & Minuman', 'Bandar Lampung & Lampung Selatan', 'Bandar Lampung & Lampung Selatan', 'Tim Riset Gastronomi Tradisional Lampung', '2026-02-18', 'Dipublikasi', '/images/kue_engkak.png', NULL, 'Kudapan Panggang Lapis khas dari Bandar Lampung & Lampung Selatan dengan cita rasa autentik dan nilai sejarah tradisi leluhur.', 'Kudapan Panggang Lapis khas dari Bandar Lampung & Lampung Selatan dengan cita rasa autentik dan nilai sejarah tradisi leluhur.', 'Kue Engkak Ketan adalah kudapan memanggang lapis demi lapis yang memiliki tekstur mirip lapis legit namun jauh lebih kenyal berkat penggunaan tepung ketan. Kombinasi gurih santan kelapa dan manis legit menjadikannya kue mewah klasik khas Lampung.

Kategori Kuliner: Kudapan Panggang Lapis
Wilayah Asal: Bandar Lampung & Lampung Selatan

Komposisi & Bahan Utama:
Tepung Ketan Putih, Santan Kelapa Pekat, Telur Ayam, Gula Pasir, Mentega

Nilai Budaya & Sejarah Tradisi:
Hantaran wajib lamaran (Sesumbar) dan perayaan hari besar keagamaan di Lampung.', 'Kue Engkak Ketan adalah kudapan memanggang lapis demi lapis yang memiliki tekstur mirip lapis legit namun jauh lebih kenyal berkat penggunaan tepung ketan. Kombinasi gurih santan kelapa dan manis legit menjadikannya kue mewah klasik khas Lampung.

Kategori Kuliner: Kudapan Panggang Lapis
Wilayah Asal: Bandar Lampung & Lampung Selatan

Komposisi & Bahan Utama:
Tepung Ketan Putih, Santan Kelapa Pekat, Telur Ayam, Gula Pasir, Mentega

Nilai Budaya & Sejarah Tradisi:
Hantaran wajib lamaran (Sesumbar) dan perayaan hari besar keagamaan di Lampung.', 'Direktori & Inventarisasi Kudapan Tradisional serta Minuman Khas Sang Bumi Ruwa Jurai', NULL, 0, 0),
('kul-5', 'Gulai Tempoyak Ikan Baung', 'Gulai Tempoyak Ikan Baung', 'gulai-tempoyak-ikan-baung', 'Kuliner Tradisional', 'Tulang Bawang & Lampung Utara', 'Tulang Bawang & Lampung Utara', 'Pakar Gastronomi Kuliner Lampung', '2026-02-15', 'Dipublikasi', '/images/gulai_tempoyak_baung.png', NULL, 'Kuliner khas warisan dari Tulang Bawang & Lampung Utara.', 'Kuliner khas warisan dari Tulang Bawang & Lampung Utara.', 'Gulai Tempoyak adalah masakan gulai asam pedas khas pedalaman Lampung yang memanfaatkan fermentasi durian asli (tempoyak). Ikan Baung segar dimasak langsung dalam kuah tempoyak tanpa santan, menghasilkan cita rasa asam aromatik durian, pedas cabai merah, dan gurih manis daging ikan sungai.

Bahan Utama: Daging Durian Fermentasi (Tempoyak), Ikan Baung Sungai / Patin, Cabai Merah Kriting, Kunyit, Serai, Daun Kesum / Kemangi
Makna Budaya: -', 'Gulai Tempoyak adalah masakan gulai asam pedas khas pedalaman Lampung yang memanfaatkan fermentasi durian asli (tempoyak). Ikan Baung segar dimasak langsung dalam kuah tempoyak tanpa santan, menghasilkan cita rasa asam aromatik durian, pedas cabai merah, dan gurih manis daging ikan sungai.

Bahan Utama: Daging Durian Fermentasi (Tempoyak), Ikan Baung Sungai / Patin, Cabai Merah Kriting, Kunyit, Serai, Daun Kesum / Kemangi
Makna Budaya: -', 'Inventarisasi Masakan Nusantara Lampung', NULL, 0, 0),
('kul-6', 'Pandap (Pepes Daun Talas Pesisir)', 'Pandap (Pepes Daun Talas Pesisir)', 'pandap-pepes-daun-talas-pesisir-', 'Kuliner Tradisional', 'Pesisir Barat (Krui)', 'Pesisir Barat (Krui)', 'Pakar Gastronomi Kuliner Lampung', '2026-02-15', 'Dipublikasi', '/images/pandap_pesisir.jpg', NULL, 'Kuliner khas warisan dari Pesisir Barat (Krui).', 'Kuliner khas warisan dari Pesisir Barat (Krui).', 'Pandap adalah olahan kuliner unik khas Pesisir Barat berupa daging ikan cincang yang dicampur rempah bumbu pedas dan parutan kelapa, lalu dibungkus berlapis-lapis menggunakan daun talas muda hingga rapat. Pandap dikukus selama 8 jam nonstop hingga daun talas menjadi lembut dan hilang rasa gatalnya.

Bahan Utama: Ikan Tongkol / Pasir, Parutan Kelapa Sangrai, Bumbu Rempah Halus, Bungkus Daun Talas Kuno (10-15 Lapis), Daun Pisang Outer
Makna Budaya: -', 'Pandap adalah olahan kuliner unik khas Pesisir Barat berupa daging ikan cincang yang dicampur rempah bumbu pedas dan parutan kelapa, lalu dibungkus berlapis-lapis menggunakan daun talas muda hingga rapat. Pandap dikukus selama 8 jam nonstop hingga daun talas menjadi lembut dan hilang rasa gatalnya.

Bahan Utama: Ikan Tongkol / Pasir, Parutan Kelapa Sangrai, Bumbu Rempah Halus, Bungkus Daun Talas Kuno (10-15 Lapis), Daun Pisang Outer
Makna Budaya: -', 'Inventarisasi Masakan Nusantara Lampung', NULL, 0, 0),
('kul-7', 'Umbu (Tumis Tunas Rotan Muda)', 'Umbu (Tumis Tunas Rotan Muda)', 'umbu-tumis-tunas-rotan-muda-', 'Kuliner Tradisional', 'Lampung Barat, Tanggamus, Lampung Utara', 'Lampung Barat, Tanggamus, Lampung Utara', 'Pakar Gastronomi Kuliner Lampung', '2026-02-15', 'Dipublikasi', '/images/umbu_rotan.png', NULL, 'Kuliner khas warisan dari Lampung Barat, Tanggamus, Lampung Utara.', 'Kuliner khas warisan dari Lampung Barat, Tanggamus, Lampung Utara.', 'Umbu adalah hidangan eksotis khas masyarakat pedalaman Lampung yang memanfaatkan bagian pucuk tunas rotan muda yang masih lembut. Umbu direbus untuk mengurangi rasa pahit alaminya, kemudian ditumis pedas atau dimasak gulai santan encer, menghasilkan cita rasa pahit gurih khas penyegar selera makan.

Bahan Utama: Pucuk Tunas Rotan Muda (Umbu), Bumbu Tumis Cabai Merah, Bawang Merah, Bawang Putih, Santan Encer
Makna Budaya: -', 'Umbu adalah hidangan eksotis khas masyarakat pedalaman Lampung yang memanfaatkan bagian pucuk tunas rotan muda yang masih lembut. Umbu direbus untuk mengurangi rasa pahit alaminya, kemudian ditumis pedas atau dimasak gulai santan encer, menghasilkan cita rasa pahit gurih khas penyegar selera makan.

Bahan Utama: Pucuk Tunas Rotan Muda (Umbu), Bumbu Tumis Cabai Merah, Bawang Merah, Bawang Putih, Santan Encer
Makna Budaya: -', 'Inventarisasi Masakan Nusantara Lampung', NULL, 0, 0),
('kul-8', 'Kopi Robusta Lampung (Liwa & Ulubelu)', 'Kopi Robusta Lampung (Liwa & Ulubelu)', 'kopi-robusta-lampung-liwa-ulubelu-', 'Kuliner Tradisional', 'Lampung Barat (Liwa) & Tanggamus (Ulubelu)', 'Lampung Barat (Liwa) & Tanggamus (Ulubelu)', 'Pakar Gastronomi Kuliner Lampung', '2026-02-15', 'Dipublikasi', '/images/kopi_robusta_lampung.png', NULL, 'Kuliner khas warisan dari Lampung Barat (Liwa) & Tanggamus (Ulubelu).', 'Kuliner khas warisan dari Lampung Barat (Liwa) & Tanggamus (Ulubelu).', 'Kopi Robusta Lampung adalah minuman khas berupa seduhan kopi robusta bermutu tinggi dari dataran tinggi pegunungan Lampung. Memiliki aroma smoky mantap, body yang tebal (full-bodied), serta tingkat keasaman rendah dengan sentuhan rasa cokelat dan rempah alami.

Bahan Utama: Biji Kopi Robusta Pilihan (Petik Merah Liwa / Tanggamus), Sangrai Tradisional
Makna Budaya: -', 'Kopi Robusta Lampung adalah minuman khas berupa seduhan kopi robusta bermutu tinggi dari dataran tinggi pegunungan Lampung. Memiliki aroma smoky mantap, body yang tebal (full-bodied), serta tingkat keasaman rendah dengan sentuhan rasa cokelat dan rempah alami.

Bahan Utama: Biji Kopi Robusta Pilihan (Petik Merah Liwa / Tanggamus), Sangrai Tradisional
Makna Budaya: -', 'Inventarisasi Masakan Nusantara Lampung', NULL, 0, 0),
('pen-1', 'Universitas Lampung (UNILA)', 'Universitas Lampung (UNILA)', 'universitas-lampung-unila-', 'Pendidikan & Sains', 'Jl. Prof. Dr. Sumantri Brojonegoro No.1, Bandar Lampung', 'Jl. Prof. Dr. Sumantri Brojonegoro No.1, Bandar Lampung', 'Lembaga Layanan Pendidikan Tinggi Wilayah II', '2026-02-25', 'Dipublikasi', '/images/rektorat_unila_1788241405322.png', NULL, 'Universitas Lampung (Unila) didirikan berdasarkan Keputusan Presiden RI No. 73 Tahun 1965. Unila menaungi 8 Fakultas (Kedokteran, Teknik, Pertanian, MIPA, Hukum, Ekonomi & Bisnis, FISIP, dan FKIP) serta Lembaga Penelitian dan Pengabdian kepada Masyarakat (LPPM). Unila menjadi pionir dalam penelitian etnobotani tanaman kopi robusta, pengolahan kelapa sawit, digitalisasi sastra Lampung, dan kajian riset hukum adat Nusantara.', 'Universitas Lampung (Unila) didirikan berdasarkan Keputusan Presiden RI No. 73 Tahun 1965. Unila menaungi 8 Fakultas (Kedokteran, Teknik, Pertanian, MIPA, Hukum, Ekonomi & Bisnis, FISIP, dan FKIP) serta Lembaga Penelitian dan Pengabdian kepada Masyarakat (LPPM). Unila menjadi pionir dalam penelitian etnobotani tanaman kopi robusta, pengolahan kelapa sawit, digitalisasi sastra Lampung, dan kajian riset hukum adat Nusantara.', 'Universitas Lampung (Unila) didirikan berdasarkan Keputusan Presiden RI No. 73 Tahun 1965. Unila menaungi 8 Fakultas (Kedokteran, Teknik, Pertanian, MIPA, Hukum, Ekonomi & Bisnis, FISIP, dan FKIP) serta Lembaga Penelitian dan Pengabdian kepada Masyarakat (LPPM). Unila menjadi pionir dalam penelitian etnobotani tanaman kopi robusta, pengolahan kelapa sawit, digitalisasi sastra Lampung, dan kajian riset hukum adat Nusantara.', 'Universitas Lampung (Unila) didirikan berdasarkan Keputusan Presiden RI No. 73 Tahun 1965. Unila menaungi 8 Fakultas (Kedokteran, Teknik, Pertanian, MIPA, Hukum, Ekonomi & Bisnis, FISIP, dan FKIP) serta Lembaga Penelitian dan Pengabdian kepada Masyarakat (LPPM). Unila menjadi pionir dalam penelitian etnobotani tanaman kopi robusta, pengolahan kelapa sawit, digitalisasi sastra Lampung, dan kajian riset hukum adat Nusantara.', 'Portal Perguruan Tinggi & Riset Lampung', NULL, 0, 0),
('pen-2', 'Institut Teknologi Sumatera (ITERA)', 'Institut Teknologi Sumatera (ITERA)', 'institut-teknologi-sumatera-itera-', 'Pendidikan & Sains', 'Terusan Ryacudu, Way Huwi, Lampung Selatan', 'Terusan Ryacudu, Way Huwi, Lampung Selatan', 'Lembaga Layanan Pendidikan Tinggi Wilayah II', '2026-02-25', 'Dipublikasi', '/images/itera_campus_1788241525186.png', NULL, 'Institut Teknologi Sumatera (ITERA) didirikan melalui Peraturan Presiden RI No. 124 Tahun 2014 untuk memenuhi kebutuhan tenaga ahli sains dan teknologi di Pulau Sumatra. ITERA menaungi 3 Jurusan Utama (Sains, Teknologi Infrastruktur & Kewilayahan, Teknologi Industri). ITERA memelopori riset terbarukan seperti Energi Panas Bumi (Geothermal), Kebumian Vulkanologi Krakatau, serta astrofisika melalui Observatorium Astronomi ITERA (OAIL).', 'Institut Teknologi Sumatera (ITERA) didirikan melalui Peraturan Presiden RI No. 124 Tahun 2014 untuk memenuhi kebutuhan tenaga ahli sains dan teknologi di Pulau Sumatra. ITERA menaungi 3 Jurusan Utama (Sains, Teknologi Infrastruktur & Kewilayahan, Teknologi Industri). ITERA memelopori riset terbarukan seperti Energi Panas Bumi (Geothermal), Kebumian Vulkanologi Krakatau, serta astrofisika melalui Observatorium Astronomi ITERA (OAIL).', 'Institut Teknologi Sumatera (ITERA) didirikan melalui Peraturan Presiden RI No. 124 Tahun 2014 untuk memenuhi kebutuhan tenaga ahli sains dan teknologi di Pulau Sumatra. ITERA menaungi 3 Jurusan Utama (Sains, Teknologi Infrastruktur & Kewilayahan, Teknologi Industri). ITERA memelopori riset terbarukan seperti Energi Panas Bumi (Geothermal), Kebumian Vulkanologi Krakatau, serta astrofisika melalui Observatorium Astronomi ITERA (OAIL).', 'Institut Teknologi Sumatera (ITERA) didirikan melalui Peraturan Presiden RI No. 124 Tahun 2014 untuk memenuhi kebutuhan tenaga ahli sains dan teknologi di Pulau Sumatra. ITERA menaungi 3 Jurusan Utama (Sains, Teknologi Infrastruktur & Kewilayahan, Teknologi Industri). ITERA memelopori riset terbarukan seperti Energi Panas Bumi (Geothermal), Kebumian Vulkanologi Krakatau, serta astrofisika melalui Observatorium Astronomi ITERA (OAIL).', 'Portal Perguruan Tinggi & Riset Lampung', NULL, 0, 0),
('pen-3', 'UIN Raden Inten Lampung', 'UIN Raden Inten Lampung', 'uin-raden-inten-lampung', 'Pendidikan & Sains', 'Jl. Letkol H. Endro Suratmin, Sukarame, Bandar Lampung', 'Jl. Letkol H. Endro Suratmin, Sukarame, Bandar Lampung', 'Lembaga Layanan Pendidikan Tinggi Wilayah II', '2026-02-25', 'Dipublikasi', '/images/uin_raden_intan_1788241684215.png', NULL, 'UIN Raden Inten Lampung merupakan universitas Islam negeri terbesar di Lampung yang diakui secara internasional atas komitmen kelestarian lingkungan (Peringkat 1 PTKIN Berkelanjutan UI GreenMetric). Kampus ini mengintegrasikan ilmu sains, etika hukum Islam, dan kearifan lokal Lampung, khususnya riset penyesuaian Hukum Adat Kuntara Raja Niti dengan nilai-nilai kemanusiaan.', 'UIN Raden Inten Lampung merupakan universitas Islam negeri terbesar di Lampung yang diakui secara internasional atas komitmen kelestarian lingkungan (Peringkat 1 PTKIN Berkelanjutan UI GreenMetric). Kampus ini mengintegrasikan ilmu sains, etika hukum Islam, dan kearifan lokal Lampung, khususnya riset penyesuaian Hukum Adat Kuntara Raja Niti dengan nilai-nilai kemanusiaan.', 'UIN Raden Inten Lampung merupakan universitas Islam negeri terbesar di Lampung yang diakui secara internasional atas komitmen kelestarian lingkungan (Peringkat 1 PTKIN Berkelanjutan UI GreenMetric). Kampus ini mengintegrasikan ilmu sains, etika hukum Islam, dan kearifan lokal Lampung, khususnya riset penyesuaian Hukum Adat Kuntara Raja Niti dengan nilai-nilai kemanusiaan.', 'UIN Raden Inten Lampung merupakan universitas Islam negeri terbesar di Lampung yang diakui secara internasional atas komitmen kelestarian lingkungan (Peringkat 1 PTKIN Berkelanjutan UI GreenMetric). Kampus ini mengintegrasikan ilmu sains, etika hukum Islam, dan kearifan lokal Lampung, khususnya riset penyesuaian Hukum Adat Kuntara Raja Niti dengan nilai-nilai kemanusiaan.', 'Portal Perguruan Tinggi & Riset Lampung', NULL, 0, 0),
('pen-4', 'Observatorium Astronomi ITERA Lampung (OAIL)', 'Observatorium Astronomi ITERA Lampung (OAIL)', 'observatorium-astronomi-itera-lampung-oail-', 'Pendidikan & Sains', 'Gedung OAT ITERA & Stasiun Observasi Gunung Betung, Lampung', 'Gedung OAT ITERA & Stasiun Observasi Gunung Betung, Lampung', 'Lembaga Layanan Pendidikan Tinggi Wilayah II', '2026-02-25', 'Dipublikasi', '/images/oail_itera_observatory_1788241765775.png', NULL, 'Observatorium Astronomi ITERA Lampung (OAIL) adalah pusat riset astronomi terpadu yang memadukan stasiun pengamatan antariksa kampus dan stasiun pengamat bukit. Dilengkapi Teleskop Refraktor dan Teleskop Otomatis canggih untuk pengamatan benda langit, penentuan awal bulan Hijriah (Hilal), serta riset suksesi radiasi atmosfer pasca-erupsi Krakatau.', 'Observatorium Astronomi ITERA Lampung (OAIL) adalah pusat riset astronomi terpadu yang memadukan stasiun pengamatan antariksa kampus dan stasiun pengamat bukit. Dilengkapi Teleskop Refraktor dan Teleskop Otomatis canggih untuk pengamatan benda langit, penentuan awal bulan Hijriah (Hilal), serta riset suksesi radiasi atmosfer pasca-erupsi Krakatau.', 'Observatorium Astronomi ITERA Lampung (OAIL) adalah pusat riset astronomi terpadu yang memadukan stasiun pengamatan antariksa kampus dan stasiun pengamat bukit. Dilengkapi Teleskop Refraktor dan Teleskop Otomatis canggih untuk pengamatan benda langit, penentuan awal bulan Hijriah (Hilal), serta riset suksesi radiasi atmosfer pasca-erupsi Krakatau.', 'Observatorium Astronomi ITERA Lampung (OAIL) adalah pusat riset astronomi terpadu yang memadukan stasiun pengamatan antariksa kampus dan stasiun pengamat bukit. Dilengkapi Teleskop Refraktor dan Teleskop Otomatis canggih untuk pengamatan benda langit, penentuan awal bulan Hijriah (Hilal), serta riset suksesi radiasi atmosfer pasca-erupsi Krakatau.', 'Portal Perguruan Tinggi & Riset Lampung', NULL, 0, 0),
('pen-5', 'Kebun Raya Liwa (KRL - Konservasi Flora)', 'Kebun Raya Liwa (KRL - Konservasi Flora)', 'kebun-raya-liwa-krl-konservasi-flora-', 'Pendidikan & Sains', 'Pekon Way Empulau Ulu, Balik Bukit, Lampung Barat', 'Pekon Way Empulau Ulu, Balik Bukit, Lampung Barat', 'Lembaga Layanan Pendidikan Tinggi Wilayah II', '2026-02-25', 'Dipublikasi', '/images/kebun_raya_liwa_1788241951694.png', NULL, 'Kebun Raya Liwa (KRL) didirikan sebagai kawasan konservasi ex-situ flora pegunungan Sumatra seluas 86,6 hektar di ketinggian 800-1.000 mdpl. Berada di bawah pembinaan Badan Riset dan Inovasi Nasional (BRIN), KRL memfokuskan riset pada keanekaragaman tanaman obat tradisional suku Lampung, koleksi anggrek liar pegunungan, serta flora langka Bukit Barisan Selatan.', 'Kebun Raya Liwa (KRL) didirikan sebagai kawasan konservasi ex-situ flora pegunungan Sumatra seluas 86,6 hektar di ketinggian 800-1.000 mdpl. Berada di bawah pembinaan Badan Riset dan Inovasi Nasional (BRIN), KRL memfokuskan riset pada keanekaragaman tanaman obat tradisional suku Lampung, koleksi anggrek liar pegunungan, serta flora langka Bukit Barisan Selatan.', 'Kebun Raya Liwa (KRL) didirikan sebagai kawasan konservasi ex-situ flora pegunungan Sumatra seluas 86,6 hektar di ketinggian 800-1.000 mdpl. Berada di bawah pembinaan Badan Riset dan Inovasi Nasional (BRIN), KRL memfokuskan riset pada keanekaragaman tanaman obat tradisional suku Lampung, koleksi anggrek liar pegunungan, serta flora langka Bukit Barisan Selatan.', 'Kebun Raya Liwa (KRL) didirikan sebagai kawasan konservasi ex-situ flora pegunungan Sumatra seluas 86,6 hektar di ketinggian 800-1.000 mdpl. Berada di bawah pembinaan Badan Riset dan Inovasi Nasional (BRIN), KRL memfokuskan riset pada keanekaragaman tanaman obat tradisional suku Lampung, koleksi anggrek liar pegunungan, serta flora langka Bukit Barisan Selatan.', 'Portal Perguruan Tinggi & Riset Lampung', NULL, 0, 0),
('pen-6', 'Balai Bahasa Provinsi Lampung (Kemendikbudristek)', 'Balai Bahasa Provinsi Lampung (Kemendikbudristek)', 'balai-bahasa-provinsi-lampung-kemendikbudristek-', 'Pendidikan & Sains', 'Jl. Basuki Rahmat No. 71, Telukbetung, Bandar Lampung', 'Jl. Basuki Rahmat No. 71, Telukbetung, Bandar Lampung', 'Lembaga Layanan Pendidikan Tinggi Wilayah II', '2026-02-25', 'Dipublikasi', '/images/balai_bahasa_lampung_1788242152957.png', NULL, 'Balai Bahasa Provinsi Lampung bertugas mengendalikan pelestarian bahasa dan sastra daerah Lampung (Dialek Api & Dialek Nyow). Lembaga ini aktif menerbitkan Kamus Bahasa Lampung, digitalisasi font Aksara Lampung (Had Lampung), standardisasi kurikulum Muatan Lokal di sekolah, serta penelitian puisi lisan tradisional Pisaan, Bandung, dan Wawancan.', 'Balai Bahasa Provinsi Lampung bertugas mengendalikan pelestarian bahasa dan sastra daerah Lampung (Dialek Api & Dialek Nyow). Lembaga ini aktif menerbitkan Kamus Bahasa Lampung, digitalisasi font Aksara Lampung (Had Lampung), standardisasi kurikulum Muatan Lokal di sekolah, serta penelitian puisi lisan tradisional Pisaan, Bandung, dan Wawancan.', 'Balai Bahasa Provinsi Lampung bertugas mengendalikan pelestarian bahasa dan sastra daerah Lampung (Dialek Api & Dialek Nyow). Lembaga ini aktif menerbitkan Kamus Bahasa Lampung, digitalisasi font Aksara Lampung (Had Lampung), standardisasi kurikulum Muatan Lokal di sekolah, serta penelitian puisi lisan tradisional Pisaan, Bandung, dan Wawancan.', 'Balai Bahasa Provinsi Lampung bertugas mengendalikan pelestarian bahasa dan sastra daerah Lampung (Dialek Api & Dialek Nyow). Lembaga ini aktif menerbitkan Kamus Bahasa Lampung, digitalisasi font Aksara Lampung (Had Lampung), standardisasi kurikulum Muatan Lokal di sekolah, serta penelitian puisi lisan tradisional Pisaan, Bandung, dan Wawancan.', 'Portal Perguruan Tinggi & Riset Lampung', NULL, 0, 0),
('seni-6', 'Gitar Tunggal & Puisi Lisan (Pisaan / Bandung)', 'Gitar Tunggal & Puisi Lisan (Pisaan / Bandung)', 'gitar-tunggal-puisi-lisan-pisaan-bandung-', 'Seni & Tradisi', 'Seluruh Provinsi Lampung', 'Seluruh Provinsi Lampung', 'Sanggar Adat & Komunitas Seni Lampung', '2026-02-01', 'Dipublikasi', '/images/gitar_tunggal.png', NULL, 'Seni pertunjukan petikan gitar akustik tunggal yang mengiringi bait-bait lantunan sastra lisan berpola pantun khas Lampung.', 'Seni pertunjukan petikan gitar akustik tunggal yang mengiringi bait-bait lantunan sastra lisan berpola pantun khas Lampung.', 'Gitar Tunggal Lampung adalah seni musik tutur di mana seorang musisi memetik gitar akustik dengan steman khusus (Steman Has/Lampung) sambil menyanyikan bait-bait Pisaan, Padiangan, atau Bandung. Liriknya berisi ujaran nasihat moral, kisah perjalanan hidup, hingga ungkapan cinta romantis muda-mudi.', 'Gitar Tunggal Lampung adalah seni musik tutur di mana seorang musisi memetik gitar akustik dengan steman khusus (Steman Has/Lampung) sambil menyanyikan bait-bait Pisaan, Padiangan, atau Bandung. Liriknya berisi ujaran nasihat moral, kisah perjalanan hidup, hingga ungkapan cinta romantis muda-mudi.', 'Katalog Warisan Budaya Takbenda (WBTb)', NULL, 0, 0),
('seni-7', 'Seni Sulam Kain Tapis Lampung', 'Seni Sulam Kain Tapis Lampung', 'seni-sulam-kain-tapis-lampung', 'Seni & Tradisi', 'Lampung Selatan, Pesawaran, Pesisir Barat, Bandar Lampung', 'Lampung Selatan, Pesawaran, Pesisir Barat, Bandar Lampung', 'Sanggar Adat & Komunitas Seni Lampung', '2026-02-01', 'Dipublikasi', '/images/tapis_lampung.jpg', NULL, 'Seni kriya tenun sulam benang emas mahakarya wanita Lampung yang bernilai estetika dan status sosial tinggi.', 'Seni kriya tenun sulam benang emas mahakarya wanita Lampung yang bernilai estetika dan status sosial tinggi.', 'Kain Tapis adalah pakaian tenun tradisional wanita Lampung berbahan katun tenun gelap yang disulam (cucuk) menggunakan benang emas atau perak. Ragam motif sakral meliputi Motif Inuh (kapal laut purba), Motif Raja Medua (flora istana), dan Motif Pucuk Rebung (pertumbuhan hidup).', 'Kain Tapis adalah pakaian tenun tradisional wanita Lampung berbahan katun tenun gelap yang disulam (cucuk) menggunakan benang emas atau perak. Ragam motif sakral meliputi Motif Inuh (kapal laut purba), Motif Raja Medua (flora istana), dan Motif Pucuk Rebung (pertumbuhan hidup).', 'Katalog Warisan Budaya Takbenda (WBTb)', NULL, 0, 0),
('war-1', 'Situs Purbakala Pugung Raharjo', 'Situs Purbakala Pugung Raharjo', 'situs-purbakala-pugung-raharjo', 'Oleh-Oleh Khas', 'Lampung', 'Lampung', 'Sentra UMKM & Kerajinan Khas Lampung', '2026-02-22', 'Dipublikasi', '/images/pugung_raharjo_1786981706314.png', NULL, 'Situs Purbakala Pugung Raharjo ditemukan pada tahun 1957 oleh warga transmigran. Kompleks purbakala seluas 30 hektar ini dikelilingi oleh benteng tanah dan parit pelindung purba ganda sepanjang 1,2 km. Di dalamnya terdapat 7 Punden Berundak purba, Menhir batu tegak, Batu Mayat (Batu Altar), Patung Arca Avalokitesvara khas pengaruh Hindu-Buddha, serta temuan keramik asing Dinasti Han, Tang, Sung, dan Ming.', 'Situs Purbakala Pugung Raharjo ditemukan pada tahun 1957 oleh warga transmigran. Kompleks purbakala seluas 30 hektar ini dikelilingi oleh benteng tanah dan parit pelindung purba ganda sepanjang 1,2 km. Di dalamnya terdapat 7 Punden Berundak purba, Menhir batu tegak, Batu Mayat (Batu Altar), Patung Arca Avalokitesvara khas pengaruh Hindu-Buddha, serta temuan keramik asing Dinasti Han, Tang, Sung, dan Ming.', 'Situs Purbakala Pugung Raharjo ditemukan pada tahun 1957 oleh warga transmigran. Kompleks purbakala seluas 30 hektar ini dikelilingi oleh benteng tanah dan parit pelindung purba ganda sepanjang 1,2 km. Di dalamnya terdapat 7 Punden Berundak purba, Menhir batu tegak, Batu Mayat (Batu Altar), Patung Arca Avalokitesvara khas pengaruh Hindu-Buddha, serta temuan keramik asing Dinasti Han, Tang, Sung, dan Ming.', 'Situs Purbakala Pugung Raharjo ditemukan pada tahun 1957 oleh warga transmigran. Kompleks purbakala seluas 30 hektar ini dikelilingi oleh benteng tanah dan parit pelindung purba ganda sepanjang 1,2 km. Di dalamnya terdapat 7 Punden Berundak purba, Menhir batu tegak, Batu Mayat (Batu Altar), Patung Arca Avalokitesvara khas pengaruh Hindu-Buddha, serta temuan keramik asing Dinasti Han, Tang, Sung, dan Ming.', 'Katalog Kerajinan & Cenderamata Lampung', NULL, 0, 0),
('war-2', 'Situs Megalitikum Batu Brak Sekala Brak', 'Situs Megalitikum Batu Brak Sekala Brak', 'situs-megalitikum-batu-brak-sekala-brak', 'Oleh-Oleh Khas', 'Lampung', 'Lampung', 'Sentra UMKM & Kerajinan Khas Lampung', '2026-02-22', 'Dipublikasi', '/images/sekala_brak_1786982171982.png', NULL, 'Situs Megalitikum Batu Brak (Batu Berak) pertama kali ditemukan oleh rekonstruksi Badan Arkeologi Palembang pada tahun 1951. Terdiri dari 40 batu altar (Dolmen), batu menhir tegak, batu uji kesaktian, dan batu pemukiman purba. Lokasi ini dipercayai sebagai tempat ritual pemujaan leluhur suku bangsa Lampung pada era peradaban asal-usul Sekala Brak.', 'Situs Megalitikum Batu Brak (Batu Berak) pertama kali ditemukan oleh rekonstruksi Badan Arkeologi Palembang pada tahun 1951. Terdiri dari 40 batu altar (Dolmen), batu menhir tegak, batu uji kesaktian, dan batu pemukiman purba. Lokasi ini dipercayai sebagai tempat ritual pemujaan leluhur suku bangsa Lampung pada era peradaban asal-usul Sekala Brak.', 'Situs Megalitikum Batu Brak (Batu Berak) pertama kali ditemukan oleh rekonstruksi Badan Arkeologi Palembang pada tahun 1951. Terdiri dari 40 batu altar (Dolmen), batu menhir tegak, batu uji kesaktian, dan batu pemukiman purba. Lokasi ini dipercayai sebagai tempat ritual pemujaan leluhur suku bangsa Lampung pada era peradaban asal-usul Sekala Brak.', 'Situs Megalitikum Batu Brak (Batu Berak) pertama kali ditemukan oleh rekonstruksi Badan Arkeologi Palembang pada tahun 1951. Terdiri dari 40 batu altar (Dolmen), batu menhir tegak, batu uji kesaktian, dan batu pemukiman purba. Lokasi ini dipercayai sebagai tempat ritual pemujaan leluhur suku bangsa Lampung pada era peradaban asal-usul Sekala Brak.', 'Katalog Kerajinan & Cenderamata Lampung', NULL, 0, 0),
('war-3', 'Makam Keramat Radin Inten II & Benteng Cempaka', 'Makam Keramat Radin Inten II & Benteng Cempaka', 'makam-keramat-radin-inten-ii-benteng-cempaka', 'Oleh-Oleh Khas', 'Lampung', 'Lampung', 'Sentra UMKM & Kerajinan Khas Lampung', '2026-02-22', 'Dipublikasi', '/images/radin_inten_portrait_1786982189901.png', NULL, 'Kompleks Cagar Budaya Makam Radin Inten II berada di lokasi bekas benteng pertahanan perang gerilya Benteng Cempaka. Radin Inten II memimpin perlawanan sengit rakyat Lampung melawan ekspansi militer kolonial Belanda dari tahun 1850 hingga gugur pada 1856. Di kompleks ini terdapat sisa sengketa parit pertahanan, sumur keramat, meriam perunggu, dan makam pahlawan nasional.', 'Kompleks Cagar Budaya Makam Radin Inten II berada di lokasi bekas benteng pertahanan perang gerilya Benteng Cempaka. Radin Inten II memimpin perlawanan sengit rakyat Lampung melawan ekspansi militer kolonial Belanda dari tahun 1850 hingga gugur pada 1856. Di kompleks ini terdapat sisa sengketa parit pertahanan, sumur keramat, meriam perunggu, dan makam pahlawan nasional.', 'Kompleks Cagar Budaya Makam Radin Inten II berada di lokasi bekas benteng pertahanan perang gerilya Benteng Cempaka. Radin Inten II memimpin perlawanan sengit rakyat Lampung melawan ekspansi militer kolonial Belanda dari tahun 1850 hingga gugur pada 1856. Di kompleks ini terdapat sisa sengketa parit pertahanan, sumur keramat, meriam perunggu, dan makam pahlawan nasional.', 'Kompleks Cagar Budaya Makam Radin Inten II berada di lokasi bekas benteng pertahanan perang gerilya Benteng Cempaka. Radin Inten II memimpin perlawanan sengit rakyat Lampung melawan ekspansi militer kolonial Belanda dari tahun 1850 hingga gugur pada 1856. Di kompleks ini terdapat sisa sengketa parit pertahanan, sumur keramat, meriam perunggu, dan makam pahlawan nasional.', 'Katalog Kerajinan & Cenderamata Lampung', NULL, 0, 0),
('war-4', 'Situs Prasasti Palas Pasemah (Sriwijaya)', 'Situs Prasasti Palas Pasemah (Sriwijaya)', 'situs-prasasti-palas-pasemah-sriwijaya-', 'Oleh-Oleh Khas', 'Lampung', 'Lampung', 'Sentra UMKM & Kerajinan Khas Lampung', '2026-02-22', 'Dipublikasi', '/images/krakatau_volcano_1786982403736.png', NULL, 'Prasasti Palas Pasemah ditemukan di tepi Way Pisang pada tahun 1956. Prasasti batu melintang ini terpahat 13 baris kalimat berbahasa Melayu Kuno beraksara Pallawa. Berisi kutukan (persumpahan) raja Sriwijaya Dapunta Hyang Sri Jayanasa terhadap wilayah Lampung yang tunduk dan setia pada kekuasaan Kedatuan Sriwijaya.', 'Prasasti Palas Pasemah ditemukan di tepi Way Pisang pada tahun 1956. Prasasti batu melintang ini terpahat 13 baris kalimat berbahasa Melayu Kuno beraksara Pallawa. Berisi kutukan (persumpahan) raja Sriwijaya Dapunta Hyang Sri Jayanasa terhadap wilayah Lampung yang tunduk dan setia pada kekuasaan Kedatuan Sriwijaya.', 'Prasasti Palas Pasemah ditemukan di tepi Way Pisang pada tahun 1956. Prasasti batu melintang ini terpahat 13 baris kalimat berbahasa Melayu Kuno beraksara Pallawa. Berisi kutukan (persumpahan) raja Sriwijaya Dapunta Hyang Sri Jayanasa terhadap wilayah Lampung yang tunduk dan setia pada kekuasaan Kedatuan Sriwijaya.', 'Prasasti Palas Pasemah ditemukan di tepi Way Pisang pada tahun 1956. Prasasti batu melintang ini terpahat 13 baris kalimat berbahasa Melayu Kuno beraksara Pallawa. Berisi kutukan (persumpahan) raja Sriwijaya Dapunta Hyang Sri Jayanasa terhadap wilayah Lampung yang tunduk dan setia pada kekuasaan Kedatuan Sriwijaya.', 'Katalog Kerajinan & Cenderamata Lampung', NULL, 0, 0),
('war-5', 'Museum Negeri Lampung \"Ruwa Jurai\"', 'Museum Negeri Lampung \"Ruwa Jurai\"', 'museum-negeri-lampung-ruwa-jurai-', 'Oleh-Oleh Khas', 'Lampung', 'Lampung', 'Sentra UMKM & Kerajinan Khas Lampung', '2026-02-22', 'Dipublikasi', '/images/tapis_lampung_1786982705291.png', NULL, 'Museum Negeri Lampung \"Ruwa Jurai\" adalah pusat dokumentasi dan konservasi warisan sejarah kebudayaan Lampung. Gedung museum menyimpan koleksi etnografika, biologika, arkeologika, numismatika, dan keramik. Artefak unggulan meliputi Bejana Perunggu Purba, Naskah Daun Lontar/Kulit Kayu beraksara Lampung (Had Lampung), busana pengantin adat Siger Pepadun & Saibatin, dan perahu tradisional Lancang.', 'Museum Negeri Lampung \"Ruwa Jurai\" adalah pusat dokumentasi dan konservasi warisan sejarah kebudayaan Lampung. Gedung museum menyimpan koleksi etnografika, biologika, arkeologika, numismatika, dan keramik. Artefak unggulan meliputi Bejana Perunggu Purba, Naskah Daun Lontar/Kulit Kayu beraksara Lampung (Had Lampung), busana pengantin adat Siger Pepadun & Saibatin, dan perahu tradisional Lancang.', 'Museum Negeri Lampung \"Ruwa Jurai\" adalah pusat dokumentasi dan konservasi warisan sejarah kebudayaan Lampung. Gedung museum menyimpan koleksi etnografika, biologika, arkeologika, numismatika, dan keramik. Artefak unggulan meliputi Bejana Perunggu Purba, Naskah Daun Lontar/Kulit Kayu beraksara Lampung (Had Lampung), busana pengantin adat Siger Pepadun & Saibatin, dan perahu tradisional Lancang.', 'Museum Negeri Lampung \"Ruwa Jurai\" adalah pusat dokumentasi dan konservasi warisan sejarah kebudayaan Lampung. Gedung museum menyimpan koleksi etnografika, biologika, arkeologika, numismatika, dan keramik. Artefak unggulan meliputi Bejana Perunggu Purba, Naskah Daun Lontar/Kulit Kayu beraksara Lampung (Had Lampung), busana pengantin adat Siger Pepadun & Saibatin, dan perahu tradisional Lancang.', 'Katalog Kerajinan & Cenderamata Lampung', NULL, 0, 0),
('war-6', 'Rumah Kayu Cagar Budaya Nuwo Balak Olok Gading', 'Rumah Kayu Cagar Budaya Nuwo Balak Olok Gading', 'rumah-kayu-cagar-budaya-nuwo-balak-olok-gading', 'Oleh-Oleh Khas', 'Lampung', 'Lampung', 'Sentra UMKM & Kerajinan Khas Lampung', '2026-02-22', 'Dipublikasi', '/images/nuwo_sesat_1786982237672.png', NULL, 'Nuwo Balak Olok Gading adalah arsitektur cagar budaya rumah panggung kayu tradisional khas bangsawan adat Lampung. Berusia lebih dari dua abad, bangunan ini terbuat dari kayu Tembesu dan Bayur murni yang dirakit tanpa menggunakan paku besi (menggunakan sistem pasak kayu dan ikatan pen). Bangunan ini berdiri kokoh melewati sapuan gelombang dan guncangan gempa bumi dahsyat letusan Krakatau tahun 1883.', 'Nuwo Balak Olok Gading adalah arsitektur cagar budaya rumah panggung kayu tradisional khas bangsawan adat Lampung. Berusia lebih dari dua abad, bangunan ini terbuat dari kayu Tembesu dan Bayur murni yang dirakit tanpa menggunakan paku besi (menggunakan sistem pasak kayu dan ikatan pen). Bangunan ini berdiri kokoh melewati sapuan gelombang dan guncangan gempa bumi dahsyat letusan Krakatau tahun 1883.', 'Nuwo Balak Olok Gading adalah arsitektur cagar budaya rumah panggung kayu tradisional khas bangsawan adat Lampung. Berusia lebih dari dua abad, bangunan ini terbuat dari kayu Tembesu dan Bayur murni yang dirakit tanpa menggunakan paku besi (menggunakan sistem pasak kayu dan ikatan pen). Bangunan ini berdiri kokoh melewati sapuan gelombang dan guncangan gempa bumi dahsyat letusan Krakatau tahun 1883.', 'Nuwo Balak Olok Gading adalah arsitektur cagar budaya rumah panggung kayu tradisional khas bangsawan adat Lampung. Berusia lebih dari dua abad, bangunan ini terbuat dari kayu Tembesu dan Bayur murni yang dirakit tanpa menggunakan paku besi (menggunakan sistem pasak kayu dan ikatan pen). Bangunan ini berdiri kokoh melewati sapuan gelombang dan guncangan gempa bumi dahsyat letusan Krakatau tahun 1883.', 'Katalog Kerajinan & Cenderamata Lampung', NULL, 0, 0),
('wil-1', 'Wilayah Kota Bandar Lampung', 'Wilayah Kota Bandar Lampung', 'wilayah-kota-bandar-lampung', 'Wilayah Administratif', 'Kota Bandar Lampung', 'Kota Bandar Lampung', 'Badan Pusat Statistik (BPS) Lampung', '2026-01-10', 'Dipublikasi', '/images/siger_lampung.png', NULL, 'Ibu Kota: Tanjungkarang Pusat, Luas: -, Populasi: -', 'Ibu Kota: Tanjungkarang Pusat, Luas: -, Populasi: -', 'Pemerintahan Daerah: Kota Bandar Lampung
Ibu Kota: Tanjungkarang Pusat
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Pemerintahan Daerah: Kota Bandar Lampung
Ibu Kota: Tanjungkarang Pusat
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Lampung Dalam Angka (BPS)', NULL, 0, 0),
('wil-10', 'Wilayah Kota Metro', 'Wilayah Kota Metro', 'wilayah-kota-metro', 'Wilayah Administratif', 'Kota Metro', 'Kota Metro', 'Badan Pusat Statistik (BPS) Lampung', '2026-01-10', 'Dipublikasi', '/images/siger_lampung.png', NULL, 'Ibu Kota: Metro Pusat, Luas: -, Populasi: -', 'Ibu Kota: Metro Pusat, Luas: -, Populasi: -', 'Pemerintahan Daerah: Kota Metro
Ibu Kota: Metro Pusat
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Pemerintahan Daerah: Kota Metro
Ibu Kota: Metro Pusat
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Lampung Dalam Angka (BPS)', NULL, 0, 0),
('wil-11', 'Wilayah Kabupaten Lampung Tengah', 'Wilayah Kabupaten Lampung Tengah', 'wilayah-kabupaten-lampung-tengah', 'Wilayah Administratif', 'Kabupaten Lampung Tengah', 'Kabupaten Lampung Tengah', 'Badan Pusat Statistik (BPS) Lampung', '2026-01-10', 'Dipublikasi', '/images/siger_lampung.png', NULL, 'Ibu Kota: Gunung Sugih, Luas: -, Populasi: -', 'Ibu Kota: Gunung Sugih, Luas: -, Populasi: -', 'Pemerintahan Daerah: Kabupaten Lampung Tengah
Ibu Kota: Gunung Sugih
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Pemerintahan Daerah: Kabupaten Lampung Tengah
Ibu Kota: Gunung Sugih
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Lampung Dalam Angka (BPS)', NULL, 0, 0),
('wil-12', 'Wilayah Kabupaten Tulang Bawang Barat', 'Wilayah Kabupaten Tulang Bawang Barat', 'wilayah-kabupaten-tulang-bawang-barat', 'Wilayah Administratif', 'Kabupaten Tulang Bawang Barat', 'Kabupaten Tulang Bawang Barat', 'Badan Pusat Statistik (BPS) Lampung', '2026-01-10', 'Dipublikasi', '/images/siger_lampung.png', NULL, 'Ibu Kota: Panaragan, Luas: -, Populasi: -', 'Ibu Kota: Panaragan, Luas: -, Populasi: -', 'Pemerintahan Daerah: Kabupaten Tulang Bawang Barat
Ibu Kota: Panaragan
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Pemerintahan Daerah: Kabupaten Tulang Bawang Barat
Ibu Kota: Panaragan
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Lampung Dalam Angka (BPS)', NULL, 0, 0),
('wil-13', 'Wilayah Kabupaten Way Kanan', 'Wilayah Kabupaten Way Kanan', 'wilayah-kabupaten-way-kanan', 'Wilayah Administratif', 'Kabupaten Way Kanan', 'Kabupaten Way Kanan', 'Badan Pusat Statistik (BPS) Lampung', '2026-01-10', 'Dipublikasi', '/images/siger_lampung.png', NULL, 'Ibu Kota: Blambangan Umpu, Luas: -, Populasi: -', 'Ibu Kota: Blambangan Umpu, Luas: -, Populasi: -', 'Pemerintahan Daerah: Kabupaten Way Kanan
Ibu Kota: Blambangan Umpu
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Pemerintahan Daerah: Kabupaten Way Kanan
Ibu Kota: Blambangan Umpu
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Lampung Dalam Angka (BPS)', NULL, 0, 0),
('wil-14', 'Wilayah Kabupaten Pringsewu', 'Wilayah Kabupaten Pringsewu', 'wilayah-kabupaten-pringsewu', 'Wilayah Administratif', 'Kabupaten Pringsewu', 'Kabupaten Pringsewu', 'Badan Pusat Statistik (BPS) Lampung', '2026-01-10', 'Dipublikasi', '/images/siger_lampung.png', NULL, 'Ibu Kota: Pringsewu, Luas: -, Populasi: -', 'Ibu Kota: Pringsewu, Luas: -, Populasi: -', 'Pemerintahan Daerah: Kabupaten Pringsewu
Ibu Kota: Pringsewu
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Pemerintahan Daerah: Kabupaten Pringsewu
Ibu Kota: Pringsewu
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Lampung Dalam Angka (BPS)', NULL, 0, 0),
('wil-15', 'Wilayah Kabupaten Mesuji', 'Wilayah Kabupaten Mesuji', 'wilayah-kabupaten-mesuji', 'Wilayah Administratif', 'Kabupaten Mesuji', 'Kabupaten Mesuji', 'Badan Pusat Statistik (BPS) Lampung', '2026-01-10', 'Dipublikasi', '/images/siger_lampung.png', NULL, 'Ibu Kota: Wiralaga Mulya, Luas: -, Populasi: -', 'Ibu Kota: Wiralaga Mulya, Luas: -, Populasi: -', 'Pemerintahan Daerah: Kabupaten Mesuji
Ibu Kota: Wiralaga Mulya
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Pemerintahan Daerah: Kabupaten Mesuji
Ibu Kota: Wiralaga Mulya
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Lampung Dalam Angka (BPS)', NULL, 0, 0),
('wil-2', 'Wilayah Kabupaten Lampung Selatan', 'Wilayah Kabupaten Lampung Selatan', 'wilayah-kabupaten-lampung-selatan', 'Wilayah Administratif', 'Kabupaten Lampung Selatan', 'Kabupaten Lampung Selatan', 'Badan Pusat Statistik (BPS) Lampung', '2026-01-10', 'Dipublikasi', '/images/siger_lampung.png', NULL, 'Ibu Kota: Kalianda, Luas: -, Populasi: -', 'Ibu Kota: Kalianda, Luas: -, Populasi: -', 'Pemerintahan Daerah: Kabupaten Lampung Selatan
Ibu Kota: Kalianda
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Pemerintahan Daerah: Kabupaten Lampung Selatan
Ibu Kota: Kalianda
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Lampung Dalam Angka (BPS)', NULL, 0, 0),
('wil-3', 'Wilayah Kabupaten Lampung Barat', 'Wilayah Kabupaten Lampung Barat', 'wilayah-kabupaten-lampung-barat', 'Wilayah Administratif', 'Kabupaten Lampung Barat', 'Kabupaten Lampung Barat', 'Badan Pusat Statistik (BPS) Lampung', '2026-01-10', 'Dipublikasi', '/images/siger_lampung.png', NULL, 'Ibu Kota: Liwa, Luas: -, Populasi: -', 'Ibu Kota: Liwa, Luas: -, Populasi: -', 'Pemerintahan Daerah: Kabupaten Lampung Barat
Ibu Kota: Liwa
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Pemerintahan Daerah: Kabupaten Lampung Barat
Ibu Kota: Liwa
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Lampung Dalam Angka (BPS)', NULL, 0, 0),
('wil-4', 'Wilayah Kabupaten Lampung Timur', 'Wilayah Kabupaten Lampung Timur', 'wilayah-kabupaten-lampung-timur', 'Wilayah Administratif', 'Kabupaten Lampung Timur', 'Kabupaten Lampung Timur', 'Badan Pusat Statistik (BPS) Lampung', '2026-01-10', 'Dipublikasi', '/images/siger_lampung.png', NULL, 'Ibu Kota: Sukadana, Luas: -, Populasi: -', 'Ibu Kota: Sukadana, Luas: -, Populasi: -', 'Pemerintahan Daerah: Kabupaten Lampung Timur
Ibu Kota: Sukadana
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Pemerintahan Daerah: Kabupaten Lampung Timur
Ibu Kota: Sukadana
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Lampung Dalam Angka (BPS)', NULL, 0, 0),
('wil-5', 'Wilayah Kabupaten Pesawaran', 'Wilayah Kabupaten Pesawaran', 'wilayah-kabupaten-pesawaran', 'Wilayah Administratif', 'Kabupaten Pesawaran', 'Kabupaten Pesawaran', 'Badan Pusat Statistik (BPS) Lampung', '2026-01-10', 'Dipublikasi', '/images/siger_lampung.png', NULL, 'Ibu Kota: Gedong Tataan, Luas: -, Populasi: -', 'Ibu Kota: Gedong Tataan, Luas: -, Populasi: -', 'Pemerintahan Daerah: Kabupaten Pesawaran
Ibu Kota: Gedong Tataan
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Pemerintahan Daerah: Kabupaten Pesawaran
Ibu Kota: Gedong Tataan
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Lampung Dalam Angka (BPS)', NULL, 0, 0),
('wil-6', 'Wilayah Kabupaten Tanggamus', 'Wilayah Kabupaten Tanggamus', 'wilayah-kabupaten-tanggamus', 'Wilayah Administratif', 'Kabupaten Tanggamus', 'Kabupaten Tanggamus', 'Badan Pusat Statistik (BPS) Lampung', '2026-01-10', 'Dipublikasi', '/images/siger_lampung.png', NULL, 'Ibu Kota: Kota Agung, Luas: -, Populasi: -', 'Ibu Kota: Kota Agung, Luas: -, Populasi: -', 'Pemerintahan Daerah: Kabupaten Tanggamus
Ibu Kota: Kota Agung
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Pemerintahan Daerah: Kabupaten Tanggamus
Ibu Kota: Kota Agung
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Lampung Dalam Angka (BPS)', NULL, 0, 0),
('wil-7', 'Wilayah Kabupaten Pesisir Barat', 'Wilayah Kabupaten Pesisir Barat', 'wilayah-kabupaten-pesisir-barat', 'Wilayah Administratif', 'Kabupaten Pesisir Barat', 'Kabupaten Pesisir Barat', 'Badan Pusat Statistik (BPS) Lampung', '2026-01-10', 'Dipublikasi', '/images/siger_lampung.png', NULL, 'Ibu Kota: Krui, Luas: -, Populasi: -', 'Ibu Kota: Krui, Luas: -, Populasi: -', 'Pemerintahan Daerah: Kabupaten Pesisir Barat
Ibu Kota: Krui
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Pemerintahan Daerah: Kabupaten Pesisir Barat
Ibu Kota: Krui
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Lampung Dalam Angka (BPS)', NULL, 0, 0),
('wil-8', 'Wilayah Kabupaten Lampung Utara', 'Wilayah Kabupaten Lampung Utara', 'wilayah-kabupaten-lampung-utara', 'Wilayah Administratif', 'Kabupaten Lampung Utara', 'Kabupaten Lampung Utara', 'Badan Pusat Statistik (BPS) Lampung', '2026-01-10', 'Dipublikasi', '/images/siger_lampung.png', NULL, 'Ibu Kota: Kotabumi, Luas: -, Populasi: -', 'Ibu Kota: Kotabumi, Luas: -, Populasi: -', 'Pemerintahan Daerah: Kabupaten Lampung Utara
Ibu Kota: Kotabumi
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Pemerintahan Daerah: Kabupaten Lampung Utara
Ibu Kota: Kotabumi
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Lampung Dalam Angka (BPS)', NULL, 0, 0),
('wil-9', 'Wilayah Kabupaten Tulang Bawang', 'Wilayah Kabupaten Tulang Bawang', 'wilayah-kabupaten-tulang-bawang', 'Wilayah Administratif', 'Kabupaten Tulang Bawang', 'Kabupaten Tulang Bawang', 'Badan Pusat Statistik (BPS) Lampung', '2026-01-10', 'Dipublikasi', '/images/siger_lampung.png', NULL, 'Ibu Kota: Menggala, Luas: -, Populasi: -', 'Ibu Kota: Menggala, Luas: -, Populasi: -', 'Pemerintahan Daerah: Kabupaten Tulang Bawang
Ibu Kota: Menggala
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Pemerintahan Daerah: Kabupaten Tulang Bawang
Ibu Kota: Menggala
Luas Wilayah: -
Jumlah Penduduk: -
Jumlah Kecamatan: -
Jumlah Desa/Kelurahan: -

Profil Wilayah:
Profil wilayah administratif otonom di Provinsi Lampung.', 'Lampung Dalam Angka (BPS)', NULL, 0, 0),
('wis-1', 'Pulau Pahawang', 'Pulau Pahawang', 'pulau-pahawang', 'Wisata & Geowisata', 'Kecamatan Marga Puhut, Kabupaten Pesawaran', 'Kecamatan Marga Puhut, Kabupaten Pesawaran', 'Dinas Pariwisata & Ekonomi Kreatif', '2026-03-01', 'Dipublikasi', '/images/pahawang_island.png', NULL, 'Destinasi Wisata Bahari & Snorkeling di Kecamatan Marga Puhut, Kabupaten Pesawaran.', 'Destinasi Wisata Bahari & Snorkeling di Kecamatan Marga Puhut, Kabupaten Pesawaran.', 'Pulau Pahawang terdiri dari Pahawang Besar dan Pahawang Kecil yang terkenal sebagai surga selam bawah laut (snorkeling & diving). Menawarkan keindahan taman terumbu karang alami, penangkaran Ikan Badut (Amphiprioninae / Nemo), pasir timbul Pahawang Kecil, dan perairan tenang jernih.

Daya Tarik Utama: -
Aksesibilitas: -', 'Pulau Pahawang terdiri dari Pahawang Besar dan Pahawang Kecil yang terkenal sebagai surga selam bawah laut (snorkeling & diving). Menawarkan keindahan taman terumbu karang alami, penangkaran Ikan Badut (Amphiprioninae / Nemo), pasir timbul Pahawang Kecil, dan perairan tenang jernih.

Daya Tarik Utama: -
Aksesibilitas: -', 'Peta Geowisata & Ekowisata Bahari Lampung', NULL, 0, 0),
('wis-2', 'Pantai Gigi Hiu (Pegadungan)', 'Pantai Gigi Hiu (Pegadungan)', 'pantai-gigi-hiu-pegadungan-', 'Wisata & Geowisata', 'Desa Pegadungan, Kecamatan Kelumbayan, Kabupaten Tanggamus', 'Desa Pegadungan, Kecamatan Kelumbayan, Kabupaten Tanggamus', 'Dinas Pariwisata & Ekonomi Kreatif', '2026-03-01', 'Dipublikasi', '/images/gigi_hiu_beach.jpg', NULL, 'Destinasi Wisata Alam & Geowisata di Desa Pegadungan, Kecamatan Kelumbayan, Kabupaten Tanggamus.', 'Destinasi Wisata Alam & Geowisata di Desa Pegadungan, Kecamatan Kelumbayan, Kabupaten Tanggamus.', 'Pantai Gigi Hiu (dikenal juga sebagai Pantai Batu Layar) menyuguhkan bentang alam geowisata yang langka berupa deretan tebing karang lancip dan tajam menjulang hingga 15–30 meter yang diterjang ombak samudra lepas, menciptakan pemandangan fotogenik ikonik kelas dunia.

Daya Tarik Utama: -
Aksesibilitas: -', 'Pantai Gigi Hiu (dikenal juga sebagai Pantai Batu Layar) menyuguhkan bentang alam geowisata yang langka berupa deretan tebing karang lancip dan tajam menjulang hingga 15–30 meter yang diterjang ombak samudra lepas, menciptakan pemandangan fotogenik ikonik kelas dunia.

Daya Tarik Utama: -
Aksesibilitas: -', 'Peta Geowisata & Ekowisata Bahari Lampung', NULL, 0, 0),
('wis-3', 'Teluk Kiluan', 'Teluk Kiluan', 'teluk-kiluan', 'Wisata & Geowisata', 'Desa Kiluan Negeri, Kelumbayan Barat, Kabupaten Tanggamus', 'Desa Kiluan Negeri, Kelumbayan Barat, Kabupaten Tanggamus', 'Dinas Pariwisata & Ekonomi Kreatif', '2026-03-01', 'Dipublikasi', '/images/teluk_kiluan.png', NULL, 'Destinasi Wisata Bahari & Ekowisata Fauna di Desa Kiluan Negeri, Kelumbayan Barat, Kabupaten Tanggamus.', 'Destinasi Wisata Bahari & Ekowisata Fauna di Desa Kiluan Negeri, Kelumbayan Barat, Kabupaten Tanggamus.', 'Teluk Kiluan adalah suaka ekowisata perairan terbuka tempat singgah kawanan ratusan Lumba-Lumba Paruh Panjang (Stenella longirostris) dan Lumba-Lumba Hidung Botol. Wisatawan diajak berlayar ke tengah samudra menggunakan perahu jukung tradisional untuk menyaksikan lumba-lumba melompat bebas.

Daya Tarik Utama: -
Aksesibilitas: -', 'Teluk Kiluan adalah suaka ekowisata perairan terbuka tempat singgah kawanan ratusan Lumba-Lumba Paruh Panjang (Stenella longirostris) dan Lumba-Lumba Hidung Botol. Wisatawan diajak berlayar ke tengah samudra menggunakan perahu jukung tradisional untuk menyaksikan lumba-lumba melompat bebas.

Daya Tarik Utama: -
Aksesibilitas: -', 'Peta Geowisata & Ekowisata Bahari Lampung', NULL, 0, 0),
('wis-4', 'Pantai Tanjung Setia Krui', 'Pantai Tanjung Setia Krui', 'pantai-tanjung-setia-krui', 'Wisata & Geowisata', 'Pekon Tanjung Setia, Kecamatan Pesisir Selatan, Kabupaten Pesisir Barat', 'Pekon Tanjung Setia, Kecamatan Pesisir Selatan, Kabupaten Pesisir Barat', 'Dinas Pariwisata & Ekonomi Kreatif', '2026-03-01', 'Dipublikasi', '/images/tanjung_setia_beach.jpg', NULL, 'Destinasi Wisata Bahari & Surfing Dunia di Pekon Tanjung Setia, Kecamatan Pesisir Selatan, Kabupaten Pesisir Barat.', 'Destinasi Wisata Bahari & Surfing Dunia di Pekon Tanjung Setia, Kecamatan Pesisir Selatan, Kabupaten Pesisir Barat.', 'Pantai Tanjung Setia Krui berada tepat pada jalur ombak Samudra Hindia yang menghasilkan gulungan ombak konsisten tinggi (Left-hander wave) mencapai 4 hingga 7 meter. Menjadi tuan rumah kejuaraan berselancar dunia World Surf League (WSL) Krui Pro setiap tahunnya.

Daya Tarik Utama: -
Aksesibilitas: -', 'Pantai Tanjung Setia Krui berada tepat pada jalur ombak Samudra Hindia yang menghasilkan gulungan ombak konsisten tinggi (Left-hander wave) mencapai 4 hingga 7 meter. Menjadi tuan rumah kejuaraan berselancar dunia World Surf League (WSL) Krui Pro setiap tahunnya.

Daya Tarik Utama: -
Aksesibilitas: -', 'Peta Geowisata & Ekowisata Bahari Lampung', NULL, 0, 0),
('wis-5', 'Danau Ranau & Gunung Seminung', 'Danau Ranau & Gunung Seminung', 'danau-ranau-gunung-seminung', 'Wisata & Geowisata', 'Kecamatan Lumbok Seminung, Kabupaten Lampung Barat', 'Kecamatan Lumbok Seminung, Kabupaten Lampung Barat', 'Dinas Pariwisata & Ekonomi Kreatif', '2026-03-01', 'Dipublikasi', '/images/danau_ranau.png', NULL, 'Destinasi Wisata Alam & Gunung di Kecamatan Lumbok Seminung, Kabupaten Lampung Barat.', 'Destinasi Wisata Alam & Gunung di Kecamatan Lumbok Seminung, Kabupaten Lampung Barat.', 'Danau Ranau adalah danau vulkano-tektonik terbesar kedua di Sumatra (luas 125.9 km²) yang terletak di perbatasan Lampung Barat dan Ogan Komering Ulu Selatan. Danau berair jernih kebiruan ini diapit oleh keanggungan Gunung Seminung (1.881 mdpl) dan pemandian air panas alami.

Daya Tarik Utama: -
Aksesibilitas: -', 'Danau Ranau adalah danau vulkano-tektonik terbesar kedua di Sumatra (luas 125.9 km²) yang terletak di perbatasan Lampung Barat dan Ogan Komering Ulu Selatan. Danau berair jernih kebiruan ini diapit oleh keanggungan Gunung Seminung (1.881 mdpl) dan pemandian air panas alami.

Daya Tarik Utama: -
Aksesibilitas: -', 'Peta Geowisata & Ekowisata Bahari Lampung', NULL, 0, 0),
('wis-6', 'Air Terjun Way Lalaan', 'Air Terjun Way Lalaan', 'air-terjun-way-lalaan', 'Wisata & Geowisata', 'Kecamatan Kota Agung Timur, Kabupaten Tanggamus', 'Kecamatan Kota Agung Timur, Kabupaten Tanggamus', 'Dinas Pariwisata & Ekonomi Kreatif', '2026-03-01', 'Dipublikasi', '/images/way_lalaan_waterfall.jpg', NULL, 'Destinasi Wisata Alam & Geowisata di Kecamatan Kota Agung Timur, Kabupaten Tanggamus.', 'Destinasi Wisata Alam & Geowisata di Kecamatan Kota Agung Timur, Kabupaten Tanggamus.', 'Air Terjun Way Lalaan adalah objek wisata air terjun bertingkat legendaris di kaki Gunung Tanggamus yang sudah ditata sejak masa pemerintahan kolonial Belanda tahun 1937. Gemericik air jernih jatuh dari ketinggian 11 meter menembus kolam tebing batu hitam yang asri.

Daya Tarik Utama: -
Aksesibilitas: -', 'Air Terjun Way Lalaan adalah objek wisata air terjun bertingkat legendaris di kaki Gunung Tanggamus yang sudah ditata sejak masa pemerintahan kolonial Belanda tahun 1937. Gemericik air jernih jatuh dari ketinggian 11 meter menembus kolam tebing batu hitam yang asri.

Daya Tarik Utama: -
Aksesibilitas: -', 'Peta Geowisata & Ekowisata Bahari Lampung', NULL, 0, 0),
('wis-7', 'Ekowisata Pusat Konservasi Gajah Way Kambas', 'Ekowisata Pusat Konservasi Gajah Way Kambas', 'ekowisata-pusat-konservasi-gajah-way-kambas', 'Wisata & Geowisata', 'Labuhan Ratu, Kabupaten Lampung Timur', 'Labuhan Ratu, Kabupaten Lampung Timur', 'Dinas Pariwisata & Ekonomi Kreatif', '2026-03-01', 'Dipublikasi', '/images/way_kambas_elephant.jpg', NULL, 'Destinasi Ekowisata & Eko-Edukasi di Labuhan Ratu, Kabupaten Lampung Timur.', 'Destinasi Ekowisata & Eko-Edukasi di Labuhan Ratu, Kabupaten Lampung Timur.', 'Pusat Konservasi Gajah (PKG) Taman Nasional Way Kambas menyuguhkan ekowisata eko-edukasi di mana pengunjung dapat berinteraksi langsung dengan mamalia terbesar Sumatra. Wisatawan dapat memandikan gajah di sungai, memberi makan, serta mempelajari perilaku sosial gajah.

Daya Tarik Utama: -
Aksesibilitas: -', 'Pusat Konservasi Gajah (PKG) Taman Nasional Way Kambas menyuguhkan ekowisata eko-edukasi di mana pengunjung dapat berinteraksi langsung dengan mamalia terbesar Sumatra. Wisatawan dapat memandikan gajah di sungai, memberi makan, serta mempelajari perilaku sosial gajah.

Daya Tarik Utama: -
Aksesibilitas: -', 'Peta Geowisata & Ekowisata Bahari Lampung', NULL, 0, 0),
('wis-8', 'Puncak Mas & Teropong Kota Bandar Lampung', 'Puncak Mas & Teropong Kota Bandar Lampung', 'puncak-mas-teropong-kota-bandar-lampung', 'Wisata & Geowisata', 'Kelurahan Sukadanaham, Kecamatan Tanjungkarang Barat, Kota Bandar Lampung', 'Kelurahan Sukadanaham, Kecamatan Tanjungkarang Barat, Kota Bandar Lampung', 'Dinas Pariwisata & Ekonomi Kreatif', '2026-03-01', 'Dipublikasi', '/images/puncak_mas.png', NULL, 'Destinasi Wisata Perkotaan & Rekreasi di Kelurahan Sukadanaham, Kecamatan Tanjungkarang Barat, Kota Bandar Lampung.', 'Destinasi Wisata Perkotaan & Rekreasi di Kelurahan Sukadanaham, Kecamatan Tanjungkarang Barat, Kota Bandar Lampung.', 'Puncak Mas Sukadanaham menawarkan destinasi rekreasi keluarga di atas perbukitan Kota Bandar Lampung. Menyajikan pemandangan lanskap (citylight) Kota Bandar Lampung dan garis pantai Teluk Lampung dari ketinggian, dilengkapi wahana rumah pohon, sepeda gantung, dan kafe outdoor.

Daya Tarik Utama: -
Aksesibilitas: -', 'Puncak Mas Sukadanaham menawarkan destinasi rekreasi keluarga di atas perbukitan Kota Bandar Lampung. Menyajikan pemandangan lanskap (citylight) Kota Bandar Lampung dan garis pantai Teluk Lampung dari ketinggian, dilengkapi wahana rumah pohon, sepeda gantung, dan kafe outdoor.

Daya Tarik Utama: -
Aksesibilitas: -', 'Peta Geowisata & Ekowisata Bahari Lampung', NULL, 0, 0);
CREATE TABLE `buku_lampung` (
  `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `kategori_id` bigint(20) UNSIGNED DEFAULT NULL,
  `penulis_id` bigint(20) UNSIGNED DEFAULT NULL,
  `penerbit_id` bigint(20) UNSIGNED DEFAULT NULL,
  `judul_buku` varchar(255) NOT NULL,
  `slug` varchar(191) NOT NULL UNIQUE,
  `tahun_terbit` int(11) NOT NULL DEFAULT 2024,
  `isbn` varchar(100) DEFAULT NULL,
  `jumlah_halaman` varchar(50) DEFAULT '200 Halaman',
  `bahasa_naskah` varchar(100) DEFAULT 'Bahasa Indonesia & Aksara Lampung',
  `wilayah_lampung` varchar(100) DEFAULT 'Lampung',
  `aksara_lampung` varchar(100) DEFAULT 'ꤰꤱꤲꤳ (KaGaNga)',
  `abstrak` text DEFAULT NULL,
  `isi_naskah` longtext DEFAULT NULL,
  `poin_keunggulan` json DEFAULT NULL,
  `gambar_sampul` varchar(255) DEFAULT NULL,
  `jumlah_dibaca` bigint(20) UNSIGNED DEFAULT 0,
  `is_bestseller` tinyint(1) DEFAULT 0,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_buku_kategori` (`kategori_id`),
  KEY `fk_buku_penulis` (`penulis_id`),
  KEY `fk_buku_penerbit` (`penerbit_id`),
  CONSTRAINT `fk_buku_kategori` FOREIGN KEY (`kategori_id`) REFERENCES `kategori_buku` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_buku_penulis` FOREIGN KEY (`penulis_id`) REFERENCES `penulis` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_buku_penerbit` FOREIGN KEY (`penerbit_id`) REFERENCES `penerbit` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `buku_lampung` (`id`, `kategori_id`, `penulis_id`, `penerbit_id`, `judul_buku`, `slug`, `tahun_terbit`, `isbn`, `jumlah_halaman`, `bahasa_naskah`, `wilayah_lampung`, `aksara_lampung`, `abstrak`, `isi_naskah`, `poin_keunggulan`, `gambar_sampul`, `jumlah_dibaca`, `is_bestseller`) VALUES
(1, 1, 6, 7, 'Sejarah & Kebudayaan Lampung: Dari Sekala Brak ke Lampung Modern', 'sejarah-kebudayaan-lampung-sekala-brak', 2023, 'ISBN 978-602-5123-01-4', '280 Halaman', 'Bahasa Indonesia & Aksara Lampung', 'Sekala Brak, Lampung Barat', 'ꤰꤱꤲꤳ (KaGaNga)', 'Dokumentasi komprehensif perjalanan rumpun Sekala Brak, tata adat Pepadun & Saibatin, serta transformasi sejarah Lampung.', '<h1>Sejarah & Kebudayaan Lampung</h1><p>Buku ini menguraikan asal usul rumpun Sekala Brak dan perkembangan dua pilar adat Pepadun dan Saibatin.</p>', '["Sejarah Rumpun Sekala Brak", "Dualisme Adat Pepadun & Saibatin", "Transformasi Budaya Modern"]', 'sejarah_lampung.jpg', 1850, 1),
(2, 3, 7, 8, 'Kamus Lengkap Bahasa Lampung Dialek A & O', 'kamus-lengkap-bahasa-lampung-dialek-a-o', 2022, 'ISBN 978-602-5881-22-9', '340 Halaman', 'Bahasa Lampung Dialek Api & Nyow', 'Seluruh Wilayah Lampung', 'ꤰꤱꤲꤳ (KaGaNga)', 'Perbandingan kosakata dialek Belalau (A) dan Abung (O) beserta pedoman tata penulisan Aksara Kaganga Lampung.', '<h1>Kamus Lengkap Bahasa Lampung</h1><p>Memuat rincian kosakata dialek Belalau (Api) dan Abung (Nyow) beserta tata bahasa dan Had Lampung.</p>', '["Kosakata Lengkap Dialek A & O", "20 Induk Aksara & Anak Aksara", "Panduan Kalimat Percakapan"]', 'kamus_lampung.jpg', 1420, 1),
(3, 6, 6, 9, 'Warisan Kuliner Khas Lampung: Resep & Nilai Filosofis', 'warisan-kuliner-khas-lampung-resep-filosofis', 2026, 'ISBN 978-623-8819-10-8', '210 Halaman', 'Bahasa Indonesia', 'Pesisir & Pedalaman Lampung', 'ꤰꤱꤲꤳ (KaGaNga)', 'Kajian akademik mengenai asal-usul Seruit, Gulai Taboh, Sekubal, serta tata cara Nyeruit dalam persaudaraan Lampung.', '<h1>Warisan Kuliner Khas Lampung</h1><p>Resep dan makna antropologis di balik tradisi makan bersama Nyeruit dan masakan khas Lampung.</p>', '["Resep Otentik Seruit & Gulai Taboh", "Nilai Persaudaraan Nyeruit", "Kajian Gizi Kuliner Tradisional"]', 'kuliner_lampung.jpg', 1650, 1),
(4, 9, 6, 6, 'Inventarisasi Kudapan & Minuman Tradisional Lampung', 'inventarisasi-kudapan-minuman-tradisional-lampung', 2026, 'ISBN 978-623-8819-11-5', '225 Halaman', 'Bahasa Indonesia', 'Bandar Lampung & Pesisir', 'ꤰꤱꤲꤳ (KaGaNga)', 'Katalog resep autentik dan analisis sejarah kue Tat, Bebai Makhing, Babang, Lempok Durian, Sekubal, dan Es Serbat Kweni.', '<h1>Inventarisasi Kudapan & Minuman</h1><p>Dokumentasi sejarah dan panduan pembuatan kue-kue tradisional dan minuman legendaris Lampung.</p>', '["Kue Tat & Lempok Durian Murni", "Bebai Makhing & Kue Babang", "Es Serbat Kweni & Kopi Liwa"]', 'kudapan_lampung.jpg', 1510, 1),
(5, 2, 8, 2, 'Etnografi Masyarakat Adat Pepadun & Saibatin Lampung', 'etnografi-masyarakat-adat-pepadun-saibatin', 2021, 'ISBN 978-623-7112-09-5', '410 Halaman', 'Bahasa Indonesia', 'Lampung Barat & Lampung Timur', 'ꤰꤱꤲꤳ (KaGaNga)', 'Studi mendalam tata kelola adat, sistem kepemimpinan pepadun (Begawi), serta hierarki keadatana Saibatin.', '<h1>Etnografi Masyarakat Adat Pepadun & Saibatin</h1><p>Membedah struktur sosial adat istiadat, gelar adat (Adok), upacara Begawi Cakak Pepadun, dan tenun Kain Tapis.</p>', '["Komparasi Saibatin & Pepadun", "Hierarki Gelar Adat Adok", "Prosesi Begawi Cakak Pepadun"]', 'etnografi_lampung.jpg', 1980, 1),
(6, 4, 9, 10, 'Biografi Pahlawan Nasional Radin Inten II (1834-1856)', 'biografi-pahlawan-nasional-radin-inten-ii', 2020, 'ISBN 978-602-5123-05-2', '248 Halaman', 'Bahasa Indonesia', 'Kalianda, Lampung Selatan', 'ꤰꤱꤲꤳ (KaGaNga)', 'Rekaman sejarah perlawanan Benteng Cempaka Radin Inten II melawan agresi kolonial Belanda di Lampung Selatan.', '<h1>Biografi Pahlawan Nasional Radin Inten II</h1><p>Ulasan taktik perang benteng di lereng Gunung Rajabasa dan perjuangan Radin Inten II.</p>', '["Peta Perang Benteng Cempaka", "Arsip Dokumen Kolonial", "Silsilah Pahlawan Radin Inten"]', 'radin_intan.jpg', 2100, 1),
(7, 8, 10, 11, 'Atlas Wisata Bahari & Geowisata Lampung', 'atlas-wisata-bahari-geowisata-lampung', 2024, 'ISBN 978-623-9005-50-2', '190 Halaman', 'Bahasa Indonesia & Inggris', 'Seluruh Destinasi Wisata Lampung', 'ꤰꤱꤲꤳ (KaGaNga)', 'Panduan destinasi unggulan Pahawang, Gigi Hiu, Teluk Kiluan, Tanjung Setia Krui, serta rute geowisata Krakatau.', '<h1>Atlas Wisata Bahari & Geowisata Lampung</h1><p>Panduan lengkap geowisata dan ekowisata bahari kelas dunia di Provinsi Lampung.</p>', '["Spot Snorkeling Pahawang", "Tebing Karang Gigi Hiu", "Atraksi Lumba-Lumba Kiluan"]', 'atlas_wisata.jpg', 1350, 0),
(8, 13, 11, 12, 'Konservasi Taman Nasional Way Kambas & Ekosistem Hutan', 'konservasi-taman-nasional-way-kambas', 2023, 'ISBN 978-602-4450-90-0', '260 Halaman', 'Bahasa Indonesia', 'Labuhan Ratu, Lampung Timur', 'ꤰꤱꤲꤳ (KaGaNga)', 'Riset perlindungan habitat Gajah & Badak Sumatra, keanekaragaman hayati rawa air tawar, dan restorasi hutan.', '<h1>Konservasi Taman Nasional Way Kambas</h1><p>Kajian perlindungan fauna langka endemik Sumatra dan ekosistem hutan rawa.</p>', '["Pusat Konservasi Gajah", "Pelestarian Badak Sumatra", "Restorasi Ekosistem Rawa"]', 'way_kambas.jpg', 1180, 0),
(9, 17, 12, 13, 'Katalog Cagar Budaya & Situs Megalitikum Lampung', 'katalog-cagar-budaya-situs-megalitikum-lampung', 2022, 'ISBN 978-623-7112-15-6', '230 Halaman', 'Bahasa Indonesia', 'Pugung Raharjo & Batu Brak', 'ꤰꤱꤲꤳ (KaGaNga)', 'Dokumentasi Situs Pugung Raharjo, Batu Brak Liwa, Prasasti Palas Pasemah, dan Arsitektur Nuwo Sesat.', '<h1>Katalog Cagar Budaya & Situs Megalitikum</h1><p>Inventarisasi arkeologi situs purbakala megalitikum dan arsitektur kuno Lampung.</p>', '["Kompleks Megalitikum Batu Brak", "Taman Purbakala Pugung Raharjo", "Prasasti Palas Pasemah"]', 'cagar_budaya.jpg', 1290, 0),
(10, 7, 13, 14, 'Direktori Wilayah Administratif & Otonomi Lampung', 'direktori-wilayah-administratif-otonomi-lampung', 2024, 'ISBN 978-623-8819-20-7', '350 Halaman', 'Bahasa Indonesia', '15 Kabupaten/Kota Lampung', 'ꤰꤱꤲꤳ (KaGaNga)', 'Profil 15 Kabupaten/Kota, peta wilayah, statistik kecamatan, desa/pekon, serta komoditas unggulan daerah.', '<h1>Direktori Wilayah Administratif Lampung</h1><p>Data geografi, demografi, potensi ekonomi, dan pembagian wilayah administrasi Lampung.</p>', '["Profil 15 Kabupaten/Kota", "Potensi Komoditas Daerah", "Statistik Wilayah & Pekon"]', 'direktori_wilayah.jpg', 990, 0),
(11, 5, 14, 15, 'Seni Musik Tradisional Gitar Tunggal & Tari Melinting', 'seni-musik-tradisional-gitar-tunggal-tari-melinting', 2021, 'ISBN 978-602-5881-30-4', '175 Halaman', 'Bahasa Indonesia', 'Melinting, Lampung Timur', 'ꤰꤱꤲꤳ (KaGaNga)', 'Notasi instrumen Gitar Tunggal, Cangget Agung, dan struktur gerak Tari Melinting warisan Kerajaan Melinting.', '<h1>Seni Musik & Tari Tradisional Lampung</h1><p>Dokumentasi seni pertunjukan, petikan gitar tunggal, dan tarian sakral keraton Melinting.</p>', '["Notasi Musik Gitar Tunggal", "Ragam Gerak Tari Melinting", "Sejarah Sastra Tutur"]', 'seni_tradisi.jpg', 1430, 0),
(12, 12, 15, 16, 'Perkembangan Perguruan Tinggi & Sains Lampung', 'perkembangan-perguruan-tinggi-sains-lampung', 2024, 'ISBN 978-623-9005-61-8', '290 Halaman', 'Bahasa Indonesia', 'Bandar Lampung & Lampung Selatan', 'ꤰꤱꤲꤳ (KaGaNga)', 'Peta jalan inovasi teknologi astronomi OAIL ITERA, riset agribisnis UNILA, dan jaringan kampus Lampung.', '<h1>Perkembangan Perguruan Tinggi & Sains</h1><p>Profil riset unggulan UNILA, ITERA, UIN Raden Inten, dan fasilitas OAIL.</p>', '["Observatorium OAIL ITERA", "Riset Agribisnis UNILA", "UI GreenMetric UIN"]', 'pendidikan_sains.jpg', 1120, 0),
(13, 18, 16, 17, 'Masterplan Strategis Lampung Masa Depan 2045', 'masterplan-strategis-lampung-masa-depan-2045', 2025, 'ISBN 978-623-8819-33-7', '310 Halaman', 'Bahasa Indonesia', 'Provinsi Lampung', 'ꤰꤱꤲꤳ (KaGaNga)', 'Rencana induk Bakauheni Harbour City, pengembangan energi geothermal, pertanian presisi IoT, & AI budaya.', '<h1>Masterplan Strategis Lampung Masa Depan 2045</h1><p>Visi pembangunan berkelanjutan, Bakauheni Harbour City, dan digitalisasi budaya.</p>', '["Bakauheni Harbour City (BHC)", "Energi Panas Bumi Geothermal", "Pertanian Presisi IoT & AI"]', 'lampung_masa_depan.jpg', 1670, 1),
(14, 19, 17, 18, 'Laporan Statistik & Indikator Ekonomi PDRB Lampung', 'laporan-statistik-indikator-ekonomi-pdrb-lampung', 2024, 'ISBN 978-602-5123-18-2', '280 Halaman', 'Bahasa Indonesia', 'Provinsi Lampung', 'ꤰꤱꤲꤳ (KaGaNga)', 'Publikasi resmi indikator makro ekonomi, angka PDRB, pertumbuhan sektor agribisnis, serta statistik ekspor impor Lampung.', '<h1>Laporan Statistik & Indikator Ekonomi PDRB</h1><p>Data PDRB, ekspor komoditas kopi dan lada, serta struktur ekonomi agribisnis.</p>', '["Pertumbuhan PDRB Makro", "Ekspor Kopi Robusta & Nanas", "Analisis Sektor Agribisnis"]', 'laporan_statistik.jpg', 1040, 0),
(15, 11, 18, 19, 'Katalog Produk Unggulan, Kain Tapis & Oleh-Oleh Khas Lampung', 'katalog-produk-unggulan-kain-tapis-oleh-oleh', 2024, 'ISBN 978-623-7112-22-4', '200 Halaman', 'Bahasa Indonesia', 'Sentra UMKM Lampung', 'ꤰꤱꤲꤳ (KaGaNga)', 'Panduan komprehensif sentra kerajinan Tapis, Kopi Robusta Tanggamus/Liwa, Lada Hitam, Keripik Pisang Gang PU, dan suvenir khas Lampung.', '<h1>Katalog Produk Unggulan & Oleh-Oleh</h1><p>Sentra pengrajin Kain Tapis, kopi robusta, keripik pisang, dan suvenir khas Siger.</p>', '["Motif Geometris Kain Tapis", "Sentra Keripik Pisang Gang PU", "Kopi Robusta Liwa & Tanggamus"]', 'katalog_tapis.jpg', 1580, 0),
(16, 16, 19, 20, 'Antologi Peribahasa, Pantun & Dialek Sastra Lisan Lampung', 'antologi-peribahasa-pantun-dialek-sastra-lisan', 2023, 'ISBN 978-602-5881-41-0', '220 Halaman', 'Bahasa Lampung & Indonesia', 'Seluruh Wilayah Lampung', 'ꤰꤱꤲꤳ (KaGaNga)', 'Kumpulan peribahasa kuno (Pisaan, Pepacur), pantun adat pepadun-saibatin, dan dokumentasi ragam dialek bahasa lisan Lampung.', '<h1>Antologi Peribahasa & Pantun Lampung</h1><p>Khazanah sastra lisan, ungkapan hikmah peribahasa, pantun Segata, dan istilah bahasa gaul.</p>', '["Ungkapan Hikmah Peribahasa Adat", "Pantun Segata Menganai Bebai", "Kamus Bahasa Gaul Anak Muda"]', 'peribahasa_pantun.jpg', 1390, 0),
(17, 10, 20, 4, 'Tata Ritual Adat Daur Hidup: Kelahiran, Perkawinan & Kematian Lampung', 'tata-ritual-adat-daur-hidup-kelahiran-perkawinan-kematian', 2024, 'ISBN 978-623-8819-44-3', '260 Halaman', 'Bahasa Indonesia', 'Lampung Barat & Pedalaman', 'ꤰꤱꤲꤳ (KaGaNga)', 'Panduan pelaksanaan ritual adat Manjau, Begawi Ageng perkawinan, upacara kelahiran bayi (Ngebabakh), dan tata cara kematian.', '<h1>Tata Ritual Adat Daur Hidup Lampung</h1><p>Urutan prosesi adat daur hidup manusia dari kelahiran, perkawinan Begawi, hingga selamatan kematian.</p>', '["Ritual Kelahiran Ngebabakh", "Tata Upacara Begawi Perkawinan", "Tata Cara Selamatan Adat"]', 'daur_hidup_adat.jpg', 1470, 0);

-- --------------------------------------------------------
-- 6. TABEL DOKUMEN REPOSITORI PDF (PERPUSTAKAAN DIGITAL - BERELASI LANGSUNG)
-- --------------------------------------------------------
DROP TABLE IF EXISTS `buku_referensi_pdf`;
CREATE TABLE `buku_referensi_pdf` (
  `id` varchar(100) NOT NULL,
  `buku_id` bigint(20) UNSIGNED DEFAULT NULL,
  `kategori_id` bigint(20) UNSIGNED DEFAULT NULL,
  `penulis_id` bigint(20) UNSIGNED DEFAULT NULL,
  `penerbit_id` bigint(20) UNSIGNED DEFAULT NULL,
  `judul` varchar(255) NOT NULL,
  `penulis` varchar(191) NOT NULL DEFAULT 'Tim Administrasi Ensiklopedia',
  `tahun` int(11) NOT NULL DEFAULT 2024,
  `kategori` varchar(191) NOT NULL DEFAULT 'Sejarah & Peninggalan',
  `penerbit` varchar(191) NOT NULL DEFAULT 'Pustaka Ensiklopedia Lampung Press',
  `ukuran` varchar(50) DEFAULT '3.5 MB',
  `file_pdf` longtext DEFAULT NULL,
  `ringkasan` text NOT NULL,
  `has_indexed_db` tinyint(1) DEFAULT 0,
  `jumlah_unduh` int(11) DEFAULT 0,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_pdf_buku` (`buku_id`),
  KEY `fk_pdf_kategori` (`kategori_id`),
  KEY `fk_pdf_penulis` (`penulis_id`),
  KEY `fk_pdf_penerbit` (`penerbit_id`),
  CONSTRAINT `fk_pdf_buku` FOREIGN KEY (`buku_id`) REFERENCES `artikel_pengetahuan` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_pdf_kategori` FOREIGN KEY (`kategori_id`) REFERENCES `kategori_buku` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_pdf_penulis` FOREIGN KEY (`penulis_id`) REFERENCES `penulis` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_pdf_penerbit` FOREIGN KEY (`penerbit_id`) REFERENCES `penerbit` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `buku_referensi_pdf` (`id`, `buku_id`, `kategori_id`, `penulis_id`, `penerbit_id`, `judul`, `penulis`, `tahun`, `kategori`, `penerbit`, `ukuran`, `file_pdf`, `ringkasan`, `has_indexed_db`, `jumlah_unduh`) VALUES
('pdf-1', 1, 1, 6, 7, 'Sejarah & Kebudayaan Lampung: Dari Sekala Brak ke Lampung Modern', 'Prof. Admi Syarif, Ph.D. & Tim Peneliti', 2023, 'Sejarah & Peninggalan', 'Pustaka Lampung Press', '4.8 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Dokumentasi komprehensif perjalanan rumpun Sekala Brak, tata adat Pepadun & Saibatin, serta transformasi sejarah Lampung.', 0, 320),
('pdf-2', 2, 3, 7, 8, 'Kamus Lengkap Bahasa Lampung Dialek A & O', 'Drs. H. M. Said Ja\'far & Tim Linguistik', 2022, 'Bahasa & Sastra', 'Dinas Pendidikan & Kebudayaan Lampung', '3.2 MB', '/pdf/Kamus_Bahasa_Lampung.pdf', 'Perbandingan kosakata dialek Belalau (A) dan Abung (O) beserta pedoman tata penulisan Aksara Kaganga Lampung.', 0, 245),
('pdf-3', 3, 6, 6, 9, 'Warisan Kuliner Khas Lampung: Resep & Nilai Filosofis', 'Prof. Admi Syarif, Ph.D.', 2026, 'Kuliner Tradisional', 'Lampung Culture Heritage Institute', '5.1 MB', '/pdf/Kuliner_Lampung_Admi_Syarif.pdf', 'Kajian akademik mengenai asal-usul Seruit, Gulai Taboh, Sekubal, serta tata cara Nyeruit dalam persaudaraan Lampung.', 0, 190),
('pdf-4', 4, 9, 6, 6, 'Inventarisasi Kudapan & Minuman Tradisional Lampung', 'Prof. Admi Syarif, Ph.D.', 2026, 'Kudapan Kue dan Minuman Khas Lampung', 'Prof. Admi Syarif, Ph.D. Press & Unila', '4.8 MB', '/pdf/Kuliner_dan_Kudapan_Lampung.pdf', 'Katalog resep autentik dan analisis sejarah kue Tat, Bebai Makhing, Babang, Lempok Durian, Sekubal, dan Es Serbat Kweni.', 0, 280),
('pdf-5', 5, 2, 8, 2, 'Etnografi Masyarakat Adat Pepadun & Saibatin Lampung', 'Dr. Mukhlis Basri, M.Si.', 2021, 'Tentang Lampung', 'Universitas Lampung Press', '4.2 MB', '/pdf/Etnografi_Masyarakat_Adat_Lampung.pdf', 'Studi mendalam tata kelola adat, sistem kepemimpinan pepadun (Begawi), serta hierarki keadatana Saibatin.', 0, 410),
('pdf-6', 6, 4, 9, 10, 'Biografi Pahlawan Nasional Radin Inten II (1834-1856)', 'Drs. Suparman Kromo', 2020, 'Tokoh & Peneliti Lampung', 'Dinas Kebudayaan Provinsi Lampung', '3.8 MB', '/pdf/Biografi_Radin_Inten_II.pdf', 'Rekaman sejarah perlawanan Benteng Cempaka Radin Inten II melawan agresi kolonial Belanda di Lampung Selatan.', 0, 530),
('pdf-7', 7, 8, 10, 11, 'Atlas Wisata Bahari & Geowisata Lampung', 'Dinas Pariwisata & Ekonomi Kreatif Lampung', 2024, 'Wisata & Geowisata', 'Lampung Tourism Board', '7.5 MB', '/pdf/Atlas_Wisata_Lampung.pdf', 'Panduan destinasi unggulan Pahawang, Gigi Hiu, Teluk Kiluan, Tanjung Setia Krui, serta rute geowisata Krakatau.', 0, 215),
('pdf-8', 8, 13, 11, 12, 'Konservasi Taman Nasional Way Kambas & Ekosistem Hutan', 'Balai Taman Nasional Way Kambas', 2023, 'Alam & Lingkungan', 'Kementerian LHK RI', '5.8 MB', '/pdf/Konservasi_Way_Kambas.pdf', 'Riset perlindungan habitat Gajah & Badak Sumatra, keanekaragaman hayati rawa air tawar, dan restorasi hutan.', 0, 175),
('pdf-9', 9, 17, 12, 13, 'Katalog Cagar Budaya & Situs Megalitikum Lampung', 'Balai Pelestarian Kebudayaan Wilayah VII', 2022, 'Warisan & Cagar Budaya', 'Kemendikbudristek RI', '6.1 MB', '/pdf/Katalog_Cagar_Budaya_Lampung.pdf', 'Dokumentasi Situs Pugung Raharjo, Batu Brak Liwa, Prasasti Palas Pasemah, dan Arsitektur Nuwo Sesat.', 0, 160),
('pdf-10', 10, 7, 13, 14, 'Direktori Wilayah Administratif & Otonomi Lampung', 'Biro Pemerintahan Sekretariat Daerah Lampung', 2024, 'Wilayah Administratif', 'Pemprov Lampung Press', '4.5 MB', '/pdf/Direktori_Wilayah_Lampung.pdf', 'Profil 15 Kabupaten/Kota, peta wilayah, statistik kecamatan, desa/pekon, serta komoditas unggulan daerah.', 0, 140),
('pdf-11', 11, 5, 14, 15, 'Seni Musik Tradisional Gitar Tunggal & Tari Melinting', 'Dra. Hj. Nurhayati, M.Sn.', 2021, 'Seni & Tradisi', 'Taman Budaya Lampung', '3.6 MB', '/pdf/Seni_Musik_dan_Tari_Lampung.pdf', 'Notasi instrumen Gitar Tunggal, Cangget Agung, dan struktur gerak Tari Melinting warisan Kerajaan Melinting.', 0, 195),
('pdf-12', 12, 12, 15, 16, 'Perkembangan Perguruan Tinggi & Sains Lampung', 'Lembaga Penelitian Unila & Itera', 2024, 'Pendidikan & Sains', 'Akademika Press', '4.9 MB', '/pdf/Pendidikan_dan_Sains_Lampung.pdf', 'Peta jalan inovasi teknologi astronomi OAIL ITERA, riset agribisnis UNILA, dan jaringan kampus Lampung.', 0, 230),
('pdf-13', 13, 18, 16, 17, 'Masterplan Strategis Lampung Masa Depan 2045', 'Bappeda Provinsi Lampung', 2025, 'Lampung Masa Depan', 'Bappeda Lampung Press', '8.2 MB', '/pdf/Masterplan_Lampung_Masa_Depan.pdf', 'Rencana induk Bakauheni Harbour City, pengembangan energi geothermal, pertanian presisi IoT, & AI budaya.', 0, 310),
('pdf-14', 14, 19, 17, 18, 'Laporan Statistik & Indikator Ekonomi PDRB Lampung', 'Badan Pusat Statistik & Bappeda Lampung', 2024, 'Ekonomi & PDRB', 'BPS Provinsi Lampung Press', '6.2 MB', '/pdf/Direktori_Wilayah_Lampung.pdf', 'Publikasi resmi indikator makro ekonomi, angka PDRB, pertumbuhan sektor agribisnis, serta statistik ekspor impor Lampung.', 0, 185),
('pdf-15', 15, 11, 18, 19, 'Katalog Produk Unggulan, Kain Tapis & Oleh-Oleh Khas Lampung', 'Dekranasda & Dinas Perindustrian Provinsi Lampung', 2024, 'Oleh-Oleh Khas', 'Dekranasda Lampung Press', '5.4 MB', '/pdf/Katalog_Oleh_Oleh_Lampung.pdf', 'Panduan komprehensif sentra kerajinan Tapis, Kopi Robusta Tanggamus/Liwa, Lada Hitam, Keripik Pisang Gang PU, dan suvenir khas Lampung.', 0, 275),
('pdf-16', 16, 16, 19, 20, 'Antologi Peribahasa, Pantun & Dialek Sastra Lisan Lampung', 'Drs. H. Zawawi Imron & Tim Sastra Daerah', 2023, 'Peribahasa, Pantun & Bahasa Gaul', 'Pustaka Sastra Lampung', '3.9 MB', '/pdf/Peribahasa_dan_Sastra_Lampung.pdf', 'Kumpulan peribahasa kuno (Pisaan, Pepacur), pantun adat pepadun-saibatin, dan dokumentasi ragam dialek bahasa lisan Lampung.', 0, 205),
('pdf-17', 17, 10, 20, 4, 'Tata Ritual Adat Daur Hidup: Kelahiran, Perkawinan & Kematian Lampung', 'Penyimbang Adat Agung Pepadun & Saibatin', 2024, 'Kelahiran, Perkawinan & Kematian', 'Lembaga Adat Lampung Press', '4.7 MB', '/pdf/Adat_Daur_Hidup_Lampung.pdf', 'Panduan pelaksanaan ritual adat Manjau, Begawi Ageng perkawinan, upacara kelahiran bayi (Ngebabakh), dan tata cara kematian.', 0, 165),
('pdf-18', NULL, NULL, NULL, NULL, 'Bab 0 Cover Dan Kata Pengantar Buku Kudapan, Kue Dan Minuman Khas Lampung', 'Prof. Admi Syarif, Ph.D.', 2026, 'Kudapan Kue dan Minuman Khas Lampung', 'Admi Syarif Institut', '6.5 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 0 Cover Dan Kata Pengantar Buku Kudapan, Kue Dan Minuman Khas Lampung', 1, 0),
('pdf-19', NULL, NULL, NULL, NULL, 'Bab 1 Lapis Legit', 'Prof. Admi Syarif, Ph.D.', 2026, 'Kudapan Kue dan Minuman Khas Lampung', 'Admi Syarif Institut', '10.3 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 1 Lapis Legit
', 1, 0),
('pdf-20', NULL, NULL, NULL, NULL, 'Bab 2 Bebai Maghing', 'Prof. Admi Syarif, Ph.D.', 2026, 'Kudapan Kue dan Minuman Khas Lampung', 'Admi Syarif Institut', '14.9 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 2 Bebai Maghing', 1, 0),
('pdf-21', NULL, NULL, NULL, NULL, 'Bab 3 Babang', 'Prof. Admi Syarif, Ph.D.', 2026, 'Kudapan Kue dan Minuman Khas Lampung', 'Admi Syarif Institut', '5.4 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 3 Babang', 1, 0),
('pdf-22', NULL, NULL, NULL, NULL, 'Bab 4  Ketimus', 'Prof. Admi Syarif, Ph.D.', 2026, 'Kudapan Kue dan Minuman Khas Lampung', 'Admi Syarif Institut', '11.4 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 4  Ketimus', 1, 0),
('pdf-23', NULL, NULL, NULL, NULL, 'Bab 5 Sekubal', 'Prof. Admi Syarif, Ph.D.', 2026, 'Kudapan Kue dan Minuman Khas Lampung', 'Admi Syarif Institut', '8.3 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 5 Sekubal', 1, 0),
('pdf-24', NULL, NULL, NULL, NULL, 'Bab 6 Lempok Durian', 'Prof. Admi Syarif, Ph.D.', 2026, 'Kudapan Kue dan Minuman Khas Lampung', 'Admi Syarif Institut', '6.6 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 6 Lempok Durian', 1, 0),
('pdf-25', NULL, NULL, NULL, NULL, 'Bab 7 Juadah Bakkit', 'Prof. Admi Syarif, Ph.D.', 2026, 'Kudapan Kue dan Minuman Khas Lampung', 'Admi Syarif Institut', '6.2 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 7 Juadah Bakkit
', 1, 0),
('pdf-26', NULL, NULL, NULL, NULL, 'Bab 8 Wajik Ketan dan Dodol', 'Prof. Admi Syarif, Ph.D.', 2026, 'Kudapan Kue dan Minuman Khas Lampung', 'Admi Syarif Institut', '6.0 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 8 Wajik Ketan dan Dodol', 1, 0),
('pdf-27', NULL, NULL, NULL, NULL, 'Bab 9 Sagon', 'Prof. Admi Syarif, Ph.D.', 2026, 'Kudapan Kue dan Minuman Khas Lampung', 'Admi Syarif Institut', '4.2 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 9 Sagon', 1, 0),
('pdf-28', NULL, NULL, NULL, NULL, 'Bab 10 Kopi Khas Lampung', 'Prof. Admi Syarif, Ph.D.', 2026, 'Kudapan Kue dan Minuman Khas Lampung', 'Admi Syarif Institut', '9.4 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 10 Kopi Khas Lampung', 1, 0),
('pdf-29', NULL, NULL, NULL, NULL, 'Bab 11 Minuman Khas Lampung', 'Prof. Admi Syarif, Ph.D.', 2026, 'Kudapan Kue dan Minuman Khas Lampung', 'Admi Syarif Institut', '8.2 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 11 Minuman Khas Lampung', 1, 0),
('pdf-30', NULL, NULL, NULL, NULL, 'Buku Kudapan Dan Minuman Khas Lampung Full', 'Prof. Admi Syarif, Ph.D.', 2026, 'Kudapan Kue dan Minuman Khas Lampung', 'Admi Syarif Institut', '8.4 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Buku Kudapan Dan Minuman Khas Lampung Full', 1, 0),
('pdf-31', NULL, NULL, NULL, NULL, 'Bab 0 Cover dan Kata Pengantar Pendidikan dan Sains Lampung', 'Prof. Admi Syarif, Ph.D.', 2026, 'Pendidikan & Sains', 'Admi Syarif Institut', '8.8 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 0 Cover dan Kata Pengantar Pendidikan dan Sains Lampung', 1, 0),
('pdf-32', NULL, NULL, NULL, NULL, 'IPM Lampung 2025', 'BPS Provinsi Lampung', 2025, 'Pendidikan & Sains', 'BPS Provinsi Lampung', '6.8 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'IPM Lampung 2025', 1, 0),
('pdf-33', NULL, NULL, NULL, NULL, 'Bab 0 Cover dan Kata Pengantar Tokoh-Tokoh Lampung', 'Prof. Admi Syarif, Ph.D.', 2026, 'Tokoh', 'Admi Syarif Institut', '7.8 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 0 Cover dan Kata Pengantar Tokoh-Tokoh Lampung', 1, 0),
('pdf-34', NULL, NULL, NULL, NULL, '10 Oleh Oleh Khas Lampung', 'Prof. Admi Syarif, Ph.D.', 2026, 'Oleh-Oleh Khas', 'Admi Syarif Institut', '15.0 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', '10 Oleh Oleh Khas Lampung', 1, 0),
('pdf-35', NULL, NULL, NULL, NULL, 'Bab 0 Cover dan Kata Pengantar WIlayah Administratif Lampung', 'Prof. Admi Syarif, Ph.D.', 2026, 'Wilayah Administratif', 'Admi Syarif Institut', '6.5 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 0 Cover dan Kata Pengantar WIlayah Administratif Lampung', 1, 0),
('pdf-36', NULL, NULL, NULL, NULL, 'Bab 0 Cover dan Kata Pengantar Sejarah Lampung', 'Prof Admi Syarif, Ph.D.', 2026, 'Sejarah & Peninggalan', 'Admi Syarif Institut', '6.7 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 0 Cover dan Kata Pengantar Sejarah Lampung', 1, 0),
('pdf-37', NULL, NULL, NULL, NULL, 'Bab 0 Cover dan Kata Pengantar Tentang Lampung', 'Prof. Admi Syarif, Ph.D.', 2026, 'Tentang Lampung', 'Admi Syarif Institut', '3.3 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 0 Cover dan Kata Pengantar Tentang Lampung', 1, 0),
('pdf-38', NULL, NULL, NULL, NULL, 'Bab 0 Cover dan Kata Pengantar Peribahasa dan Pantun Lampung', 'Prof. Admi Syarif, Ph.D.', 2026, 'Peribahasa, Pantun & Bahasa Gaul', 'Admi Syarif Institut', '7.2 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 0 Cover dan Kata Pengantar Peribahasa dan Pantun Lampung', 1, 0),
('pdf-39', NULL, NULL, NULL, NULL, 'Bab 0 Cover dan Kata Pengantar Oleh-Oleh Khas Lampung', 'Prof. Admi Syarif, Ph.D.', 2026, 'Oleh-Oleh Khas', 'Admi Syarif Institut', '3.4 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 0 Cover dan Kata Pengantar Oleh-Oleh Khas Lampung', 1, 0),
('pdf-40', NULL, NULL, NULL, NULL, 'Bab 0 Cover dan Kata Pengantar Pariwisata Lampung', 'Prof. Admi Syarif, Ph.D.', 2026, 'Wisata & Geowisata', 'Admi Syarif Institut', '5.3 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 0 Cover dan Kata Pengantar Pariwisata Lampung', 1, 0),
('pdf-41', NULL, NULL, NULL, NULL, 'Bab 0 Cover dan Kata Pengantar Bahasa dan Sastra Lampung', 'Prof. Admi Syarif, Ph.D.', 2026, 'Bahasa & Sastra', 'Admi Syarif Institut', '9.0 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 0 Cover dan Kata Pengantar Bahasa dan Sastra Lampung', 1, 0),
('pdf-42', NULL, NULL, NULL, NULL, 'Bab 0 Cover dan Kata Pengantar Flora dan Fauna Lampung', 'Prof. Admi Syarif, Ph.D.', 2026, 'Flora & Fauna', 'Admi Syarif Institut', '4.1 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 0 Cover dan Kata Pengantar Flora dan Fauna Lampung', 1, 0),
('pdf-43', NULL, NULL, NULL, NULL, 'Bab 0 Cover dan Kata Pengantar Kuliner Tradisional Lampung', 'Prof. Admi Syarif, Ph.D.', 2026, 'Kuliner Tradisional', 'Admi Syarif Institut', '10.0 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 0 Cover dan Kata Pengantar Kuliner Tradisional Lampung', 1, 0),
('pdf-44', NULL, NULL, NULL, NULL, 'Bab 0 Cover dan Kata Pengantar Adat dan Siklus Hidup ', 'Prof. Admi Syarif, Ph.D.', 2026, 'Kelahiran, Perkawinan & Kematian', 'Admi Syarif Institut', '8.5 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 0 Cover dan Kata Pengantar Adat dan Siklus Hidup ', 1, 0),
('pdf-45', NULL, NULL, NULL, NULL, 'Bab 0 Cover dan Kata Pengantar Seni dan Tradisi Lampung', 'Prof. Admi Syarif, Ph.D.', 2026, 'Seni & Tradisi', 'Admi Syarif Institut', '9.0 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Bab 0 Cover dan Kata Pengantar Seni dan Tradisi Lampung', 1, 0);

-- --------------------------------------------------------
-- 7. TABEL KAMUS BAHASA & SASTRA LAMPUNG
-- --------------------------------------------------------
DROP TABLE IF EXISTS `kamus_bahasa_aksara`;
CREATE TABLE `kamus_bahasa_aksara` (
  `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `indonesia` varchar(191) NOT NULL,
  `lampung_api` varchar(191) NOT NULL,
  `lampung_nyow` varchar(191) NOT NULL,
  `aksara_kaganga` varchar(255) NOT NULL,
  `contoh_kalimat` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `kamus_bahasa_aksara` (`id`, `indonesia`, `lampung_api`, `lampung_nyow`, `aksara_kaganga`, `contoh_kalimat`) VALUES
(1, 'Selamat Datang / Salam', 'Tabik Pun', 'Tabik Pun', 'ꤶꤴ꥓ꤰ꥓ ꤳꥈꤸ꥓', 'Tabik pun saudara seunyay'),
(2, 'Rumah', 'Lamban / Anjau', 'Nuwo', 'ꤾꤵ꥓ꤴꤸ꥓', 'Lamban sikam di Bandar Lampung'),
(3, 'Makan', 'Mangan', 'Mano', 'ꤵꤲꤸ꥓', 'Tepuy mangan seruit'),
(4, 'Minum', 'Nginum', 'Nginem', 'ꤲ꥓ꤸꥈꤵ꥓', 'Nginum kopi robusta Liwa'),
(5, 'Saya / Aku', 'Nyak / Sikam', 'Nyak / Ikam', 'ꤻꤰ꥓', 'Nyak haga luah'),
(6, 'Kamu / Anda', 'Niku / Puskam', 'Niku / Metei', 'ꤸ꥓ꤰꥈ', 'Niku jak kedo?'),
(7, 'Terima Kasih', 'Kuruh Sumbu / Terima Kasih', 'Tarima Kasih', 'ꤰꥈꤿꥈꥂ꥓ ꥀꥈꤵ꥓ꤴꥈ', 'Kuruh sumbu atas bantuan niku'),
(8, 'Cantik / Indah', 'Helau / Sebani', 'Helau / Sikop', 'ꥂꥉꤾꥈ', 'Gadis Lampung helau nihan'),
(9, 'Ganteng / Tampan', 'Menganai', 'Menganai', 'ꤵꥉꤲꤸꥉ', 'Menganai helau'),
(10, 'Saudara / Teman', 'Puari / Seunyay', 'Puarei / Seuney', 'ꤳꥈꤽꤿ꥓', 'Sikam puari seunyay'),
(11, 'Air', 'Way', 'Way', 'ꥁꤼ꥓', 'Way Rajabasa jernih nihan'),
(12, 'Gunung', 'Pematang / Gunung', 'Pematang / Gunung', 'ꤳꥉꤵꤶꤲ꥓', 'Gunung Pesagi tinggi nihan');

-- --------------------------------------------------------
-- 8. TABEL SITASI AKADEMIS
-- --------------------------------------------------------
DROP TABLE IF EXISTS `sitasi_buku`;
CREATE TABLE `sitasi_buku` (
  `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `buku_id` bigint(20) UNSIGNED NOT NULL,
  `format_apa` text NOT NULL,
  `format_mla` text NOT NULL,
  `format_bibtex` text NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `fk_sitasi_buku` (`buku_id`),
  CONSTRAINT `fk_sitasi_buku` FOREIGN KEY (`buku_id`) REFERENCES `artikel_pengetahuan` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `sitasi_buku` (`buku_id`, `format_apa`, `format_mla`, `format_bibtex`) VALUES
(1, 'Syarif, A. (2023). Sejarah & Kebudayaan Lampung: Dari Sekala Brak ke Lampung Modern. Bandar Lampung: Pustaka Lampung Press.', 'Syarif, Admi. "Sejarah & Kebudayaan Lampung." Pustaka Lampung Press, 2023.', '@article{sejarahlampung2023, author={Syarif, A.}, title={Sejarah & Kebudayaan Lampung}, year={2023}}'),
(2, 'Ja\'far, M. (2022). Kamus Lengkap Bahasa Lampung Dialek A & O. Bandar Lampung: Dinas Pendidikan & Kebudayaan Lampung.', 'Ja\'far, Said. "Kamus Lengkap Bahasa Lampung." Disdikbud Lampung, 2022.', '@article{kamuslampung2022, author={Ja\'far, M.}, title={Kamus Bahasa Lampung}, year={2022}}'),
(3, 'Syarif, A. (2026). Warisan Kuliner Khas Lampung: Resep & Nilai Filosofis. Bandar Lampung: Lampung Culture Heritage Institute.', 'Syarif, Admi. "Warisan Kuliner Khas Lampung." Lampung Culture Heritage, 2026.', '@article{kulinerlampung2026, author={Syarif, A.}, title={Warisan Kuliner Lampung}, year={2026}}'),
(4, 'Syarif, A. (2026). Inventarisasi Kudapan & Minuman Tradisional Lampung. Bandar Lampung: Prof. Admi Syarif, Ph.D. Press & Unila.', 'Syarif, Admi. "Inventarisasi Kudapan & Minuman Tradisional Lampung." Unila Press, 2026.', '@article{kudapanlampung2026, author={Syarif, A.}, title={Kudapan Minuman Lampung}, year={2026}}'),
(5, 'Basri, M. (2021). Etnografi Masyarakat Adat Pepadun & Saibatin Lampung. Bandar Lampung: Unila Press.', 'Basri, Mukhlis. "Etnografi Masyarakat Adat Pepadun & Saibatin." Unila Press, 2021.', '@article{etnografilampung2021, author={Basri, M.}, title={Etnografi Pepadun Saibatin}, year={2021}}'),
(6, 'Kromo, S. (2020). Biografi Pahlawan Nasional Radin Inten II (1834-1856). Bandar Lampung: Dinas Kebudayaan Provinsi Lampung.', 'Kromo, Suparman. "Biografi Radin Inten II." Disbud Lampung, 2020.', '@article{radinintan2020, author={Kromo, S.}, title={Radin Inten II}, year={2020}}');

-- --------------------------------------------------------
-- 9. TABEL ARTIKEL KONTRIBUTOR WIKIPEDIA
-- --------------------------------------------------------
DROP TABLE IF EXISTS `artikel_kontributor`;
CREATE TABLE `artikel_kontributor` (
  `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT,
  `judul` varchar(255) NOT NULL,
  `penulis` varchar(191) NOT NULL,
  `institusi` varchar(191) DEFAULT NULL,
  `kategori` varchar(100) NOT NULL,
  `ringkasan` text DEFAULT NULL,
  `konten` longtext NOT NULL,
  `file_pdf` varchar(255) DEFAULT NULL,
  `nama_pdf` varchar(255) DEFAULT NULL,
  `ukuran_pdf` varchar(50) DEFAULT NULL,
  `referensi` text DEFAULT NULL,
  `status` enum('Pending','Disetujui','Ditolak') DEFAULT 'Disetujui',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `artikel_kontributor` (`id`, `judul`, `penulis`, `institusi`, `kategori`, `ringkasan`, `konten`, `file_pdf`, `nama_pdf`, `ukuran_pdf`, `referensi`, `status`) VALUES
(1, 'Tradisi Nyeser: Ritual Tangkap Ikan Tradisional Pesisir Barat', 'Ahmad Fauzi, S.Pd.', 'Komunitas Etnografi Pesisir Lampung', 'Masyarakat & Adat', 'Kajian budaya mengenai tradisi Nyeser di Muara Sungai Pesisir Barat.', 'Tradisi Nyeser merupakan salah satu kearifan lokal masyarakat adat Saibatin Pesisir Barat Lampung...', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Jurnal_Nyeser_Pesisir_Barat.pdf', '2.4 MB', 'Dinas Kebudayaan Pesisir Barat (2023).', 'Disetujui'),
(2, 'Dokumentasi Ragam Motif Kain Tapis Saibatin Pesisir', 'Hj. Rosdiana, M.Sn.', 'Sanggar Seni Tapis Sang Bumi', 'Seni & Tradisi', 'Inventarisasi motif geometris dan flora sulam benang emas.', 'Kain Tapis Saibatin terkenal dengan penggunaan ragam motif bergaris tegas...', '/pdf/Seni_Musik_dan_Tari_Lampung.pdf', 'Ragam_Motif_Tapis_Saibatin.pdf', '3.1 MB', 'Rosdiana (2024), Estetika Tapis.', 'Disetujui');

SET FOREIGN_KEY_CHECKS = 1;

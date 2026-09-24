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
-- 5. TABEL BUKU LAMPUNG (UTAMA - REFERENSI ENSIKLOPEDIA)
-- --------------------------------------------------------
DROP TABLE IF EXISTS `buku_lampung`;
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
  CONSTRAINT `fk_pdf_buku` FOREIGN KEY (`buku_id`) REFERENCES `buku_lampung` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_pdf_kategori` FOREIGN KEY (`kategori_id`) REFERENCES `kategori_buku` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_pdf_penulis` FOREIGN KEY (`penulis_id`) REFERENCES `penulis` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_pdf_penerbit` FOREIGN KEY (`penerbit_id`) REFERENCES `penerbit` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `buku_referensi_pdf` (`id`, `buku_id`, `kategori_id`, `penulis_id`, `penerbit_id`, `judul`, `penulis`, `tahun`, `kategori`, `penerbit`, `ukuran`, `file_pdf`, `ringkasan`, `has_indexed_db`, `jumlah_unduh`) VALUES
('pdf-1', 1, 1, 6, 7, 'Sejarah & Kebudayaan Lampung: Dari Sekala Brak ke Lampung Modern', 'Prof. Admi Syarif, Ph.D. & Tim Peneliti', 2023, 'Sejarah & Peninggalan', 'Pustaka Lampung Press', '4.8 MB', '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf', 'Dokumentasi komprehensif perjalanan rumpun Sekala Brak, tata adat Pepadun & Saibatin, serta transformasi sejarah Lampung.', 0, 320),
('pdf-2', 2, 3, 7, 8, 'Kamus Lengkap Bahasa Lampung Dialek A & O', 'Drs. H. M. Said Ja\'far & Tim Linguistik', 2022, 'Bahasa & Kamus', 'Dinas Pendidikan & Kebudayaan Lampung', '3.2 MB', '/pdf/Kamus_Bahasa_Lampung.pdf', 'Perbandingan kosakata dialek Belalau (A) dan Abung (O) beserta pedoman tata penulisan Aksara Kaganga Lampung.', 0, 245),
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
('pdf-17', 17, 10, 20, 4, 'Tata Ritual Adat Daur Hidup: Kelahiran, Perkawinan & Kematian Lampung', 'Penyimbang Adat Agung Pepadun & Saibatin', 2024, 'Kelahiran, Perkawinan & Kematian', 'Lembaga Adat Lampung Press', '4.7 MB', '/pdf/Adat_Daur_Hidup_Lampung.pdf', 'Panduan pelaksanaan ritual adat Manjau, Begawi Ageng perkawinan, upacara kelahiran bayi (Ngebabakh), dan tata cara kematian.', 0, 165);

-- --------------------------------------------------------
-- 7. TABEL KAMUS BAHASA & AKSARA LAMPUNG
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
  CONSTRAINT `fk_sitasi_buku` FOREIGN KEY (`buku_id`) REFERENCES `buku_lampung` (`id`) ON DELETE CASCADE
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

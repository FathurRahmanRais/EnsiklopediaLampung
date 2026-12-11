// Shared structured datasets for Adat Daur Hidup (Kelahiran, Perkawinan, Kematian) and Oleh-Oleh Khas Lampung
// Imported by view modules and the Muli AI RAG Knowledge Engine

export const SIKLUS_HIDUP_DATA = {
  kelahiran: [
    {
      id: 'lhr-1',
      ritual: 'Cakak Pepadun (Pengakuan Kelahiran Adat)',
      kategori: 'Adat Pepadun',
      deskripsi: 'Upacara pengakuan resmi kelahiran bayi dalam keluarga adat Pepadun. Keluarga mengundang penyimbang adat (kepala marga) dan sanak kerabat untuk menyaksikan selamatan kelahiran. Sang bayi dimandikan dengan air kembang tujuh rupa lalu didoakan menggunakan bahasa Lampung kuno.',
      tahapan: ['Memandikan bayi dengan air kembang (nganik bayi)', 'Pembacaan doa keselamatan oleh kepala adat', 'Pemberian nama adat (juluk) pertama oleh penyimbang', 'Kenduri selamat dengan hidangan lemang & sekubal'],
      simbol: 'Bayi dipakaikan kain Tapis muda sebagai tanda kebangsawanan keturunan',
      sumber: 'Hadikusuma, H. (1989). Masyarakat dan Adat Budaya Lampung. Mandar Maju.'
    },
    {
      id: 'lhr-2',
      ritual: 'Nganik / Ngehalom (Selamatan 40 Hari)',
      kategori: 'Adat Saibatin',
      deskripsi: 'Selamatan yang digelar pada hari ketujuh dan keempat puluh kelahiran bayi. Pada hari ke-40, ibu dan bayi dinyatakan suci kembali oleh tetua adat. Diadakan kenduri bersama dan pembacaan syair-syair adat (pepacor) oleh penyimbang saibatin.',
      tahapan: ['Mandi kembang bayi pada hari ke-7', 'Pemberian ASI pertama dengan doa (ngehalom)', 'Kenduri hari ke-40 dengan lauk paukang (ikan & sayur khas)', 'Pemakaian gelang emas sebagai jimat pertama'],
      simbol: 'Kelapa kuning dihias janur sebagai simbol keselamatan dan kemurnian',
      sumber: 'Prasetyo, E. (2015). Tradisi Kelahiran Suku Lampung. Lembaga Adat Provinsi Lampung.'
    },
    {
      id: 'lhr-3',
      ritual: 'Pemberian Juluk (Nama Adat Pertama)',
      kategori: 'Kedua Dialek / Universal',
      deskripsi: 'Setiap anak Lampung diberi dua nama: nama Islam/biasa dan nama adat (juluk). Juluk diberikan oleh penyimbang atau tetua keluarga dalam sebuah majelis adat kecil. Juluk mencerminkan harapan leluhur dan kedudukan sosial keluarga dalam hirarki adat.',
      tahapan: ['Musyawarah penyimbang memilih nama adat', 'Pembacaan silsilah keluarga (seteran)', 'Pengumuman juluk di hadapan majelis adat', 'Pemberian pakaian adat simbolis kepada bayi'],
      simbol: 'Nama adat yang dipilih mencerminkan sifat mulia: Wiyar (Bijaksana), Buyung (Harapan), Pandan (Teguh)',
      sumber: 'Majelis Penyimbang Adat Lampung (MPAL). (2020). Panduan Adat Kelahiran & Pemberian Nama.'
    }
  ],
  perkawinan: [
    {
      id: 'pkw-1',
      ritual: 'Begawi Cakak Pepadun (Pesta Adat Perkawinan Pepadun)',
      kategori: 'Adat Pepadun',
      deskripsi: 'Upacara pernikahan terbesar dan paling prestisius dalam adat Lampung Pepadun. Berlangsung selama 5–7 hari berturut-turut, melibatkan ratusan hingga ribuan tamu undangan dari keseluruhan Marga/Suku. Prosesi puncaknya adalah pengantin naik Kursi Pepadun (singgasana adat) sebagai simbol penerimaan dalam keluarga besar adat.',
      tahapan: [
        'Segreh / Cakak Tanggoh (Lamaran Resmi)',
        'Ngantak Bulak Pisang (Iring-iringan Hantaran Adat)',
        'Nyambai (Tari Penyambutan Pengantin Pria)',
        'Cangget (Tarian Muda-Mudi dalam Pesta)',
        'Pengantin Naik Kursi Pepadun (Puncak Upacara)',
        'Pemberian Adok (Gelar Adat Baru) kepada Pengantin'
      ],
      simbol: 'Kursi Pepadun terbuat dari kayu tembesu berhias ukiran motif pucuk rebung & siger',
      sumber: 'Fachruddin, M. (2012). Upacara Adat Perkawinan Lampung Pepadun. Universitas Lampung Press.'
    },
    {
      id: 'pkw-2',
      ritual: 'Helau Sai / Bumbung (Pernikahan Adat Saibatin)',
      kategori: 'Adat Saibatin',
      deskripsi: 'Pernikahan adat pesisir Saibatin yang berlangsung lebih intim dan sarat nuansa Islam. Pengantin perempuan dirias dengan Siger Pesisir bermahkota tujuh lekuk dan memakai pakaian tapis penuh. Dikenal dengan prosesi "helau" (indah) yang dilangsungkan dalam rumah adat panggung tinggi.',
      tahapan: [
        'Meminang (Mutokh / Meminang Resmi)',
        'Tari Melinting sebagai penyambutan tamu agung',
        'Prosesi Akad Nikah dihadiri penyimbang & kepala adat',
        'Siraman Pengantin (Ngeramaken Pengantin)',
        'Tepung Tawar & Makan Bersama (Nyeruit Besar)',
        'Helau Sai: Pengantin Diarak Keliling Kampung'
      ],
      simbol: 'Siger Pesisir emas bermahkota tujuh lekuk melambangkan keanggunan & kesucian pengantin',
      sumber: 'Hadikusuma, H. (1989). Masyarakat dan Adat Budaya Lampung. Mandar Maju.'
    },
    {
      id: 'pkw-3',
      ritual: 'Semanda (Perkawinan Jujur & Semanda)',
      kategori: 'Sistem Perkawinan Lampung',
      deskripsi: 'Adat Lampung mengenal dua sistem perkawinan: Perkawinan Jujur (pengantin wanita masuk keluarga pria dengan pembayaran jujur/bride price) dan Perkawinan Semanda (pengantin pria masuk keluarga wanita, berlaku jika keluarga wanita tidak memiliki ahli waris laki-laki). Semanda merupakan keistimewaan hukum adat Lampung yang melindungi hak waris perempuan.',
      tahapan: [
        'Musyawarah adat dua keluarga besar',
        'Penetapan sistem: Jujur atau Semanda',
        'Pembayaran "Jujur" (uang adat) jika sistem Jujur',
        'Penandatanganan perjanjian adat di hadapan penyimbang',
        'Upacara serah terima pengantin antar keluarga'
      ],
      simbol: 'Kain Tapis Balak menjadi harta kawin wajib sebagai simbol harkat & martabat keluarga',
      sumber: 'Hadikusuma, H. (1979). Hukum Perkawinan Adat. Alumni Bandung.'
    },
    {
      id: 'pkw-4',
      ritual: 'Ngantak Balak (Hantaran / Seserahan Adat)',
      kategori: 'Prosesi Perkawinan Universal',
      deskripsi: 'Prosesi iring-iringan hantaran seserahan pengantin pria kepada keluarga pengantin wanita. Hantaran dibawa oleh rombongan gadis-gadis muda (muli mekhanai) dengan pakaian adat lengkap. Isi hantaran mencakup kain Tapis, perhiasan emas, sirih pinang adat, dan kebutuhan sandang pangan.',
      tahapan: [
        'Rombongan pengantin pria berangkat dari rumah (nyerah)',
        'Penerimaan rombongan di rumah pengantin wanita',
        'Pembacaan isi hantaran secara resmi oleh juru bicara adat',
        'Penyerahan kain Tapis & perhiasan kepada keluarga wanita',
        'Kenduri bersama sebagai tanda penerimaan'
      ],
      simbol: 'Sirih pinang adat (sekapur sirih) menjadi pembuka komunikasi & tanda niat baik',
      sumber: 'Badan Pengembangan Kebudayaan Lampung. (2018). Ensiklopedia Adat Lampung.'
    }
  ],
  kematian: [
    {
      id: 'kmt-1',
      ritual: 'Ngaben / Tahlil & Selamatan Kematian',
      kategori: 'Adat Islam-Lampung',
      deskripsi: 'Upacara kematian masyarakat Lampung berpadu antara ajaran Islam dan adat setempat. Segera setelah wafat, keluarga mengurus jenazah sesuai syariat Islam, namun prosesi selamatan adat berjalan paralel: tahlil malam pertama hingga malam ke-7, selamatan hari ke-40 (empatpuluhan), ke-100 (nyeratus), dan ke-1000 (nyeribu).',
      tahapan: [
        'Nyambut Jenazah (penyambutan & pemakaman segera)',
        'Tahlil & Doa malam 1-7 (Nujuh Hari)',
        'Selamatan Empatpuluhan (hari ke-40)',
        'Nyeratus (selamatan hari ke-100)',
        'Nyeribu (selamatan hari ke-1000)',
        'Ziarah makam pada Hari Raya Idul Fitri'
      ],
      simbol: 'Kain putih penutup jenazah dan beras kuning ditabur di makam sebagai penghormatan terakhir',
      sumber: 'Lembaga Adat Provinsi Lampung. (2019). Panduan Adat Kematian Ulun Lampung.'
    },
    {
      id: 'kmt-2',
      ritual: 'Sedekah Kubur & Ziarah Makam Leluhur',
      kategori: 'Tradisi Penghormatan Leluhur',
      deskripsi: 'Sedekah Kubur merupakan tradisi kunjungan kolektif ke makam leluhur yang dilakukan seluruh keluarga besar, biasanya menjelang Ramadhan atau setelah Hari Raya. Keluarga membersihkan makam, membaca doa bersama, dan menyiramkan air bunga. Di pekon-pekon Lampung Pepadun, pemakaman leluhur (pesirah) dijaga sebagai cagar budaya keluarga.',
      tahapan: [
        'Nyekar (ziarah membawa bunga ke makam)',
        'Pembersihan dan perawatan makam leluhur',
        'Pembacaan Yasin & Tahlil bersama keluarga',
        'Siram air bunga tujuh rupa di atas makam',
        'Kenduri kecil bersama di sekitar makam'
      ],
      simbol: 'Bunga mawar, kenanga, dan melati sebagai simbol doa dan penghormatan untuk arwah leluhur',
      sumber: 'Badan Pengembangan Kebudayaan Lampung. (2018). Ensiklopedia Adat Lampung.'
    },
    {
      id: 'kmt-3',
      ritual: 'Pembagian Warisan Adat (Bagi Waris)',
      kategori: 'Hukum Adat Waris Lampung',
      deskripsi: 'Setelah kematian kepala keluarga, pembagian warisan dilakukan melalui musyawarah adat (musyawarah marga) yang dipimpin oleh penyimbang. Hukum adat Lampung mengenal sistem Mayorat Laki-laki: anak tertua laki-laki mendapat bagian terbesar sebagai pewaris tahta adat, sementara anak perempuan mendapat warisan berupa perhiasan dan Tapis. Sistem Semanda berlaku jika tidak ada ahli waris laki-laki.',
      tahapan: [
        'Musyawarah keluarga besar dipimpin penyimbang adat',
        'Inventarisasi harta peninggalan (tanah, emas, Tapis)',
        'Penetapan ahli waris utama (anak tertua laki-laki)',
        'Pembagian warisan disaksikan seluruh kerabat',
        'Pembuatan surat adat (surat keterangan waris marga)'
      ],
      simbol: 'Kain Tapis Tuho (Tapis Tua) warisan turun-temurun tidak boleh dijual, hanya diwariskan',
      sumber: 'Hadikusuma, H. (1979). Hukum Waris Adat. Alumni Bandung.'
    }
  ]
};

export const OLEHOLEH_DATA = {
  kainTapis: [
    {
      id: 'tap-1',
      nama: 'Tapis Balak (Tapis Besar)',
      kategori: 'Kain Tapis Adat',
      harga: 'Rp 3.000.000 – Rp 25.000.000',
      lokasiBeli: 'Pasar Bambu Kuning, Galeri Tapis Bandar Lampung, Pekon Kota Agung Tanggamus',
      deskripsi: 'Tapis Balak adalah kain tenun sutera tradisional Lampung bermotif benang emas (sulam timbul) paling bergengsi. Proses pembuatan satu lembar bisa memakan waktu 3–12 bulan karena dikerjakan sepenuhnya secara manual. Motif geometris khas melambangkan status sosial pemakainya dalam adat Pepadun maupun Saibatin.',
      ciriKhas: 'Benang emas murni (mas cekat) yang dijahit pada kain sutera hitam dengan motif pucuk rebung, kapal, dan pandan',
      pengakuan: 'Warisan Budaya Takbenda Indonesia – Kemendikbudristek No. 2013',
      tips: 'Minta bukti keaslian dan tanya apakah benang emasnya asli atau imitasi'
    },
    {
      id: 'tap-2',
      nama: 'Tapis Jung Sarat',
      kategori: 'Kain Tapis Adat',
      harga: 'Rp 5.000.000 – Rp 40.000.000',
      lokasiBeli: 'Sanggar Tapis Liwa, Lampung Barat; Galeri Siger Bandar Lampung',
      deskripsi: 'Tapis Jung Sarat adalah tapis kualitas tertinggi yang dulu hanya boleh dikenakan oleh keluarga penyimbang besar. Seluruh permukaan kain tertutup penuh oleh sulaman benang emas bermotif penuh (jung sarat = penuh). Digunakan pada upacara Begawi dan pemberian gelar adat Pepadun.',
      ciriKhas: 'Seluruh kain tertutup motif benang emas rapat, tidak ada celah kain yang terlihat',
      pengakuan: 'Kain tenun adat paling bergengsi dan mahal di Lampung',
      tips: 'Sangat cocok sebagai investasi budaya; nilainya terus meningkat'
    },
    {
      id: 'tap-3',
      nama: 'Tapis Cucuk Andak',
      kategori: 'Kain Tapis Adat',
      harga: 'Rp 800.000 – Rp 4.000.000',
      lokasiBeli: 'Pasar Tapis Pringsewu, Pusat Kerajinan Way Halim Bandar Lampung',
      deskripsi: 'Tapis Cucuk Andak adalah variasi tapis yang lebih terjangkau dan populer sebagai oleh-oleh. Motifnya menggunakan benang perak atau emas sintetis pada kain katun. Cocok untuk dipakai pada acara semi-formal atau sebagai hiasan dekoratif rumah.',
      ciriKhas: 'Motif lebih sederhana, warna lebih beragam, lebih ringan dan fleksibel penggunaannya',
      pengakuan: 'Pilihan populer wisatawan sebagai suvenir budaya Lampung',
      tips: 'Mudah dicuci dan dirawat, harga lebih terjangkau untuk penggunaan sehari-hari'
    }
  ],
  kuliner: [
    {
      id: 'kul-1',
      nama: 'Kopi Robusta Lampung',
      kategori: 'Kopi & Minuman Khas',
      harga: 'Rp 35.000 – Rp 200.000 / 200gr–1kg',
      lokasiBeli: 'Bandar Lampung Coffee House, Tanggamus Kopi Liwa, Pasar Bambu Kuning',
      deskripsi: 'Kopi Robusta Lampung adalah salah satu kopi terbaik di dunia yang ditanam di dataran tinggi Tanggamus, Lampung Barat (Liwa), dan Way Kanan. Indonesia adalah eksportir kopi robusta terbesar di dunia, dan Lampung menyumbang 70% dari total produksi nasional. Kopi Lampung dikenal dengan karakter body tebal, rasa pahit seimbang, dan aroma smoky yang khas.',
      ciriKhas: 'Karakter dark roast, body penuh, kadar kafein tinggi, after taste cokelat hitam',
      pengakuan: 'Lampung menyumbang ±70% ekspor kopi robusta Indonesia (BPS 2023)',
      tips: 'Cari merek yang mencantumkan single origin Tanggamus atau Liwa untuk kualitas terbaik'
    },
    {
      id: 'kul-2',
      nama: 'Lada Hitam Lampung (Piper Nigrum)',
      kategori: 'Rempah & Bumbu',
      harga: 'Rp 60.000 – Rp 150.000 / 100–500gr',
      lokasiBeli: 'Pasar Gedung Dalam Bandar Lampung, Pasar Kotabumi Lampung Utara',
      deskripsi: 'Lampung adalah penghasil lada hitam terbesar di Indonesia, khususnya dari Lampung Utara dan Lampung Barat. Lada hitam Lampung dikenal secara internasional dengan nama "Lampung Black Pepper" dan diekspor ke lebih dari 40 negara. Aroma pedas tajam dan minyak atsiri tinggi menjadi keunggulannya dibanding lada daerah lain.',
      ciriKhas: 'Butiran besar, hitam mengkilap, aroma tajam, pedas kuat dengan minyak atsiri tinggi',
      pengakuan: 'Lampung menguasai ±30% ekspor lada hitam Indonesia (BPPT Lampung 2022)',
      tips: 'Beli dalam kondisi utuh (butiran) bukan bubuk untuk menjaga kesegaran aroma'
    },
    {
      id: 'kul-3',
      nama: 'Keripik Pisang Lampung',
      kategori: 'Camilan & Snack',
      harga: 'Rp 20.000 – Rp 80.000 / kemasan',
      lokasiBeli: 'Oleh-Oleh Enggal Jl. Zainal Abidin, Sentra Keripik Pisang Gang PU Bandar Lampung',
      deskripsi: 'Keripik Pisang Lampung adalah oleh-oleh paling ikonik dan terjangkau dari Provinsi Lampung. Dibuat dari pisang kepok, nangka, atau tanduk yang digoreng tipis-tipis dengan berbagai varian rasa. Tersedia dalam rasa original, cokelat, keju, balado, hingga madu. Gang PU Bandar Lampung menjadi pusat keripik pisang terbesar se-Indonesia.',
      ciriKhas: 'Tipis, renyah, tersedia dalam 10+ varian rasa, kemasan higienis modern',
      pengakuan: 'Keripik Pisang Lampung diakui sebagai oleh-oleh kuliner ikonik provinsi oleh Kemparekraf',
      tips: 'Kunjungi langsung Gang PU Bandar Lampung untuk harga pabrik dan varian terlengkap'
    },
    {
      id: 'kul-4',
      nama: 'Tempoyak (Fermentasi Durian)',
      kategori: 'Sambal & Condiment Khas',
      harga: 'Rp 25.000 – Rp 60.000 / toples',
      lokasiBeli: 'Pasar Tradisional Natar, Pasar Bambu Kuning Bandar Lampung',
      deskripsi: 'Tempoyak adalah pasta fermentasi daging buah durian yang menjadi bumbu khas masakan Lampung dan Sumatera. Memiliki rasa asam-manis unik yang sangat cocok sebagai bumbu ikan seruit, sambal ikan, atau pelengkap gulai. Proses fermentasi alami selama 3–7 hari menghasilkan cita rasa umami yang kompleks.',
      ciriKhas: 'Rasa asam-manis-gurih dari fermentasi alami durian, aroma kuat khas durian matang',
      pengakuan: 'Diakui sebagai bumbu fermentasi tradisional lokal oleh Kemendikbudristek',
      tips: 'Pilih warna kuning cerah, hindari yang berwarna gelap atau berbau menyengat terlalu tajam'
    },
    {
      id: 'kul-5',
      nama: 'Dodol Lampung (Enjing)',
      kategori: 'Kue & Penganan Tradisional',
      harga: 'Rp 25.000 – Rp 75.000 / bungkus',
      lokasiBeli: 'Toko Oleh-Oleh di Bandar Lampung, Pringsewu, dan Kota Agung',
      deskripsi: 'Dodol Lampung atau Enjing adalah kue tradisional manis yang dibuat dari gula aren, ketan, dan santan kelapa. Bertekstur kenyal-lengket dengan rasa manis karamel yang khas. Berbeda dengan dodol Garut yang lebih keras, dodol Lampung cenderung lebih lembut dan beraroma wangi pandan.',
      ciriKhas: 'Warna cokelat kehitaman dari gula aren, tekstur lebih lembut, aroma pandan dan karamel',
      pengakuan: 'Termasuk dalam warisan kuliner tradisional Lampung oleh Badan Ketahanan Pangan Provinsi',
      tips: 'Tahan hingga 1 bulan dalam suhu ruang jika belum dibuka'
    }
  ],
  kerajinan: [
    {
      id: 'krj-1',
      nama: 'Siger Mahkota Lampung (Miniatur)',
      kategori: 'Kerajinan & Suvenir Adat',
      harga: 'Rp 50.000 – Rp 2.000.000',
      lokasiBeli: 'Pusat Oleh-Oleh Siger Bandar Lampung, Bandara Radin Inten II',
      deskripsi: 'Miniatur Siger adalah suvenir paling ikonik Lampung. Siger asli adalah mahkota pengantin wanita adat Lampung yang berbentuk perahu berkaki sembilan (Pepadun) atau tujuh (Saibatin). Tersedia dalam berbagai ukuran, mulai dari gantungan kunci hingga pajangan meja besar.',
      ciriKhas: 'Motif khas perahu dengan tanduk ke atas, warna emas berkilau, bahan kuningan atau aluminium',
      pengakuan: 'Siger adalah simbol resmi identitas budaya Provinsi Lampung (Perda No. 2 Tahun 2008)',
      tips: 'Pilih yang berbahan kuningan asli untuk ketahanan dan nilai seni lebih tinggi'
    },
    {
      id: 'krj-2',
      nama: 'Anyaman Pandan & Mendong',
      kategori: 'Kerajinan Anyaman',
      harga: 'Rp 35.000 – Rp 500.000',
      lokasiBeli: 'Sentra Kerajinan Pringsewu, Pasar Natar Lampung Selatan',
      deskripsi: 'Anyaman dari daun pandan dan mendong adalah kerajinan tradisional perempuan Lampung yang diwariskan turun-temurun. Produk meliputi tas, tikar, wadah buah, topi anyam, dan hiasan dinding. Motif anyaman mencerminkan kearifan lokal dengan pola geometris Lampung.',
      ciriKhas: 'Warna alami hijau-krem segar, motif geometris khas Lampung, ramah lingkungan',
      pengakuan: 'Kerajinan unggulan UMKM binaan Dinas Perindustrian Provinsi Lampung',
      tips: 'Jauhkan dari kelembaban berlebih untuk menjaga keutuhan anyaman'
    },
    {
      id: 'krj-3',
      nama: 'Batik Lampung (Batik Tapis Modern)',
      kategori: 'Batik & Tekstil',
      harga: 'Rp 150.000 – Rp 1.500.000',
      lokasiBeli: 'Galeri Batik Lampung Bandar Lampung, Toko Oleh-Oleh di Enggal',
      deskripsi: 'Batik Lampung adalah interpretasi modern motif tapis tradisional dalam teknik batik tulis dan cap. Motifnya mengadaptasi elemen budaya Lampung: Siger, kapal, gajah, dan pucuk rebung dalam format batik yang lebih terjangkau. Populer sebagai baju formal acara daerah dan koleksi fashion.',
      ciriKhas: 'Motif Siger, gajah, dan kapal khas Lampung dalam warna-warna bold dan elegan',
      pengakuan: 'Batik Lampung dikembangkan Dekranasda Provinsi Lampung sebagai produk unggulan',
      tips: 'Cuci dengan tangan menggunakan sabun khusus batik untuk menjaga warna motif'
    }
  ]
};

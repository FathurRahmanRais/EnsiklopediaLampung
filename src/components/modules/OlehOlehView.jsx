import React, { useState } from 'react';
import PdfCategoryWidget from '@/components/common/PdfCategoryWidget';
import tapisCategoryBg from '@/assets/image/tapis_category_bg.png';
import SigerIcon from '@/components/common/SigerIcon';
import { Scissors, Coffee, ShoppingBag, Flame, Sparkles, Palette } from 'lucide-react';

const OLEHOLEH_DATA = {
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

const TAB_CONFIG = [
  { id: 'kainTapis', label: 'Kain Tapis', icon: <Scissors size={14} />, color: '#b45309', bg: '#fffbeb', count: OLEHOLEH_DATA.kainTapis.length },
  { id: 'kuliner', label: 'Kuliner & Rempah', icon: <Coffee size={14} />, color: '#be185d', bg: '#fdf2f8', count: OLEHOLEH_DATA.kuliner.length },
  { id: 'kerajinan', label: 'Kerajinan & Suvenir', icon: <Palette size={14} />, color: '#0369a1', bg: '#eff6ff', count: OLEHOLEH_DATA.kerajinan.length }
];

const OlehOlehView = () => {
  const [activeTab, setActiveTab] = useState('kainTapis');
  const [expandedId, setExpandedId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const activeConfig = TAB_CONFIG.find(t => t.id === activeTab);
  const currentData = OLEHOLEH_DATA[activeTab].filter(item =>
    item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.kategori.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.deskripsi.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%' }}>
      {/* Header Banner */}
      <div style={{
        backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.90) 0%, rgba(180, 83, 9, 0.88) 100%), url(${tapisCategoryBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: '#ffffff',
        borderRadius: '16px',
        padding: '28px 32px',
        border: '1.5px solid #fde68a',
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.14)',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: '800', color: '#fef08a', textTransform: 'uppercase', letterSpacing: '1px', backgroundColor: 'rgba(255,255,255,0.15)', padding: '4px 12px', borderRadius: '4px', border: '1px solid rgba(254,240,138,0.4)', backdropFilter: 'blur(4px)' }}>
            Ensiklopedia Oleh-Oleh
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            border: '1px solid rgba(254, 240, 138, 0.5)',
            borderRadius: '8px',
            padding: '6px 10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(4px)'
          }}>
            <SigerIcon width={32} height={20} color="#fef08a" />
          </div>
          <h2 style={{ fontSize: '24px', fontWeight: '900', color: '#ffffff', margin: 0, fontFamily: "'Playfair Display', Georgia, serif", textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
            Kain Tapis, Kopi Robusta, Keripik Pisang & Suvenir Khas Lampung
          </h2>
        </div>

        <div style={{
          width: '100%',
          height: '2px',
          background: 'linear-gradient(90deg, rgba(254, 240, 138, 0.8) 0%, rgba(217, 119, 6, 0.6) 50%, rgba(254, 240, 138, 0.1) 100%)',
          borderRadius: '2px',
          margin: '2px 0 6px 0'
        }} />

        <p style={{ fontSize: '13.5px', color: '#f1f5f9', margin: 0, lineHeight: 1.6, maxWidth: '900px', textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}>
          Panduan belanja oleh-oleh otentik Lampung berdasarkan data Dekranasda Provinsi Lampung, Dinas Perindustrian & Perdagangan Lampung, dan BPS Lampung 2023. Lengkap dengan kisaran harga, lokasi terpercaya, tips memilih, dan informasi pengakuan budaya.
        </p>
      </div>

      {/* Highlight Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
        {[
          { icon: <Scissors size={24} style={{ color: '#b45309' }} />, label: 'Kain Tapis Asli', sub: 'WBTb Indonesia 2013', color: '#b45309' },
          { icon: <Coffee size={24} style={{ color: '#92400e' }} />, label: 'Kopi Robusta', sub: '70% ekspor nasional', color: '#92400e' },
          { icon: <ShoppingBag size={24} style={{ color: '#ca8a04' }} />, label: 'Keripik Pisang', sub: '10+ varian rasa Gang PU', color: '#ca8a04' },
          { icon: <Flame size={24} style={{ color: '#dc2626' }} />, label: 'Lada Hitam', sub: '30% ekspor lada Indonesia', color: '#dc2626' }
        ].map((item, idx) => (
          <div key={idx} style={{
            backgroundColor: '#ffffff',
            borderRadius: '14px',
            padding: '18px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 12px rgba(0,0,0,0.02)',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px'
          }}>
            <div style={{ marginBottom: '4px' }}>{item.icon}</div>
            <div style={{ fontSize: '14px', fontWeight: '800', color: item.color }}>{item.label}</div>
            <div style={{ fontSize: '11.5px', color: '#64748b' }}>{item.sub}</div>
          </div>
        ))}
      </div>

      {/* Tab Navigation & Search */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px' }}>
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto' }}>
          {TAB_CONFIG.map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setExpandedId(null); }}
                style={{
                  padding: '10px 18px',
                  borderRadius: '10px',
                  fontSize: '13px',
                  fontWeight: '800',
                  cursor: 'pointer',
                  border: 'none',
                  backgroundColor: isActive ? tab.color : '#f1f5f9',
                  color: isActive ? '#ffffff' : '#475569',
                  transition: 'all 0.2s ease',
                  boxShadow: isActive ? `0 4px 12px rgba(0,0,0,0.2)` : 'none',
                  whiteSpace: 'nowrap',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                {tab.icon} {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>
        <input
          type="text"
          placeholder="Cari oleh-oleh..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: '9px 16px',
            borderRadius: '20px',
            border: '1px solid #cbd5e1',
            fontSize: '13px',
            width: '220px',
            outline: 'none'
          }}
        />
      </div>

      {/* Content Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '18px' }}>
        {currentData.map(item => {
          const isExpanded = expandedId === item.id;
          return (
            <div
              key={item.id}
              style={{
                backgroundColor: '#ffffff',
                border: isExpanded ? `2px solid ${activeConfig.color}` : '1px solid #e2e8f0',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: isExpanded ? `0 8px 24px rgba(0,0,0,0.08)` : '0 2px 8px rgba(0,0,0,0.02)',
                transition: 'all 0.2s ease'
              }}
            >
              {/* Card Header */}
              <div
                onClick={() => setExpandedId(isExpanded ? null : item.id)}
                style={{
                  padding: '20px',
                  cursor: 'pointer',
                  backgroundColor: isExpanded ? activeConfig.bg : '#ffffff'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '10px', fontWeight: '800', textTransform: 'uppercase', color: activeConfig.color, backgroundColor: activeConfig.bg, padding: '2px 8px', borderRadius: '4px', border: `1px solid ${activeConfig.color}33` }}>
                        {item.kategori}
                      </span>
                      <span style={{ fontSize: '11px', fontWeight: '800', color: '#059669', backgroundColor: '#ecfdf5', padding: '2px 8px', borderRadius: '4px' }}>
                        💰 {item.harga}
                      </span>
                    </div>
                    <h3 style={{ fontSize: '17px', fontWeight: '800', color: '#0f172a', margin: 0, fontFamily: 'Georgia, serif' }}>
                      {item.nama}
                    </h3>
                    {!isExpanded && (
                      <p style={{ fontSize: '12.5px', color: '#64748b', margin: '6px 0 0 0', lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {item.deskripsi}
                      </p>
                    )}
                  </div>
                  <div style={{
                    minWidth: '28px', height: '28px', borderRadius: '50%',
                    backgroundColor: activeConfig.color, color: '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '14px', fontWeight: '700', flexShrink: 0,
                    transition: 'transform 0.2s ease',
                    transform: isExpanded ? 'rotate(45deg)' : 'none'
                  }}>
                    +
                  </div>
                </div>
              </div>

              {/* Expanded Detail */}
              {isExpanded && (
                <div style={{ padding: '0 20px 22px 20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <p style={{ fontSize: '13.5px', color: '#334155', lineHeight: 1.7, margin: 0 }}>
                    {item.deskripsi}
                  </p>

                  {/* Ciri Khas */}
                  <div style={{ backgroundColor: activeConfig.bg, borderRadius: '10px', padding: '12px', border: `1px solid ${activeConfig.color}33`, borderLeft: `4px solid ${activeConfig.color}` }}>
                    <div style={{ fontSize: '11px', fontWeight: '800', color: activeConfig.color, textTransform: 'uppercase', marginBottom: '4px' }}>
                      ✨ CIRI KHAS & KEUNGGULAN
                    </div>
                    <p style={{ fontSize: '12.5px', color: '#334155', margin: 0, lineHeight: 1.5 }}>{item.ciriKhas}</p>
                  </div>

                  {/* Lokasi Beli */}
                  <div style={{ backgroundColor: '#f0fdf4', borderRadius: '10px', padding: '12px', border: '1px solid #bbf7d0' }}>
                    <div style={{ fontSize: '11px', fontWeight: '800', color: '#15803d', textTransform: 'uppercase', marginBottom: '4px' }}>
                      📍 TEMPAT BELI TERPERCAYA
                    </div>
                    <p style={{ fontSize: '12.5px', color: '#166534', margin: 0, lineHeight: 1.5 }}>{item.lokasiBeli}</p>
                  </div>

                  {/* Tips */}
                  <div style={{ backgroundColor: '#fffbeb', borderRadius: '10px', padding: '12px', border: '1px solid #fde68a' }}>
                    <div style={{ fontSize: '11px', fontWeight: '800', color: '#b45309', textTransform: 'uppercase', marginBottom: '4px' }}>
                      💡 TIPS MEMILIH
                    </div>
                    <p style={{ fontSize: '12.5px', color: '#78350f', margin: 0, lineHeight: 1.5 }}>{item.tips}</p>
                  </div>

                  {/* Pengakuan */}
                  <div style={{ fontSize: '11.5px', color: '#64748b', fontStyle: 'italic', borderTop: '1px solid #f1f5f9', paddingTop: '8px' }}>
                    🏆 <strong>Pengakuan:</strong> {item.pengakuan}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* PDF Widget */}
      <PdfCategoryWidget categoryName="Oleh-Oleh Khas" title="📚 Buku Referensi Kerajinan, Tapis & Oleh-Oleh Khas Lampung PDF" />
    </div>
  );
};

export default OlehOlehView;

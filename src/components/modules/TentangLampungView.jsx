import React, { useState } from 'react';
import { TENTANG_LAMPUNG_DATA } from '@/data/ensiklopediaData';
import PdfCategoryWidget from '@/components/common/PdfCategoryWidget';
import tapisCategoryBg from '@/assets/image/tapis_category_bg.png';
import SigerIcon from '@/components/common/SigerIcon';
import {
  Crown,
  Users,
  MessageSquare,
  HeartHandshake,
  Landmark,
  Calendar,
  Map,
  Scroll,
  Building,
  UserCheck,
  BarChart2,
  Waves,
  Mountain
} from 'lucide-react';

const PIIL_PESENGGIRI_PILLARS = [
  {
    id: 'juluk-adok',
    nama: 'Juluk Adok',
    icon: <Crown size={22} style={{ color: '#d97706' }} />,
    tagline: 'Gelar Kehormatan & Nama Baik',
    deskripsi: 'Juluk adalah gelar kehormatan masa remaja, sedangkan Adok adalah gelar adat resmi setelah menikah. Falsafah ini mewajibkan setiap warga Lampung untuk bertindak mulia, menjaga kehormatan, serta mencerminkan bobot nama dan gelar yang disandangnya.'
  },
  {
    id: 'nemui-nyimah',
    nama: 'Nemui Nyimah',
    icon: <Users size={22} style={{ color: '#047857' }} />,
    tagline: 'Ramah Tamah & Pemurah pada Tamu',
    deskripsi: 'Nemui berarti bertamu/bersilaturahmi, Nyimah berarti murah hati dan santun. Menuntut setiap warga Lampung untuk selalu terbuka, bersikap ramah, serta menghormati dan melayani setiap tamu tanpa membeda-bedakan latar belakang.'
  },
  {
    id: 'nengah-nyappur',
    nama: 'Nengah Nyappur',
    icon: <MessageSquare size={22} style={{ color: '#1d4ed8' }} />,
    tagline: 'Inklusif & Musyawarah Bermasyarakat',
    deskripsi: 'Nengah berarti berada di tengah pergaulan, Nyappur berarti mudah membaur dan toleran. Falsafah keterbukaan sosial yang mendorong warga Lampung berwawasan luas, pandai bergaul, serta aktif dalam kegiatan kemasyarakatan.'
  },
  {
    id: 'sakai-sambayan',
    nama: 'Sakai Sambayan',
    icon: <HeartHandshake size={22} style={{ color: '#b45309' }} />,
    tagline: 'Gotong Royong & Solidaritas Sosial',
    deskripsi: 'Sakai berarti saling memberi, Sambayan berarti bahu-membahu. Mengajarkan semangat gotong royong dan tolong-menolong tanpa pamrih dalam keadaan suka (pesta adat/pernikahan) maupun duka (musibah/bencana).'
  }
];

const LAMPUNG_QUICK_FACTS = [
  { label: 'Ibu Kota', val: 'Kota Bandar Lampung', icon: <Landmark size={20} style={{ color: '#d97706' }} /> },
  { label: 'Hari Jadi Resmi', val: '18 Maret 1964', icon: <Calendar size={20} style={{ color: '#047857' }} /> },
  { label: 'Luas Wilayah', val: '±35.376,50 km²', icon: <Map size={20} style={{ color: '#1d4ed8' }} /> },
  { label: 'Semboyan Daerah', val: 'Sang Bumi Ruwa Jurai', icon: <Scroll size={20} style={{ color: '#b45309' }} /> },
  { label: 'Pembagian Wilayah', val: '13 Kabupaten & 2 Kota', icon: <Building size={20} style={{ color: '#0f172a' }} /> },
  { label: 'Jumlah Penduduk', val: '~9,00 Juta Jiwa (BPS)', icon: <UserCheck size={20} style={{ color: '#7c3aed' }} /> }
];

const TentangLampungView = () => {
  const [selectedItem, setSelectedItem] = useState(TENTANG_LAMPUNG_DATA[0]);
  const [selectedPillar, setSelectedPillar] = useState(PIIL_PESENGGIRI_PILLARS[0]);
  const [activeCategory, setActiveCategory] = useState('Semua');

  const categories = ['Semua', 'Profil Umum', 'Geografi & Alam', 'Demografi & Suku', 'Struktur Adat & Falsafah', 'Potensi & Komoditas'];

  const filteredItems = activeCategory === 'Semua' 
    ? TENTANG_LAMPUNG_DATA 
    : TENTANG_LAMPUNG_DATA.filter(item => item.kategori === activeCategory);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', width: '100%' }}>
      {/* Main Banner */}
      <div style={{
        backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.90) 0%, rgba(180, 83, 9, 0.88) 100%), url(${tapisCategoryBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderRadius: '16px',
        padding: '28px 32px',
        border: '1.5px solid #fde68a',
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.14)',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        color: '#ffffff'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: '800', color: '#fef08a', textTransform: 'uppercase', letterSpacing: '1px', backgroundColor: 'rgba(255, 255, 255, 0.15)', padding: '4px 12px', borderRadius: '4px', border: '1px solid rgba(254, 240, 138, 0.4)', backdropFilter: 'blur(4px)' }}>
            Ensiklopedia Tentang Lampung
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
            Profil Terpadu, Geografi, Kebudayaan & Falsafah Sang Bumi Ruwa Jurai
          </h2>
        </div>

        <div style={{
          width: '100%',
          height: '2px',
          background: 'linear-gradient(90deg, rgba(254, 240, 138, 0.8) 0%, rgba(217, 119, 6, 0.6) 50%, rgba(254, 240, 138, 0.1) 100%)',
          borderRadius: '2px',
          margin: '2px 0 6px 0'
        }} />

        <p style={{ fontSize: '13.5px', color: '#f1f5f9', margin: 0, lineHeight: 1.6, textShadow: '0 1px 2px rgba(0,0,0,0.3)', maxWidth: '900px' }}>
          Halaman komprehensif yang menyajikan informasi resmi dan terpercaya mengenai Provinsi Lampung: identitas daerah, sejarah pembentukan, kondisi geografis & bentang alam, kemajemukan masyarakat, dualisme kebudayaan adat Saibatin & Pepadun, empat pilar etika Piil Pesenggiri, hingga komoditas unggulan dan prospek pembangunan masa depan.
        </p>
      </div>

      {/* Quick Facts Grid Bar */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '20px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 14px rgba(0, 0, 0, 0.03)',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '18px' }}>📊</span>
          <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#0f172a', margin: 0, fontFamily: 'Georgia, serif' }}>
            Fakta Singkat & Identitas Resmi Provinsi Lampung
          </h3>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '12px'
        }}>
          {LAMPUNG_QUICK_FACTS.map((fact, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: '#fffbeb',
                border: '1px solid #fde68a',
                borderRadius: '10px',
                padding: '12px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              <span style={{ fontSize: '22px' }}>{fact.icon}</span>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '10.5px', color: '#b45309', fontWeight: '700', textTransform: 'uppercase' }}>
                  {fact.label}
                </span>
                <span style={{ fontSize: '13px', color: '#78350f', fontWeight: '800' }}>
                  {fact.val}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Piil Pesenggiri Section */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '24px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 14px rgba(0, 0, 0, 0.03)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
          <div>
            <span style={{ fontSize: '10px', fontWeight: '800', color: '#b45309', textTransform: 'uppercase', letterSpacing: '1px' }}>
              📜 PEDOMAN ETIKA & MORALITAS UTAMA
            </span>
            <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a', margin: '2px 0 0 0', fontFamily: 'Georgia, serif' }}>
              4 Pilar Falsafah Hidup Piil Pesenggiri
            </h3>
          </div>
          <span style={{ fontSize: '12px', color: '#64748b', fontStyle: 'italic' }}>
            Klik pilar di bawah untuk penjelasan lengkap
          </span>
        </div>

        {/* 4 Pillars Displayed In 1 Single Horizontal Row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '12px',
          marginBottom: '20px',
          overflowX: 'auto'
        }}>
          {PIIL_PESENGGIRI_PILLARS.map((pillar) => {
            const isActive = selectedPillar.id === pillar.id;
            return (
              <button
                key={pillar.id}
                onClick={() => setSelectedPillar(pillar)}
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  border: isActive ? '2px solid #d97706' : '1px solid #e2e8f0',
                  backgroundColor: isActive ? '#fffbeb' : '#f8fafc',
                  textAlign: 'left',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: isActive ? '0 4px 14px rgba(217, 119, 6, 0.15)' : 'none'
                }}
              >
                <div style={{ fontSize: '24px', marginBottom: '6px' }}>{pillar.icon}</div>
                <div style={{ fontSize: '14px', fontWeight: '800', color: isActive ? '#78350f' : '#0f172a' }}>
                  {pillar.nama}
                </div>
                <div style={{ fontSize: '11px', color: isActive ? '#b45309' : '#64748b', marginTop: '2px', fontWeight: '600' }}>
                  {pillar.tagline}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Pillar Detail Card */}
        <div style={{
          backgroundColor: '#fffbeb',
          border: '1px solid #fde68a',
          borderRadius: '12px',
          padding: '20px',
          display: 'flex',
          gap: '16px',
          alignItems: 'flex-start'
        }}>
          <span style={{ fontSize: '36px', lineHeight: 1 }}>{selectedPillar.icon}</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: '800', color: '#78350f', margin: 0 }}>
                {selectedPillar.nama} — {selectedPillar.tagline}
              </h4>
            </div>
            <p style={{ fontSize: '13px', color: '#451a03', lineHeight: 1.6, margin: 0 }}>
              {selectedPillar.deskripsi}
            </p>
          </div>
        </div>
      </div>

      {/* Comparison Box: Saibatin vs Pepadun */}
      <div style={{
        backgroundColor: '#0f172a',
        color: '#ffffff',
        borderRadius: '16px',
        padding: '24px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '20px',
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.2)'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', borderRight: '1px solid #334155', paddingRight: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Waves size={18} style={{ color: '#60a5fa' }} />
            <h4 style={{ fontSize: '16px', fontWeight: '800', color: '#60a5fa', margin: 0 }}>
              Adat Saibatin (Masyarakat Pesisir)
            </h4>
          </div>
          <ul style={{ fontSize: '12.5px', color: '#cbd5e1', lineHeight: 1.7, paddingLeft: '18px', margin: 0 }}>
            <li><strong>Sistem Kepemimpinan:</strong> Aristokratis Patrilineal (garis keturunan lurus anak laki-laki tertua/Pun/Pangeran).</li>
            <li><strong>Mahkota Siger:</strong> Memiliki <strong>7 Lekuk Tanduk</strong> melambangkan 7 pilar keturunan raja Saibatin.</li>
            <li><strong>Wilayah Utama:</strong> Lampung Barat (Sekala Brak), Pesisir Barat, Lampung Selatan, Tanggamus, Pesawaran.</li>
            <li><strong>Gelar Adat (Adok):</strong> Sultan, Pangeran, Raden, Minak, Kimas (Warisan murni keturunan).</li>
          </ul>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Mountain size={18} style={{ color: '#f59e0b' }} />
            <h4 style={{ fontSize: '16px', fontWeight: '800', color: '#f59e0b', margin: 0 }}>
              Adat Pepadun (Masyarakat Pedalaman)
            </h4>
          </div>
          <ul style={{ fontSize: '12.5px', color: '#cbd5e1', lineHeight: 1.7, paddingLeft: '18px', margin: 0 }}>
            <li><strong>Sistem Kepemimpinan:</strong> Musyawarah & Demokratis (dapat dicapai melalui ritual Begawi Cakak Pepadun).</li>
            <li><strong>Mahkota Siger:</strong> Memiliki <strong>9 Lekuk Tanduk</strong> melambangkan 9 Buay/Marga Abung Siwo Mego.</li>
            <li><strong>Wilayah Utama:</strong> Kotabumi, Abung, Central Lampung, Tulang Bawang, Way Kanan, Pubian.</li>
            <li><strong>Gelar Adat (Adok):</strong> Sutan, Pengiran, Ratu, Raden, Minak (Diperoleh melalui Begawi & Musyawarah).</li>
          </ul>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px', scrollbarWidth: 'none' }}>
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '8px 16px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: '700',
                border: isActive ? '1px solid #d97706' : '1px solid #cbd5e1',
                backgroundColor: isActive ? '#fffbeb' : '#ffffff',
                color: isActive ? '#b45309' : '#475569',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                boxShadow: isActive ? '0 2px 8px rgba(217, 119, 6, 0.15)' : 'none'
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Selected Main Article Detail View */}
      {selectedItem && (
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          border: '1px solid #e2e8f0',
          padding: '28px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '28px',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '11px', fontWeight: '800', color: '#b45309', backgroundColor: '#fffbeb', padding: '4px 12px', borderRadius: '20px', border: '1px solid #fde68a' }}>
                {selectedItem.kategori}
              </span>
              <span style={{ fontSize: '12px', color: '#64748b' }}>
                📍 {selectedItem.wilayah}
              </span>
            </div>

            <h3 style={{ fontSize: '22px', fontWeight: '900', color: '#0f172a', margin: 0, fontFamily: 'Georgia, serif', lineHeight: 1.3 }}>
              {selectedItem.judul}
            </h3>

            <p style={{ fontSize: '14px', fontWeight: '600', color: '#334155', fontStyle: 'italic', margin: 0, borderLeft: '3px solid #d97706', paddingLeft: '12px' }}>
              "{selectedItem.ringkasan}"
            </p>

            <div style={{ fontSize: '13.5px', color: '#475569', lineHeight: '1.7', whiteSpace: 'pre-line' }}>
              {selectedItem.isi}
            </div>

            {/* Poin-poin Penting */}
            {selectedItem.poinPenting && selectedItem.poinPenting.length > 0 && (
              <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '16px', border: '1px solid #e2e8f0', marginTop: '4px' }}>
                <span style={{ fontSize: '11px', fontWeight: '800', color: '#047857', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
                  📌 POIN KUNCI & PEMBAHASAN RESMI:
                </span>
                <ul style={{ margin: '8px 0 0 0', paddingLeft: '20px', fontSize: '12.5px', color: '#334155', lineHeight: 1.6 }}>
                  {selectedItem.poinPenting.map((poin, idx) => (
                    <li key={idx}>{poin}</li>
                  ))}
                </ul>
              </div>
            )}

            <div style={{ backgroundColor: '#fffbeb', borderRadius: '10px', padding: '12px 16px', border: '1px solid #fde68a' }}>
              <span style={{ fontSize: '11px', fontWeight: '800', color: '#b45309', textTransform: 'uppercase' }}>
                💡 Falsafah / Visi Terkait:
              </span>
              <p style={{ fontSize: '12.5px', color: '#78350f', margin: '4px 0 0 0', fontWeight: '600' }}>
                {selectedItem.falsafah}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <img
              src={selectedItem.gambar}
              alt={selectedItem.judul}
              style={{ width: '100%', height: '280px', objectFit: 'cover', borderRadius: '14px', boxShadow: '0 4px 16px rgba(0,0,0,0.1)' }}
            />

            <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '16px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ fontSize: '12px', fontWeight: '700', color: '#0f172a' }}>
                🏷️ Identitas & Wilayah Cakupan
              </div>
              <div style={{ fontSize: '12px', color: '#475569', lineHeight: 1.5 }}>
                {selectedItem.gelar}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Grid of Items */}
      <div>
        <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a', marginBottom: '14px', fontFamily: 'Georgia, serif' }}>
          Daftar Topik Utama Tentang Lampung ({filteredItems.length})
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
          {filteredItems.map((item) => {
            const isSelected = selectedItem?.id === item.id;
            return (
              <div
                key={item.id}
                onClick={() => {
                  setSelectedItem(item);
                  window.scrollTo({ top: 400, behavior: 'smooth' });
                }}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '14px',
                  border: isSelected ? '2px solid #d97706' : '1px solid #e2e8f0',
                  padding: '16px',
                  cursor: 'pointer',
                  boxShadow: isSelected ? '0 6px 18px rgba(217, 119, 6, 0.15)' : '0 2px 8px rgba(0,0,0,0.02)',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}
              >
                <img
                  src={item.gambar}
                  alt={item.judul}
                  style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '10px' }}
                />

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '10px', fontWeight: '800', color: '#b45309', backgroundColor: '#fffbeb', padding: '2px 8px', borderRadius: '4px' }}>
                    {item.kategori}
                  </span>
                  <span style={{ fontSize: '10.5px', color: '#64748b' }}>
                    📍 {item.wilayah}
                  </span>
                </div>

                <h4 style={{ fontSize: '15px', fontWeight: '800', color: '#0f172a', margin: 0 }}>
                  {item.judul}
                </h4>

                <p style={{ fontSize: '12px', color: '#475569', margin: 0, lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {item.ringkasan}
                </p>

                <button style={{
                  marginTop: 'auto',
                  padding: '6px 12px',
                  borderRadius: '6px',
                  border: isSelected ? '1px solid #d97706' : '1px solid #cbd5e1',
                  backgroundColor: isSelected ? '#fffbeb' : '#f8fafc',
                  color: isSelected ? '#b45309' : '#475569',
                  fontSize: '11.5px',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}>
                  {isSelected ? '✓ Sedang Dibaca' : 'Baca Ulasan Lengkap ➔'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* PDF Reference Books for Tentang Lampung */}
      <PdfCategoryWidget categoryName="Tentang Lampung" title="📚 Buku Referensi & Dokumentasi Tentang Lampung PDF" />
    </div>
  );
};

export default TentangLampungView;

import React, { useState } from 'react';
import { PENDIDIKAN_SAINS_DATA } from '@/data/ensiklopediaData';
import PdfCategoryWidget from '@/components/common/PdfCategoryWidget';
import tapisCategoryBg from '@/assets/image/tapis_category_bg.png';
import SigerIcon from '@/components/common/SigerIcon';

const PendidikanSainsView = () => {
  const [selectedItem, setSelectedItem] = useState(PENDIDIKAN_SAINS_DATA[0]);
  const [activeCategory, setActiveCategory] = useState('Semua');

  const categories = [
    'Semua',
    'Perguruan Tinggi & Riset',
    'Observatorium & Astronomi',
    'Kebun Raya & Etnobotani',
    'Bahasa & Digitalisasi Manuskrip'
  ];

  const filteredItems = activeCategory === 'Semua'
    ? PENDIDIKAN_SAINS_DATA
    : PENDIDIKAN_SAINS_DATA.filter(item => item.kategori === activeCategory);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', width: '100%' }}>
      {/* Header Banner */}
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
          <span style={{ fontSize: '11px', fontWeight: '800', color: '#fef08a', textTransform: 'uppercase', letterSpacing: '1px', backgroundColor: 'rgba(255,255,255,0.15)', padding: '4px 12px', borderRadius: '4px', border: '1px solid rgba(254,240,138,0.4)', backdropFilter: 'blur(4px)' }}>
            Ensiklopedia Pendidikan & Sains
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
            Perguruan Tinggi Unggulan, Observatorium Astronomi & Etnobotani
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
          Pusat studi akademik dan lembaga riset kebudayaan Provinsi Lampung: Universitas Lampung (UNILA), Institut Teknologi Sumatera (ITERA), UIN Raden Inten Lampung, Observatorium Astronomi OAIL, Kebun Raya Liwa, dan Balai Bahasa Preservasi Manuskrip.
        </p>
      </div>

      {/* Academic Excellence Highlight Bar */}
      <div style={{
        backgroundColor: '#0f172a',
        color: '#ffffff',
        borderRadius: '16px',
        padding: '20px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px',
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.2)'
      }}>
        <div>
          <span style={{ fontSize: '10px', fontWeight: '800', color: '#60a5fa', textTransform: 'uppercase', letterSpacing: '1px' }}>
            🌟 PUSAT KEUNGGULAN AKADEMIK & RISET SUMATRA
          </span>
          <h3 style={{ fontSize: '17px', fontWeight: '800', margin: '2px 0 0 0', color: '#ffffff' }}>
            Lembaga Pendidikan Tinggi & Konservasi Sains
          </h3>
        </div>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <div style={{ backgroundColor: '#1e293b', border: '1px solid #334155', padding: '8px 14px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '16px' }}>🏫</span>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '12px', fontWeight: '700', color: '#60a5fa' }}>Unila</span>
              <span style={{ fontSize: '10px', color: '#cbd5e1' }}>Akreditasi Unggul</span>
            </div>
          </div>

          <div style={{ backgroundColor: '#1e293b', border: '1px solid #334155', padding: '8px 14px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '16px' }}>🔭</span>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '12px', fontWeight: '700', color: '#f59e0b' }}>ITERA OAIL</span>
              <span style={{ fontSize: '10px', color: '#cbd5e1' }}>Observatorium Sumatra</span>
            </div>
          </div>

          <div style={{ backgroundColor: '#1e293b', border: '1px solid #334155', padding: '8px 14px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '16px' }}>🌺</span>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '12px', fontWeight: '700', color: '#34d399' }}>Kebun Raya Liwa</span>
              <span style={{ fontSize: '10px', color: '#cbd5e1' }}>Konservasi BRIN</span>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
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
                border: isActive ? '1px solid #1d4ed8' : '1px solid #cbd5e1',
                backgroundColor: isActive ? '#eff6ff' : '#ffffff',
                color: isActive ? '#1d4ed8' : '#475569',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                boxShadow: isActive ? '0 2px 8px rgba(29, 78, 216, 0.15)' : 'none'
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Selected Item Detailed Card Display */}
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
              <span style={{ fontSize: '11px', fontWeight: '800', color: '#1d4ed8', backgroundColor: '#eff6ff', padding: '4px 12px', borderRadius: '20px', border: '1px solid #bfdbfe' }}>
                {selectedItem.kategori}
              </span>
              <span style={{ fontSize: '12px', color: '#64748b' }}>
                📍 {selectedItem.lokasi}
              </span>
            </div>

            <h3 style={{ fontSize: '22px', fontWeight: '900', color: '#0f172a', margin: 0, fontFamily: 'Georgia, serif', lineHeight: 1.3 }}>
              {selectedItem.nama}
            </h3>

            <p style={{ fontSize: '14px', fontWeight: '600', color: '#334155', fontStyle: 'italic', margin: 0, borderLeft: '3px solid #1d4ed8', paddingLeft: '12px' }}>
              "{selectedItem.ringkasan}"
            </p>

            <p style={{ fontSize: '13.5px', color: '#475569', lineHeight: '1.7', margin: 0 }}>
              {selectedItem.deskripsi}
            </p>

            {/* Fakultas & Pusat Riset */}
            {selectedItem.fakultasRiset && (
              <div style={{ backgroundColor: '#eff6ff', borderRadius: '10px', padding: '14px', border: '1px solid #bfdbfe' }}>
                <span style={{ fontSize: '11px', fontWeight: '800', color: '#1d4ed8', textTransform: 'uppercase' }}>
                  🏛️ Fakultas / Divisi Riset Utama:
                </span>
                <p style={{ fontSize: '12.5px', color: '#1e3a8a', margin: '4px 0 0 0', fontWeight: '600', lineHeight: 1.5 }}>
                  {selectedItem.fakultasRiset}
                </p>
              </div>
            )}

            {/* Poin-poin Penting */}
            {selectedItem.poinPenting && selectedItem.poinPenting.length > 0 && (
              <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '16px', border: '1px solid #e2e8f0' }}>
                <span style={{ fontSize: '11px', fontWeight: '800', color: '#0f172a', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
                  💡 KONTRIBUSI PENDIDIKAN & SAINS BUDAYA:
                </span>
                <ul style={{ margin: '8px 0 0 0', paddingLeft: '20px', fontSize: '12.5px', color: '#334155', lineHeight: 1.6 }}>
                  {selectedItem.poinPenting.map((poin, idx) => (
                    <li key={idx}>{poin}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <img
              src={selectedItem.gambar}
              alt={selectedItem.nama}
              style={{ width: '100%', height: '280px', objectFit: 'cover', borderRadius: '14px', boxShadow: '0 4px 16px rgba(0,0,0,0.1)' }}
            />

            <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '16px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ fontSize: '12px', fontWeight: '700', color: '#0f172a', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span>📅 Berdiri Sejak</span>
                <span style={{ color: '#1d4ed8', fontWeight: '800' }}>{selectedItem.tahunBerdiri}</span>
              </div>
              <div style={{ fontSize: '12px', color: '#475569', lineHeight: 1.5 }}>
                <strong>Predikat / Status:</strong> {selectedItem.status}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Grid of Academic Cards */}
      <div>
        <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a', marginBottom: '14px', fontFamily: 'Georgia, serif' }}>
          Daftar Lembaga Pendidikan & Sains Budaya Lampung ({filteredItems.length})
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
          {filteredItems.map((item) => {
            const isSelected = selectedItem?.id === item.id;
            return (
              <div
                key={item.id}
                onClick={() => {
                  setSelectedItem(item);
                  window.scrollTo({ top: 380, behavior: 'smooth' });
                }}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '14px',
                  border: isSelected ? '2px solid #1d4ed8' : '1px solid #e2e8f0',
                  padding: '16px',
                  cursor: 'pointer',
                  boxShadow: isSelected ? '0 6px 18px rgba(29, 78, 216, 0.15)' : '0 2px 8px rgba(0,0,0,0.02)',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}
              >
                <img
                  src={item.gambar}
                  alt={item.nama}
                  style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '10px' }}
                />

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '10px', fontWeight: '800', color: '#1d4ed8', backgroundColor: '#eff6ff', padding: '2px 8px', borderRadius: '4px' }}>
                    {item.kategori}
                  </span>
                  <span style={{ fontSize: '10.5px', color: '#64748b' }}>
                    📍 {item.lokasi.split(',')[0]}
                  </span>
                </div>

                <h4 style={{ fontSize: '15px', fontWeight: '800', color: '#0f172a', margin: 0 }}>
                  {item.nama}
                </h4>

                <p style={{ fontSize: '12px', color: '#475569', margin: 0, lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {item.ringkasan}
                </p>

                <button style={{
                  marginTop: 'auto',
                  padding: '6px 12px',
                  borderRadius: '6px',
                  border: isSelected ? '1px solid #1d4ed8' : '1px solid #cbd5e1',
                  backgroundColor: isSelected ? '#eff6ff' : '#f8fafc',
                  color: isSelected ? '#1d4ed8' : '#475569',
                  fontSize: '11.5px',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}>
                  {isSelected ? '✓ Sedang Dibaca' : 'Pelajari Profil Lembaga ➔'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* PDF Reference Books for Pendidikan & Sains */}
      <PdfCategoryWidget categoryName="Pendidikan & Sains" title="📚 Buku Referensi & Jurnal Ilmiah Pendidikan Lampung PDF" />
    </div>
  );
};

export default PendidikanSainsView;

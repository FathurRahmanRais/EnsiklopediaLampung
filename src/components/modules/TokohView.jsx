import React, { useState } from 'react';
import { TOKOH_DATA } from '@/data/ensiklopediaData';
import PdfCategoryWidget from '@/components/common/PdfCategoryWidget';
import ArticleCategoryWidget from '@/components/common/ArticleCategoryWidget';
import tapisCategoryBg from '@/assets/image/tapis_category_bg.png';
import SigerIcon from '@/components/common/SigerIcon';

const TokohView = () => {
  const [filterCategory, setFilterCategory] = useState('Semua');
  const [selectedTokoh, setSelectedTokoh] = useState(null);

  const categories = ['Semua', 'Tokoh Sejarah & Perjuangan', 'Tokoh Adat & Budaya', 'Tokoh Ilmuwan & Akademisi', 'Tokoh Pemerintahan & Sejarah'];

  const filteredTokoh = TOKOH_DATA.filter(item => {
    if (filterCategory === 'Semua') return true;
    return item.kategori === filterCategory;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%' }}>
      {/* Banner */}
      <div style={{
        backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.90) 0%, rgba(180, 83, 9, 0.88) 100%), url(${tapisCategoryBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderRadius: '16px',
        padding: '28px 32px',
        border: '1.5px solid #fde68a',
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.14)',
        color: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: '800', color: '#fef08a', textTransform: 'uppercase', letterSpacing: '1px', backgroundColor: 'rgba(255,255,255,0.15)', padding: '4px 12px', borderRadius: '4px', border: '1px solid rgba(254,240,138,0.4)', backdropFilter: 'blur(4px)' }}>
            Ensiklopedia Tokoh Lampung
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
            Direktori Profil & Kontribusi Tokoh Sang Bumi Ruwa Jurai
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
          Mendokumentasikan rekam jejak, karya, dan pengabdian pahlawan nasional, pemangku adat, pejuang kemerdekaan, akademisi, dan pelestari budaya Lampung.
        </p>
      </div>

      {/* Category Pills */}
      <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '6px' }}>
        {categories.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => setFilterCategory(cat)}
            style={{
              padding: '8px 16px',
              borderRadius: '24px',
              fontSize: '12.5px',
              fontWeight: '600',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              border: filterCategory === cat ? '1px solid #d97706' : '1px solid #e2e8f0',
              backgroundColor: filterCategory === cat ? '#fffbeb' : '#ffffff',
              color: filterCategory === cat ? '#b45309' : '#475569',
              boxShadow: filterCategory === cat ? '0 4px 12px rgba(217, 119, 6, 0.15)' : '0 2px 4px rgba(0,0,0,0.02)'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Figures Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
        {filteredTokoh.map(tokoh => (
          <div
            key={tokoh.id}
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '14px',
              border: '1px solid #e2e8f0',
              overflow: 'hidden',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.03)',
              display: 'flex',
              flexDirection: 'column',
              transition: 'transform 0.2s ease, boxShadow 0.2s ease'
            }}
          >
            <img
              src={tokoh.gambar}
              alt={tokoh.nama}
              style={{ width: '100%', height: '200px', objectFit: 'cover' }}
            />

            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
              <span style={{ fontSize: '10px', fontWeight: '800', color: '#b45309', textTransform: 'uppercase', backgroundColor: '#fffbeb', padding: '2px 8px', borderRadius: '4px', width: 'fit-content' }}>
                {tokoh.kategori}
              </span>

              <h3 style={{ fontSize: '17px', fontWeight: '800', color: '#0f172a', margin: 0 }}>
                {tokoh.nama}
              </h3>

              <div style={{ fontSize: '12px', fontWeight: '700', color: '#1d4ed8' }}>
                {tokoh.gelar}
              </div>

              <div style={{ fontSize: '11.5px', color: '#64748b' }}>
                🗓️ Periode: {tokoh.tahun} &bull; 📍 Asal: {tokoh.asal}
              </div>

              <p style={{ fontSize: '12.5px', color: '#475569', lineHeight: 1.5, margin: 0, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {tokoh.biografi}
              </p>

              <button
                onClick={() => setSelectedTokoh(tokoh)}
                style={{
                  marginTop: 'auto',
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: '1px solid #d97706',
                  backgroundColor: '#fffbeb',
                  color: '#92400e',
                  fontSize: '12px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  textAlign: 'center'
                }}
              >
                Lihat Biografi Lengkap ➔
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal for Selected Figure */}
      {selectedTokoh && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.7)',
          backdropFilter: 'blur(4px)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            maxWidth: '650px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto',
            padding: '24px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '11px', fontWeight: '800', color: '#b45309', textTransform: 'uppercase', backgroundColor: '#fffbeb', padding: '3px 10px', borderRadius: '4px' }}>
                {selectedTokoh.kategori}
              </span>
              <button
                onClick={() => setSelectedTokoh(null)}
                style={{ border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer', color: '#64748b' }}
              >
                ✖
              </button>
            </div>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <img
                src={selectedTokoh.gambar}
                alt={selectedTokoh.nama}
                style={{ width: '120px', height: '140px', objectFit: 'cover', borderRadius: '12px' }}
              />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#0f172a', margin: 0 }}>
                  {selectedTokoh.nama}
                </h3>
                <div style={{ fontSize: '13px', fontWeight: '700', color: '#d97706' }}>
                  {selectedTokoh.gelar}
                </div>
                <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>
                  🗓️ Masa Hidup: <strong>{selectedTokoh.tahun}</strong>
                </div>
                <div style={{ fontSize: '12px', color: '#64748b' }}>
                  📍 Daerah Asal: <strong>{selectedTokoh.asal}</strong>
                </div>
              </div>
            </div>

            <div>
              <h4 style={{ fontSize: '14px', fontWeight: '800', color: '#0f172a', margin: '0 0 6px 0' }}>Biografi Singkat:</h4>
              <p style={{ fontSize: '13px', color: '#334155', lineHeight: 1.6, margin: 0 }}>{selectedTokoh.biografi}</p>
            </div>

            <div style={{ backgroundColor: '#fffbeb', border: '1px solid #fde68a', padding: '14px', borderRadius: '10px' }}>
              <h4 style={{ fontSize: '13px', fontWeight: '800', color: '#b45309', margin: '0 0 4px 0' }}>🏆 Jasa & Kontribusi Utama:</h4>
              <p style={{ fontSize: '13px', color: '#78350f', margin: 0 }}>{selectedTokoh.kontribusi}</p>
            </div>

            <button
              onClick={() => setSelectedTokoh(null)}
              style={{
                alignSelf: 'flex-end',
                padding: '10px 20px',
                borderRadius: '8px',
                backgroundColor: '#0f172a',
                color: '#ffffff',
                border: 'none',
                fontWeight: '700',
                cursor: 'pointer',
                fontSize: '13px'
              }}
            >
              Tutup Profil
            </button>
          </div>
        </div>
      )}

      {/* Managed Articles per Category (CRUD & Upload Foto) */}
      <ArticleCategoryWidget categoryName="Tokoh" title="👤 Artikel & Biografi Tokoh Lampung" />

      {/* PDF Reference Books for Tokoh */}
      <PdfCategoryWidget categoryName="Tokoh" title="📚 Buku Referensi & Biografi Tokoh Lampung PDF" />
    </div>
  );
};

export default TokohView;

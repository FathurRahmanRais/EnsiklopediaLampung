import React, { useState } from 'react';
import { WISATA_DATA } from '@/data/ensiklopediaData';
import PdfCategoryWidget from '@/components/common/PdfCategoryWidget';
import ArticleCategoryWidget from '@/components/common/ArticleCategoryWidget';
import tapisCategoryBg from '@/assets/image/tapis_category_bg.png';
import SigerIcon from '@/components/common/SigerIcon';
import { MapPin, X, ArrowRight, Compass, Clock, Check } from 'lucide-react';

const WisataView = () => {
  const [filterCategory, setFilterCategory] = useState('Semua');
  const [selectedWisata, setSelectedWisata] = useState(null);

  const categories = ['Semua', 'Wisata Bahari & Snorkeling', 'Wisata Alam & Geowisata', 'Ekowisata & Eko-Edukasi', 'Wisata Perkotaan & Rekreasi'];

  const filteredWisata = WISATA_DATA.filter(item => {
    if (filterCategory === 'Semua') return true;
    return item.kategori.includes(filterCategory.split(' & ')[0]);
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', width: '100%' }}>
      {/* Editorial Header Banner */}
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
            Ensiklopedia Wisata & Geowisata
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
            Panduan Destinasi Bahari, Geowisata & Ekowisata Lampung
          </h2>
        </div>

        <div style={{
          width: '100%',
          height: '2px',
          background: 'linear-gradient(90deg, rgba(254, 240, 138, 0.8) 0%, rgba(217, 119, 6, 0.6) 50%, rgba(254, 240, 138, 0.1) 100%)',
          borderRadius: '2px',
          margin: '2px 0 6px 0'
        }} />

        <p style={{
          fontSize: '13.5px',
          color: '#f1f5f9',
          margin: 0,
          maxWidth: '900px',
          lineHeight: 1.6,
          textShadow: '0 1px 2px rgba(0,0,0,0.3)'
        }}>
          Eksplorasi keindahan alam pesisir pantai pulau Pahawang, surfing ombak Tanjung Setia, formasi tebing Gigi Hiu,
          suaka lumba-lumba Teluk Kiluan, hingga suaka gajah Taman Nasional Way Kambas.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px', scrollbarWidth: 'none' }}>
        {categories.map((cat) => {
          const isActive = filterCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              style={{
                padding: '8px 16px',
                borderRadius: '6px',
                fontSize: '12.5px',
                fontWeight: isActive ? '700' : '500',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                border: isActive ? '1px solid #181512' : '1px solid #e8e2d5',
                backgroundColor: isActive ? '#181512' : '#ffffff',
                color: isActive ? '#fdf6e7' : '#57534e',
                transition: 'all 0.15s ease'
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Tourism Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '24px'
      }}>
        {filteredWisata.map(item => (
          <div
            key={item.id}
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '12px',
              border: '1px solid #e8e2d5',
              overflow: 'hidden',
              boxShadow: '0 2px 8px rgba(24, 21, 18, 0.04)',
              display: 'flex',
              flexDirection: 'column',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(24, 21, 18, 0.08)';
              e.currentTarget.style.borderColor = '#c88d27';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 2px 8px rgba(24, 21, 18, 0.04)';
              e.currentTarget.style.borderColor = '#e8e2d5';
            }}
          >
            <div style={{ position: 'relative', height: '190px', overflow: 'hidden' }}>
              <img
                src={item.gambar}
                alt={item.nama}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div style={{
                position: 'absolute',
                top: '10px',
                left: '10px',
                backgroundColor: '#181512',
                color: '#fdf6e7',
                fontSize: '10.5px',
                fontWeight: '700',
                padding: '3px 8px',
                borderRadius: '4px',
                letterSpacing: '0.04em'
              }}>
                {item.kategori}
              </div>
            </div>

            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
              <h3 style={{
                fontSize: '18px',
                fontWeight: '700',
                color: '#181512',
                margin: 0,
                fontFamily: "'Playfair Display', Georgia, serif"
              }}>
                {item.nama}
              </h3>

              <div style={{ fontSize: '12px', color: '#686257', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={13} style={{ color: '#9a6712' }} /> {item.lokasi}
              </div>

              <div style={{ fontSize: '11.5px', color: '#842029', fontWeight: '700' }}>
                Tiket Masuk: {item.hargaTiket}
              </div>

              <p style={{
                fontSize: '12.5px',
                color: '#57534e',
                lineHeight: 1.6,
                margin: '4px 0 0 0',
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                flex: 1
              }}>
                {item.deskripsi}
              </p>

              <button
                onClick={() => setSelectedWisata(item)}
                style={{
                  marginTop: '12px',
                  padding: '8px 14px',
                  borderRadius: '6px',
                  border: '1px solid #ebd9b5',
                  backgroundColor: '#fdf6e7',
                  color: '#8f5c09',
                  fontSize: '12px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  textAlign: 'center',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  transition: 'all 0.15s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#9a6712';
                  e.currentTarget.style.color = '#ffffff';
                  e.currentTarget.style.borderColor = '#9a6712';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#fdf6e7';
                  e.currentTarget.style.color = '#8f5c09';
                  e.currentTarget.style.borderColor = '#ebd9b5';
                }}
              >
                <span>Lihat Panduan Destinasi</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal for Selected Destination */}
      {selectedWisata && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(24, 21, 18, 0.75)',
          backdropFilter: 'blur(4px)',
          zIndex: 1000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '14px',
            maxWidth: '680px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto',
            padding: '28px',
            boxShadow: '0 20px 48px rgba(0, 0, 0, 0.25)',
            border: '1px solid #e8e2d5',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{
                fontSize: '11px',
                fontWeight: '700',
                color: '#8f5c09',
                backgroundColor: '#fdf6e7',
                padding: '4px 10px',
                borderRadius: '4px',
                border: '1px solid #ebd9b5'
              }}>
                {selectedWisata.kategori}
              </span>
              <button
                onClick={() => setSelectedWisata(null)}
                style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#686257' }}
              >
                <X size={18} />
              </button>
            </div>

            <img
              src={selectedWisata.gambar}
              alt={selectedWisata.nama}
              style={{ width: '100%', height: '240px', objectFit: 'cover', borderRadius: '8px' }}
            />

            <div>
              <h3 style={{
                fontSize: '22px',
                fontWeight: '800',
                color: '#181512',
                margin: 0,
                fontFamily: "'Playfair Display', Georgia, serif"
              }}>
                {selectedWisata.nama}
              </h3>
              <div style={{ fontSize: '12.5px', color: '#686257', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={13} style={{ color: '#9a6712' }} /> Lokasi: <strong>{selectedWisata.lokasi}</strong>
              </div>
              <div style={{ fontSize: '12px', color: '#842029', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Clock size={13} /> Jam Operasional: <strong>{selectedWisata.jamOperasional}</strong>
              </div>
            </div>

            <div>
              <h4 style={{ fontSize: '13.5px', fontWeight: '700', color: '#181512', margin: '0 0 4px 0' }}>
                Deskripsi & Karakteristik Geografis:
              </h4>
              <p style={{ fontSize: '13px', color: '#443f38', lineHeight: 1.65, margin: 0 }}>
                {selectedWisata.deskripsi}
              </p>
            </div>

            <div style={{
              backgroundColor: '#faf8f5',
              border: '1px solid #e8e2d5',
              padding: '12px 16px',
              borderRadius: '8px'
            }}>
              <h4 style={{ fontSize: '13px', fontWeight: '700', color: '#181512', margin: '0 0 4px 0' }}>
                Fasilitas & Aksesibilitas:
              </h4>
              <p style={{ fontSize: '12.5px', color: '#57534e', margin: 0, lineHeight: 1.5 }}>
                {selectedWisata.fasilitas}
              </p>
            </div>

            {selectedWisata.poinPenting && (
              <div style={{
                backgroundColor: '#fdf6e7',
                border: '1px solid #ebd9b5',
                padding: '14px 18px',
                borderRadius: '8px'
              }}>
                <h4 style={{ fontSize: '13px', fontWeight: '700', color: '#8f5c09', margin: '0 0 6px 0' }}>
                  Daya Tarik Utama:
                </h4>
                <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '12.5px', color: '#684507', lineHeight: 1.6 }}>
                  {selectedWisata.poinPenting.map((pt, idx) => (
                    <li key={idx}>{pt}</li>
                  ))}
                </ul>
              </div>
            )}

            <button
              onClick={() => setSelectedWisata(null)}
              style={{
                alignSelf: 'flex-end',
                padding: '9px 20px',
                borderRadius: '6px',
                backgroundColor: '#181512',
                color: '#fdf6e7',
                border: 'none',
                fontWeight: '700',
                cursor: 'pointer',
                fontSize: '13px'
              }}
            >
              Tutup Panduan
            </button>
          </div>
        </div>
      )}

      {/* Managed Articles per Category */}
      <ArticleCategoryWidget
        categoryName="Wisata & Geowisata"
        title="Artikel Destinasi & Geowisata Lampung"
      />

      {/* PDF Reference Books for Wisata & Geowisata */}
      <PdfCategoryWidget
        categoryName="Wisata & Geowisata"
        title="Panduan & Buku Referensi Wisata Lampung PDF"
      />
    </div>
  );
};

export default WisataView;

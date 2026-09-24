import React, { useState } from 'react';
import { WILAYAH_DATA } from '@/data/ensiklopediaData';
import PdfCategoryWidget from '@/components/common/PdfCategoryWidget';
import ArticleCategoryWidget from '@/components/common/ArticleCategoryWidget';
import { MapPin, X, ArrowRight, Layers, Users, Building, Home } from 'lucide-react';

import SigerIcon from '@/components/common/SigerIcon';
import tapisCategoryBg from '@/assets/image/tapis_category_bg.png';

const WilayahView = () => {
  const [filterJenis, setFilterJenis] = useState('Semua');
  const [selectedWilayah, setSelectedWilayah] = useState(null);

  const filteredWilayah = WILAYAH_DATA.filter(w => {
    if (filterJenis === 'Semua') return true;
    return w.jenis === filterJenis;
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
          <span style={{
            fontSize: '11px',
            fontWeight: '800',
            color: '#fef08a',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            padding: '4px 12px',
            borderRadius: '4px',
            border: '1px solid rgba(254, 240, 138, 0.4)',
            backdropFilter: 'blur(4px)'
          }}>
            Direktori Wilayah Administratif
          </span>
          <span style={{ fontSize: '12px', color: '#f1f5f9' }}>
            13 Kabupaten & 2 Kota Otonom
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
          <h2 style={{
            fontSize: '24px',
            fontWeight: '900',
            color: '#ffffff',
            margin: 0,
            fontFamily: "'Playfair Display', Georgia, serif",
            textShadow: '0 2px 4px rgba(0,0,0,0.5)'
          }}>
            Profil 15 Kabupaten & Kota Provinsi Lampung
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
          maxWidth: '880px',
          lineHeight: 1.6,
          textShadow: '0 1px 2px rgba(0,0,0,0.3)'
        }}>
          Dokumentasi data otonomi daerah, ibu kota kabupaten, demografi penduduk, luas wilayah,
          sejarah pembentukan daerah otonom, komoditas ekonomi utama, hingga statistik kecamatan di Sang Bumi Ruwa Jurai.
        </p>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {['Semua', 'Kabupaten', 'Kota Otonom'].map((cat, idx) => {
          const isActive = filterJenis === cat;
          const count = cat === 'Semua'
            ? WILAYAH_DATA.length
            : cat === 'Kabupaten'
              ? WILAYAH_DATA.filter(w => w.jenis === 'Kabupaten').length
              : WILAYAH_DATA.filter(w => w.jenis === 'Kota Otonom').length;

          return (
            <button
              key={idx}
              onClick={() => setFilterJenis(cat)}
              style={{
                padding: '8px 16px',
                borderRadius: '6px',
                fontSize: '13px',
                fontWeight: isActive ? '700' : '500',
                cursor: 'pointer',
                border: isActive ? '1px solid #181512' : '1px solid #e8e2d5',
                backgroundColor: isActive ? '#181512' : '#ffffff',
                color: isActive ? '#fdf6e7' : '#57534e',
                transition: 'all 0.15s ease'
              }}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Region Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '24px'
      }}>
        {filteredWilayah.map(w => (
          <div
            key={w.id}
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
            <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
              <img
                src={w.gambar}
                alt={w.nama}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div style={{
                position: 'absolute',
                top: '10px',
                left: '10px',
                backgroundColor: '#181512',
                color: '#fdf6e7',
                fontSize: '11px',
                fontWeight: '700',
                padding: '3px 8px',
                borderRadius: '4px',
                letterSpacing: '0.04em'
              }}>
                {w.jenis}
              </div>
            </div>

            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', color: '#686257', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={13} style={{ color: '#9a6712' }} /> Ibu Kota: {w.ibuKota}
                </span>
              </div>

              <h3 style={{
                fontSize: '18px',
                fontWeight: '700',
                color: '#181512',
                margin: 0,
                fontFamily: "'Playfair Display', Georgia, serif"
              }}>
                {w.nama}
              </h3>

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '8px',
                fontSize: '11.5px',
                color: '#57534e',
                backgroundColor: '#faf8f5',
                border: '1px solid #f0ebe1',
                padding: '10px 12px',
                borderRadius: '6px'
              }}>
                <div>Luas: <strong>{w.luas}</strong></div>
                <div>Penduduk: <strong>{w.penduduk}</strong></div>
                <div>Kecamatan: <strong>{w.kecamatan}</strong></div>
                <div>Desa/Pekon: <strong>{w.kelurahan}</strong></div>
              </div>

              <p style={{
                fontSize: '12.5px',
                color: '#57534e',
                lineHeight: 1.6,
                margin: 0,
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                flex: 1
              }}>
                {w.sejarah}
              </p>

              <button
                onClick={() => setSelectedWilayah(w)}
                style={{
                  marginTop: '12px',
                  padding: '9px 14px',
                  borderRadius: '6px',
                  border: '1px solid #ebd9b5',
                  backgroundColor: '#fdf6e7',
                  color: '#8f5c09',
                  fontSize: '12.5px',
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
                <span>Lihat Profil Wilayah Lengkap</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Managed Articles per Category */}
      <ArticleCategoryWidget
        categoryName="Wilayah Administratif"
        title="Artikel & Monografi Wilayah Lampung"
      />

      {/* PDF Reference Books per Category */}
      <PdfCategoryWidget
        categoryName="Wilayah Administratif"
        title="Buku Referensi & Dokumen Otonomi Daerah PDF"
      />

      {/* Detail Modal */}
      {selectedWilayah && (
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
                {selectedWilayah.jenis} &bull; Ibu Kota: {selectedWilayah.ibuKota}
              </span>
              <button
                onClick={() => setSelectedWilayah(null)}
                style={{
                  border: 'none',
                  background: 'none',
                  cursor: 'pointer',
                  color: '#686257',
                  padding: '4px'
                }}
              >
                <X size={18} />
              </button>
            </div>

            <img
              src={selectedWilayah.gambar}
              alt={selectedWilayah.nama}
              style={{
                width: '100%',
                maxHeight: '300px',
                objectFit: 'cover',
                borderRadius: '8px'
              }}
            />

            <div>
              <h2 style={{
                fontSize: '24px',
                fontWeight: '800',
                color: '#181512',
                margin: 0,
                fontFamily: "'Playfair Display', Georgia, serif"
              }}>
                {selectedWilayah.nama}
              </h2>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '10px',
              fontSize: '12.5px',
              backgroundColor: '#faf8f5',
              padding: '14px',
              borderRadius: '8px',
              border: '1px solid #e8e2d5'
            }}>
              <div>Luas Wilayah: <strong>{selectedWilayah.luas}</strong></div>
              <div>Jumlah Penduduk: <strong>{selectedWilayah.penduduk}</strong></div>
              <div>Jumlah Kecamatan: <strong>{selectedWilayah.kecamatan} Kecamatan</strong></div>
              <div>Desa / Kelurahan: <strong>{selectedWilayah.kelurahan} Desa/Pekon</strong></div>
            </div>

            <div>
              <h4 style={{ fontSize: '13.5px', fontWeight: '700', color: '#181512', marginBottom: '4px' }}>
                Latar Belakang & Sejarah Pembentukan:
              </h4>
              <p style={{ fontSize: '13px', color: '#443f38', lineHeight: 1.65, margin: 0 }}>
                {selectedWilayah.sejarah}
              </p>
            </div>

            <div style={{
              backgroundColor: '#fdf6e7',
              padding: '14px 16px',
              borderRadius: '8px',
              border: '1px solid #ebd9b5'
            }}>
              <h4 style={{ fontSize: '13px', fontWeight: '700', color: '#8f5c09', margin: '0 0 4px 0' }}>
                Potensi Ekonomi & Komoditas Unggulan:
              </h4>
              <p style={{ fontSize: '12.5px', color: '#684507', margin: 0, lineHeight: 1.55 }}>
                {selectedWilayah.potensi}
              </p>
            </div>

            <button
              onClick={() => setSelectedWilayah(null)}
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
              Tutup Rincian
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default WilayahView;

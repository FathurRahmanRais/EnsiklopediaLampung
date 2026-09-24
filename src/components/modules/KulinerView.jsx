import React, { useState } from 'react';
import { KULINER_DATA } from '@/data/ensiklopediaData';
import PdfCategoryWidget from '@/components/common/PdfCategoryWidget';
import ArticleCategoryWidget from '@/components/common/ArticleCategoryWidget';
import tapisCategoryBg from '@/assets/image/tapis_category_bg.png';
import SigerIcon from '@/components/common/SigerIcon';
import { MapPin, Utensils, Sparkles, Check } from 'lucide-react';

const KulinerView = () => {
  const [selectedKuliner, setSelectedKuliner] = useState(KULINER_DATA[0]);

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
            Ensiklopedia Kuliner Tradisional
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
            Katalog Warisan Gastronomi Sang Bumi Ruwa Jurai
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
          Menghimpun keanekaragaman hidangan adat, ikan bakar sungai, sambal tempoyak durian fermentasi,
          gulai taboh santan, hingga nilai luhur kebersamaan dan kekeluargaan dalam tradisi Nyeruit.
        </p>
      </div>

      {/* Grid: Food Cards list + Detailed Card */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(280px, 340px) 1fr',
        gap: '24px',
        alignItems: 'start'
      }}>

        {/* Left List of Food Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h3 style={{
            fontSize: '16px',
            fontWeight: '700',
            color: '#181512',
            margin: 0,
            fontFamily: "'Playfair Display', Georgia, serif"
          }}>
            Daftar Hidangan Tradisional ({KULINER_DATA.length})
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {KULINER_DATA.map(item => {
              const isSelected = selectedKuliner.id === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedKuliner(item)}
                  style={{
                    padding: '14px',
                    borderRadius: '10px',
                    border: isSelected ? '1.5px solid #c88d27' : '1px solid #e8e2d5',
                    backgroundColor: isSelected ? '#fdf6e7' : '#ffffff',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    boxShadow: isSelected ? '0 4px 14px rgba(200, 141, 39, 0.12)' : '0 2px 6px rgba(24, 21, 18, 0.02)',
                    transition: 'all 0.15s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = '#c88d27';
                      e.currentTarget.style.backgroundColor = '#faf8f5';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = '#e8e2d5';
                      e.currentTarget.style.backgroundColor = '#ffffff';
                    }
                  }}
                >
                  <img
                    src={item.gambar}
                    alt={item.nama}
                    style={{
                      width: '68px',
                      height: '68px',
                      objectFit: 'cover',
                      borderRadius: '8px',
                      flexShrink: 0
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <span style={{
                      fontSize: '10px',
                      fontWeight: '700',
                      color: '#9a6712',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em'
                    }}>
                      {item.kategori}
                    </span>
                    <h4 style={{
                      fontSize: '15px',
                      fontWeight: '700',
                      color: '#181512',
                      margin: '2px 0',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}>
                      {item.nama}
                    </h4>
                    <span style={{
                      fontSize: '11.5px',
                      color: '#686257',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}>
                      <MapPin size={11} style={{ color: '#9a6712' }} /> {item.asal}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Detail Pane */}
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '14px',
          padding: '28px',
          border: '1px solid #e8e2d5',
          boxShadow: '0 4px 16px rgba(24, 21, 18, 0.04)',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px'
        }}>
          <div style={{ position: 'relative', height: '260px', overflow: 'hidden', borderRadius: '10px' }}>
            <img
              src={selectedKuliner.gambar}
              alt={selectedKuliner.nama}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{
                fontSize: '11px',
                fontWeight: '700',
                color: '#8f5c09',
                backgroundColor: '#fdf6e7',
                padding: '4px 10px',
                borderRadius: '4px',
                border: '1px solid #ebd9b5'
              }}>
                {selectedKuliner.kategori}
              </span>
              <span style={{ fontSize: '12px', color: '#686257' }}>
                Asal Daerah: {selectedKuliner.asal}
              </span>
            </div>

            <h3 style={{
              fontSize: '24px',
              fontWeight: '800',
              color: '#181512',
              margin: '4px 0 0 0',
              fontFamily: "'Playfair Display', Georgia, serif"
            }}>
              {selectedKuliner.nama}
            </h3>
          </div>

          <p style={{
            fontSize: '14px',
            color: '#443f38',
            lineHeight: 1.7,
            margin: 0
          }}>
            {selectedKuliner.deskripsi}
          </p>

          {/* Bahan & Bumbu */}
          <div style={{
            backgroundColor: '#faf8f5',
            borderRadius: '8px',
            padding: '14px 16px',
            border: '1px solid #e8e2d5'
          }}>
            <h4 style={{
              fontSize: '12px',
              fontWeight: '700',
              color: '#842029',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              margin: '0 0 6px 0'
            }}>
              Bahan Utama & Bumbu Tradisional:
            </h4>
            <p style={{ fontSize: '13px', color: '#26221d', margin: 0, lineHeight: 1.55 }}>
              {selectedKuliner.bahan}
            </p>
          </div>

          {/* Nilai Budaya Nyeruit / Tradisi */}
          {selectedKuliner.nilaiBudaya && (
            <div style={{
              backgroundColor: '#fdf6e7',
              borderRadius: '8px',
              padding: '14px 16px',
              border: '1px solid #ebd9b5'
            }}>
              <h4 style={{
                fontSize: '12px',
                fontWeight: '700',
                color: '#8f5c09',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                margin: '0 0 6px 0'
              }}>
                Nilai & Makna Kultural:
              </h4>
              <p style={{ fontSize: '13px', color: '#5c3e09', margin: 0, lineHeight: 1.6 }}>
                {selectedKuliner.nilaiBudaya}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Managed Articles per Category */}
      <ArticleCategoryWidget
        categoryName="Kuliner Tradisional"
        title="Artikel & Ulasan Kuliner Tradisional Lampung"
      />

      {/* PDF Reference Books for Kuliner */}
      <PdfCategoryWidget
        categoryName="Kuliner Tradisional"
        title="Buku Resep & Dokumentasi Gastronomi Lampung PDF"
      />
    </div>
  );
};

export default KulinerView;

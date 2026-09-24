import React, { useState } from 'react';
import { KUDAPAN_MINUMAN_DATA } from '@/data/ensiklopediaData';
import ArticleCategoryWidget from '@/components/common/ArticleCategoryWidget';
import PdfCategoryWidget from '@/components/common/PdfCategoryWidget';
import tapisCategoryBg from '@/assets/image/tapis_category_bg.png';
import SigerIcon from '@/components/common/SigerIcon';
import { MapPin, Coffee, Utensils, Sparkles, Check } from 'lucide-react';

const KudapanMinumanView = () => {
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [selectedItem, setSelectedItem] = useState(KUDAPAN_MINUMAN_DATA[0]);

  // Filter items based on active tab
  const filteredData = KUDAPAN_MINUMAN_DATA.filter(item => {
    if (activeFilter === 'Semua') return true;
    if (activeFilter === 'Kudapan') {
      return !item.kategori.toLowerCase().includes('minuman');
    }
    if (activeFilter === 'Minuman') {
      return item.kategori.toLowerCase().includes('minuman');
    }
    return true;
  });

  const kudapanCount = KUDAPAN_MINUMAN_DATA.filter(item => !item.kategori.toLowerCase().includes('minuman')).length;
  const minumanCount = KUDAPAN_MINUMAN_DATA.filter(item => item.kategori.toLowerCase().includes('minuman')).length;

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
            backgroundColor: 'rgba(255,255,255,0.15)',
            padding: '4px 12px',
            borderRadius: '4px',
            border: '1px solid rgba(254,240,138,0.4)',
            backdropFilter: 'blur(4px)'
          }}>
            Ensiklopedia Kudapan & Minuman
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
            Kudapan Tradisional & Minuman Khas Sang Bumi Ruwa Jurai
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
          Dokumentasi pustaka, literatur ilmiah, serta inventarisasi kudapan kue adat dan minuman khas Lampung lengkap dengan resep autentik, bahan ramuan alami, dan nilai sejarah tradisi.
        </p>
      </div>

      {/* Filter Tabs */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        borderBottom: '1px solid #e8e2d5',
        paddingBottom: '12px'
      }}>
        <button
          type="button"
          onClick={() => setActiveFilter('Semua')}
          style={{
            padding: '8px 16px',
            borderRadius: '8px',
            border: activeFilter === 'Semua' ? '1.5px solid #c88d27' : '1px solid #e2e8f0',
            backgroundColor: activeFilter === 'Semua' ? '#fdf6e7' : '#ffffff',
            color: activeFilter === 'Semua' ? '#9a6712' : '#64748b',
            fontSize: '13px',
            fontWeight: activeFilter === 'Semua' ? '800' : '600',
            cursor: 'pointer',
            transition: 'all 0.15s ease'
          }}
        >
          Semua Katalog ({KUDAPAN_MINUMAN_DATA.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveFilter('Kudapan')}
          style={{
            padding: '8px 16px',
            borderRadius: '8px',
            border: activeFilter === 'Kudapan' ? '1.5px solid #c88d27' : '1px solid #e2e8f0',
            backgroundColor: activeFilter === 'Kudapan' ? '#fdf6e7' : '#ffffff',
            color: activeFilter === 'Kudapan' ? '#9a6712' : '#64748b',
            fontSize: '13px',
            fontWeight: activeFilter === 'Kudapan' ? '800' : '600',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'all 0.15s ease'
          }}
        >
          <Utensils size={14} /> Kudapan & Kue Adat ({kudapanCount})
        </button>
        <button
          type="button"
          onClick={() => setActiveFilter('Minuman')}
          style={{
            padding: '8px 16px',
            borderRadius: '8px',
            border: activeFilter === 'Minuman' ? '1.5px solid #c88d27' : '1px solid #e2e8f0',
            backgroundColor: activeFilter === 'Minuman' ? '#fdf6e7' : '#ffffff',
            color: activeFilter === 'Minuman' ? '#9a6712' : '#64748b',
            fontSize: '13px',
            fontWeight: activeFilter === 'Minuman' ? '800' : '600',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            transition: 'all 0.15s ease'
          }}
        >
          <Coffee size={14} /> Minuman Khas & Kopi ({minumanCount})
        </button>
      </div>

      {/* Master-Detail Catalog Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(280px, 350px) 1fr',
        gap: '24px',
        alignItems: 'start'
      }}>
        {/* Left Side: Cards List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h3 style={{
            fontSize: '16px',
            fontWeight: '700',
            color: '#181512',
            margin: 0,
            fontFamily: "'Playfair Display', Georgia, serif"
          }}>
            Daftar Katalog ({filteredData.length})
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '680px', overflowY: 'auto', paddingRight: '4px' }}>
            {filteredData.map(item => {
              const isSelected = selectedItem.id === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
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
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/images/siger_lampung.png';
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

        {/* Right Side: Detailed Card */}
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
              src={selectedItem.gambar}
              alt={selectedItem.nama}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = '/images/siger_lampung.png';
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span style={{
                fontSize: '11px',
                fontWeight: '700',
                color: '#8f5c09',
                backgroundColor: '#fdf6e7',
                padding: '4px 10px',
                borderRadius: '4px',
                border: '1px solid #ebd9b5'
              }}>
                {selectedItem.kategori}
              </span>
              <span style={{
                fontSize: '12px',
                color: '#686257',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px'
              }}>
                <MapPin size={12} style={{ color: '#9a6712' }} /> Asal Wilayah: {selectedItem.asal}
              </span>
            </div>

            <h3 style={{
              fontSize: '24px',
              fontWeight: '800',
              color: '#181512',
              margin: '4px 0 0 0',
              fontFamily: "'Playfair Display', Georgia, serif"
            }}>
              {selectedItem.nama}
            </h3>
          </div>

          <div>
            <h4 style={{
              fontSize: '12px',
              fontWeight: '700',
              color: '#9a6712',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              margin: '0 0 6px 0'
            }}>
              Deskripsi & Karakteristik:
            </h4>
            <p style={{ fontSize: '13.5px', color: '#443f38', lineHeight: 1.7, margin: 0 }}>
              {selectedItem.deskripsi}
            </p>
          </div>

          {selectedItem.bahan && (
            <div>
              <h4 style={{
                fontSize: '12px',
                fontWeight: '700',
                color: '#9a6712',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                margin: '0 0 8px 0'
              }}>
                Bahan & Komposisi Autentik:
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {selectedItem.bahan.split(',').map((b, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontSize: '12px',
                      color: '#443f38',
                      backgroundColor: '#f4efe6',
                      padding: '4px 10px',
                      borderRadius: '6px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <Check size={11} style={{ color: '#9a6712' }} /> {b.trim()}
                  </span>
                ))}
              </div>
            </div>
          )}

          {selectedItem.sejarahTradisi && (
            <div style={{
              backgroundColor: '#fdf6e7',
              border: '1px solid #ebd9b5',
              borderRadius: '8px',
              padding: '14px 16px'
            }}>
              <h4 style={{
                fontSize: '12px',
                fontWeight: '700',
                color: '#9a6712',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                margin: '0 0 6px 0'
              }}>
                Nilai Budaya & Tradisi Adat:
              </h4>
              <p style={{ fontSize: '13px', color: '#5c3e09', margin: 0, lineHeight: 1.6 }}>
                {selectedItem.sejarahTradisi}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Managed Reference Articles per Category */}
      <ArticleCategoryWidget
        categoryName="Kudapan & Minuman"
        title="Artikel & Referensi Kudapan serta Minuman Khas Lampung"
      />

      {/* PDF Reference Books per Category */}
      <PdfCategoryWidget
        categoryName="Kudapan Kue dan Minuman Khas Lampung"
        title="Buku Referensi Kudapan Kue & Minuman Lampung PDF"
      />
    </div>
  );
};

export default KudapanMinumanView;

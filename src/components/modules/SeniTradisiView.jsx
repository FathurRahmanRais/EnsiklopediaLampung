import React, { useState } from 'react';
import { SENI_TRADISI_DATA } from '@/data/ensiklopediaData';
import PdfCategoryWidget from '@/components/common/PdfCategoryWidget';
import ArticleCategoryWidget from '@/components/common/ArticleCategoryWidget';
import tapisCategoryBg from '@/assets/image/tapis_category_bg.png';
import SigerIcon from '@/components/common/SigerIcon';
import { Award, MapPin, ChevronRight, Check, Sparkles } from 'lucide-react';

const SeniTradisiView = () => {
  const [selectedItem, setSelectedItem] = useState(SENI_TRADISI_DATA[0]);
  const [activeCategory, setActiveCategory] = useState('Semua');

  const categories = [
    'Semua',
    'Tari Tradisional',
    'Musik Tradisional',
    'Musik & Sastra Lisan',
    'Seni Topeng & Pesta Rakyat',
    'Kerajinan & Kriya'
  ];

  const filteredItems = activeCategory === 'Semua'
    ? SENI_TRADISI_DATA
    : SENI_TRADISI_DATA.filter(item => item.kategori === activeCategory || (activeCategory === 'Kerajinan & Kriya' && item.kategori.includes('Kerajinan')));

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
            Ensiklopedia Seni & Tradisi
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
            Kriya, Tari Tradisional, Musik Purba & Seni Pertunjukan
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
          Dokumentasi komprehensif seni budaya Sang Bumi Ruwa Jurai: keanggunan Tari Sigeh Penguten,
          tata gerak Tari Melinting, resonansi purba Gamolan Pekhing, pesta topeng Sekura, petikan Gitar Tunggal,
          hingga seni sulam benang emas Kain Tapis.
        </p>
      </div>

      {/* Featured Highlight Bar for WBTb (Warisan Budaya Takbenda) */}
      <div style={{
        backgroundColor: '#ffffff',
        border: '1px solid #e8e2d5',
        borderRadius: '12px',
        padding: '20px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px',
        boxShadow: '0 2px 8px rgba(24, 21, 18, 0.04)'
      }}>
        <div>
          <span style={{
            fontSize: '11px',
            fontWeight: '700',
            color: '#9a6712',
            textTransform: 'uppercase',
            letterSpacing: '0.1em'
          }}>
            Warisan Budaya Takbenda (WBTb) Indonesia
          </span>
          <h3 style={{
            fontSize: '17px',
            fontWeight: '700',
            color: '#181512',
            margin: '3px 0 0 0',
            fontFamily: "'Playfair Display', Georgia, serif"
          }}>
            Mahakarya Kebudayaan Lampung yang Diakui Secara Nasional
          </h3>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <div style={{
            backgroundColor: '#faf8f5',
            border: '1px solid #e8e2d5',
            padding: '8px 14px',
            borderRadius: '8px',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <span style={{ fontSize: '12px', fontWeight: '700', color: '#181512' }}>Gamolan Pekhing</span>
            <span style={{ fontSize: '11px', color: '#686257' }}>WBTb Indonesia (2014)</span>
          </div>

          <div style={{
            backgroundColor: '#faf8f5',
            border: '1px solid #e8e2d5',
            padding: '8px 14px',
            borderRadius: '8px',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <span style={{ fontSize: '12px', fontWeight: '700', color: '#181512' }}>Kain Tapis Lampung</span>
            <span style={{ fontSize: '11px', color: '#686257' }}>WBTb Indonesia (2013)</span>
          </div>

          <div style={{
            backgroundColor: '#faf8f5',
            border: '1px solid #e8e2d5',
            padding: '8px 14px',
            borderRadius: '8px',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <span style={{ fontSize: '12px', fontWeight: '700', color: '#181512' }}>Tari Melinting</span>
            <span style={{ fontSize: '11px', color: '#686257' }}>WBTb Indonesia (2015)</span>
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
                borderRadius: '6px',
                fontSize: '12.5px',
                fontWeight: isActive ? '700' : '500',
                border: isActive ? '1px solid #181512' : '1px solid #e8e2d5',
                backgroundColor: isActive ? '#181512' : '#ffffff',
                color: isActive ? '#fdf6e7' : '#57534e',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s ease'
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
          borderRadius: '14px',
          border: '1px solid #e8e2d5',
          padding: '32px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '32px',
          boxShadow: '0 4px 16px rgba(24, 21, 18, 0.04)'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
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
              <span style={{ fontSize: '12px', color: '#686257', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={13} style={{ color: '#9a6712' }} /> {selectedItem.wilayah}
              </span>
            </div>

            <h3 style={{
              fontSize: '24px',
              fontWeight: '800',
              color: '#181512',
              margin: 0,
              fontFamily: "'Playfair Display', Georgia, serif",
              lineHeight: 1.25
            }}>
              {selectedItem.nama}
            </h3>

            <p style={{
              fontSize: '14px',
              fontWeight: '600',
              color: '#443f38',
              fontStyle: 'italic',
              margin: 0,
              borderLeft: '3px solid #c88d27',
              paddingLeft: '14px'
            }}>
              "{selectedItem.ringkasan}"
            </p>

            <p style={{ fontSize: '13.5px', color: '#57534e', lineHeight: 1.7, margin: 0 }}>
              {selectedItem.deskripsi}
            </p>

            {/* Peralatan & Busana */}
            {selectedItem.peralatan && (
              <div style={{
                backgroundColor: '#faf8f5',
                borderRadius: '8px',
                padding: '12px 16px',
                border: '1px solid #e8e2d5'
              }}>
                <span style={{ fontSize: '11px', fontWeight: '700', color: '#842029', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Properti & Busana Tradisional:
                </span>
                <p style={{ fontSize: '12.5px', color: '#26221d', margin: '4px 0 0 0', lineHeight: 1.5 }}>
                  {selectedItem.peralatan}
                </p>
              </div>
            )}

            {/* Poin-poin Penting */}
            {selectedItem.poinPenting && selectedItem.poinPenting.length > 0 && (
              <div style={{
                backgroundColor: '#fdf6e7',
                borderRadius: '8px',
                padding: '14px 18px',
                border: '1px solid #ebd9b5'
              }}>
                <span style={{ fontSize: '11px', fontWeight: '700', color: '#8f5c09', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                  Keistimewaan & Nilai Historis:
                </span>
                <ul style={{ margin: '8px 0 0 0', paddingLeft: '18px', fontSize: '12.5px', color: '#5c3e09', lineHeight: 1.65 }}>
                  {selectedItem.poinPenting.map((poin, idx) => (
                    <li key={idx}>{poin}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Makna Budaya */}
            {selectedItem.maknaBudaya && (
              <div style={{
                backgroundColor: '#faf8f5',
                borderRadius: '8px',
                padding: '12px 16px',
                border: '1px solid #e8e2d5'
              }}>
                <span style={{ fontSize: '11px', fontWeight: '700', color: '#9a6712', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Nilai & Falsafah Budaya:
                </span>
                <p style={{ fontSize: '12.5px', color: '#443f38', margin: '4px 0 0 0', lineHeight: 1.55 }}>
                  {selectedItem.maknaBudaya}
                </p>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <img
              src={selectedItem.gambar}
              alt={selectedItem.nama}
              style={{
                width: '100%',
                height: '320px',
                objectFit: 'cover',
                borderRadius: '10px',
                boxShadow: '0 4px 16px rgba(24, 21, 18, 0.08)'
              }}
            />
            <div style={{ textAlign: 'center', fontSize: '11.5px', color: '#80796d', fontStyle: 'italic' }}>
              Dokumentasi Seni & Tradisi Budaya Lampung ({selectedItem.nama})
            </div>
          </div>
        </div>
      )}

      {/* Grid of Art Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h3 style={{
          fontSize: '20px',
          fontWeight: '800',
          color: '#181512',
          margin: 0,
          fontFamily: "'Playfair Display', Georgia, serif"
        }}>
          Katalog Seni & Tradisi ({filteredItems.length} Entri)
        </h3>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '20px'
        }}>
          {filteredItems.map((item) => {
            const isSelected = selectedItem?.id === item.id;
            return (
              <div
                key={item.id}
                onClick={() => {
                  setSelectedItem(item);
                  window.scrollTo({ top: 340, behavior: 'smooth' });
                }}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '10px',
                  border: isSelected ? '1.5px solid #c88d27' : '1px solid #e8e2d5',
                  padding: '16px',
                  cursor: 'pointer',
                  boxShadow: isSelected ? '0 6px 16px rgba(200, 141, 39, 0.12)' : '0 2px 6px rgba(24, 21, 18, 0.03)',
                  transition: 'all 0.15s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}
                onMouseEnter={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.borderColor = '#c88d27';
                    e.currentTarget.style.boxShadow = '0 6px 16px rgba(24, 21, 18, 0.06)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.borderColor = '#e8e2d5';
                    e.currentTarget.style.boxShadow = '0 2px 6px rgba(24, 21, 18, 0.03)';
                  }
                }}
              >
                <img
                  src={item.gambar}
                  alt={item.nama}
                  style={{
                    width: '100%',
                    height: '160px',
                    objectFit: 'cover',
                    borderRadius: '8px'
                  }}
                />

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{
                    fontSize: '10.5px',
                    fontWeight: '700',
                    color: '#8f5c09',
                    backgroundColor: '#fdf6e7',
                    padding: '2px 8px',
                    borderRadius: '4px'
                  }}>
                    {item.kategori}
                  </span>
                  <span style={{ fontSize: '11px', color: '#686257' }}>
                    {item.wilayah}
                  </span>
                </div>

                <h4 style={{
                  fontSize: '16px',
                  fontWeight: '700',
                  color: '#181512',
                  margin: 0,
                  fontFamily: "'Playfair Display', Georgia, serif"
                }}>
                  {item.nama}
                </h4>

                <p style={{
                  fontSize: '12.5px',
                  color: '#57534e',
                  margin: 0,
                  lineHeight: 1.5,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                  flex: 1
                }}>
                  {item.ringkasan}
                </p>

                <div style={{
                  marginTop: 'auto',
                  paddingTop: '8px',
                  borderTop: '1px solid #f4efe6',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '12px',
                  fontWeight: '700',
                  color: isSelected ? '#8f5c09' : '#181512'
                }}>
                  <span>{isSelected ? 'Sedang Ditampilkan' : 'Baca Ulasan Lengkap'}</span>
                  {isSelected ? <Check size={14} /> : <ChevronRight size={14} />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Managed Articles per Category */}
      <ArticleCategoryWidget
        categoryName="Seni & Tradisi"
        title="Artikel & Ulasan Seni Tradisi Lampung"
      />

      {/* PDF Reference Books for Seni & Tradisi */}
      <PdfCategoryWidget
        categoryName="Seni & Tradisi"
        title="Buku Referensi & Dokumentasi Seni Lampung PDF"
      />
    </div>
  );
};

export default SeniTradisiView;

import React, { useState, useMemo, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Search, X, BookOpen, Compass, Landmark, User, Utensils, Coffee, Map, Trees, Shield, GraduationCap, MessageSquare } from 'lucide-react';
import {
  SEJARAH_DATA,
  TENTANG_LAMPUNG_DATA,
  MASYARAKAT_ADAT_DATA,
  BAHASA_AKSARA_DICTIONARY,
  TOKOH_DATA,
  SENI_TRADISI_DATA,
  KULINER_DATA,
  KUDAPAN_MINUMAN_DATA,
  WILAYAH_DATA,
  ALAM_LINGKUNGAN_DATA,
  FLORA_FAUNA_DATA,
  WARISAN_BUDAYA_DATA,
  WISATA_DATA,
  PENDIDIKAN_SAINS_DATA
} from '@/data/ensiklopediaData';
import { useArticles } from '@/features/hooks/useArticles';
import usePdfBooks from '@/features/hooks/usePdfBooks';

// Safe string normalization helpers
const safeStr = (val) => (val !== undefined && val !== null ? String(val) : '');
const safeIncludes = (val, q) => safeStr(val).toLowerCase().includes(q);

const SearchModal = ({ isOpen, onClose, onSelectItem }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const { articles: customArticles } = useArticles();
  const { books: pdfBooks } = usePdfBooks();

  // Focus input on open & clear query on close
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }, 60);
      return () => clearTimeout(timer);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Handle ESC key to close
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll while modal is active
  useEffect(() => {
    if (isOpen) {
      const origOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = origOverflow;
      };
    }
  }, [isOpen]);

  // Compute search results defensively across all knowledge collections
  const searchResults = useMemo(() => {
    const q = safeStr(query).trim().toLowerCase();
    if (!q) return [];

    const results = [];

    try {
      // 1. Sejarah
      if (Array.isArray(SEJARAH_DATA)) {
        SEJARAH_DATA.forEach(item => {
          if (safeIncludes(item?.judul, q) || safeIncludes(item?.ringkasan, q) || safeIncludes(item?.deskripsi, q) || safeIncludes(item?.era, q)) {
            results.push({
              type: 'Sejarah',
              title: safeStr(item?.judul),
              desc: safeStr(item?.ringkasan) || safeStr(item?.deskripsi),
              raw: item
            });
          }
        });
      }

      // 2. Tentang Lampung / Masyarakat & Adat
      const tentangList = Array.isArray(TENTANG_LAMPUNG_DATA) ? TENTANG_LAMPUNG_DATA : (Array.isArray(MASYARAKAT_ADAT_DATA) ? MASYARAKAT_ADAT_DATA : []);
      tentangList.forEach(item => {
        if (safeIncludes(item?.judul, q) || safeIncludes(item?.ringkasan, q) || safeIncludes(item?.isi, q) || safeIncludes(item?.falsafah, q)) {
          results.push({
            type: 'Tentang Lampung',
            title: safeStr(item?.judul),
            desc: safeStr(item?.ringkasan) || safeStr(item?.falsafah),
            raw: item
          });
        }
      });

      // 3. Bahasa & Sastra
      if (Array.isArray(BAHASA_AKSARA_DICTIONARY)) {
        BAHASA_AKSARA_DICTIONARY.forEach(item => {
          if (safeIncludes(item?.ind, q) || safeIncludes(item?.lmpA, q) || safeIncludes(item?.lmpO, q) || safeIncludes(item?.contoh, q)) {
            results.push({
              type: 'Bahasa & Sastra',
              title: `${safeStr(item?.ind)} → ${safeStr(item?.lmpA)} ${item?.aksara ? `(${item.aksara})` : ''}`,
              desc: item?.contoh ? `Contoh: ${item.contoh}` : `Dialek A: ${item?.lmpA || '-'} | Dialek O: ${item?.lmpO || '-'}`,
              raw: item
            });
          }
        });
      }

      // 4. Tokoh & Cendekiawan
      if (Array.isArray(TOKOH_DATA)) {
        TOKOH_DATA.forEach(item => {
          if (safeIncludes(item?.nama, q) || safeIncludes(item?.gelar, q) || safeIncludes(item?.biografi, q) || safeIncludes(item?.asal, q) || safeIncludes(item?.kontribusi, q)) {
            results.push({
              type: 'Tokoh',
              title: safeStr(item?.nama),
              desc: `${safeStr(item?.gelar)} (${safeStr(item?.asal)})`,
              raw: item
            });
          }
        });
      }

      // 5. Seni & Tradisi
      if (Array.isArray(SENI_TRADISI_DATA)) {
        SENI_TRADISI_DATA.forEach(item => {
          if (safeIncludes(item?.nama, q) || safeIncludes(item?.ringkasan, q) || safeIncludes(item?.deskripsi, q) || safeIncludes(item?.kategori, q)) {
            results.push({
              type: 'Seni & Tradisi',
              title: safeStr(item?.nama),
              desc: safeStr(item?.ringkasan) || safeStr(item?.deskripsi),
              raw: item
            });
          }
        });
      }

      // 6. Kuliner Tradisional
      if (Array.isArray(KULINER_DATA)) {
        KULINER_DATA.forEach(item => {
          if (safeIncludes(item?.nama, q) || safeIncludes(item?.deskripsi, q) || safeIncludes(item?.bahan, q) || safeIncludes(item?.asal, q)) {
            const preview = safeStr(item?.deskripsi).substring(0, 80);
            results.push({
              type: 'Kuliner',
              title: safeStr(item?.nama),
              desc: `Asal: ${item?.asal || 'Lampung'} - ${preview}${preview.length >= 80 ? '...' : ''}`,
              raw: item
            });
          }
        });
      }

      // 7. Kudapan & Minuman
      if (Array.isArray(KUDAPAN_MINUMAN_DATA)) {
        KUDAPAN_MINUMAN_DATA.forEach(item => {
          if (safeIncludes(item?.nama, q) || safeIncludes(item?.deskripsi, q) || safeIncludes(item?.bahan, q) || safeIncludes(item?.asal, q)) {
            const preview = safeStr(item?.deskripsi).substring(0, 80);
            results.push({
              type: 'Kudapan & Minuman',
              title: safeStr(item?.nama),
              desc: `Kudapan khas ${item?.asal || 'Lampung'} - ${preview}${preview.length >= 80 ? '...' : ''}`,
              raw: item
            });
          }
        });
      }

      // 8. 15 Wilayah Administratif
      if (Array.isArray(WILAYAH_DATA)) {
        WILAYAH_DATA.forEach(item => {
          if (safeIncludes(item?.nama, q) || safeIncludes(item?.potensi, q) || safeIncludes(item?.ibuKota, q) || safeIncludes(item?.sejarah, q)) {
            results.push({
              type: 'Wilayah',
              title: safeStr(item?.nama),
              desc: `Ibu kota: ${item?.ibuKota || '-'} | Penduduk: ${item?.penduduk || '-'}`,
              raw: item
            });
          }
        });
      }

      // 9. Alam & Lingkungan
      if (Array.isArray(ALAM_LINGKUNGAN_DATA)) {
        ALAM_LINGKUNGAN_DATA.forEach(item => {
          if (safeIncludes(item?.nama, q) || safeIncludes(item?.ringkasan, q) || safeIncludes(item?.deskripsi, q) || safeIncludes(item?.floraFauna, q)) {
            results.push({
              type: 'Alam & Lingkungan',
              title: safeStr(item?.nama),
              desc: safeStr(item?.ringkasan) || safeStr(item?.deskripsi),
              raw: item
            });
          }
        });
      }

      // 10. Flora & Fauna
      if (Array.isArray(FLORA_FAUNA_DATA)) {
        FLORA_FAUNA_DATA.forEach(item => {
          if (safeIncludes(item?.nama, q) || safeIncludes(item?.namaLatin, q) || safeIncludes(item?.deskripsi, q) || safeIncludes(item?.habitat, q)) {
            results.push({
              type: 'Flora & Fauna',
              title: safeStr(item?.nama),
              desc: item?.namaLatin ? `${item.namaLatin} • Habitat: ${item?.habitat || 'Lampung'}` : safeStr(item?.deskripsi),
              raw: item
            });
          }
        });
      }

      // 11. Warisan Budaya / Oleh-Oleh
      if (Array.isArray(WARISAN_BUDAYA_DATA)) {
        WARISAN_BUDAYA_DATA.forEach(item => {
          if (safeIncludes(item?.nama, q) || safeIncludes(item?.deskripsi, q) || safeIncludes(item?.asal, q)) {
            results.push({
              type: 'Warisan & Cagar Budaya',
              title: safeStr(item?.nama),
              desc: safeStr(item?.deskripsi),
              raw: item
            });
          }
        });
      }

      // 12. Wisata & Geowisata
      if (Array.isArray(WISATA_DATA)) {
        WISATA_DATA.forEach(item => {
          if (safeIncludes(item?.nama, q) || safeIncludes(item?.deskripsi, q) || safeIncludes(item?.lokasi, q) || safeIncludes(item?.kategori, q)) {
            results.push({
              type: 'Wisata',
              title: safeStr(item?.nama),
              desc: item?.lokasi ? `${item.lokasi} • ${safeStr(item?.deskripsi).substring(0, 70)}...` : safeStr(item?.deskripsi),
              raw: item
            });
          }
        });
      }

      // 13. Pendidikan & Sains
      if (Array.isArray(PENDIDIKAN_SAINS_DATA)) {
        PENDIDIKAN_SAINS_DATA.forEach(item => {
          if (safeIncludes(item?.nama, q) || safeIncludes(item?.ringkasan, q) || safeIncludes(item?.deskripsi, q) || safeIncludes(item?.fakultasRiset, q)) {
            results.push({
              type: 'Pendidikan & Sains',
              title: safeStr(item?.nama),
              desc: safeStr(item?.ringkasan) || safeStr(item?.deskripsi),
              raw: item
            });
          }
        });
      }

      // 14. Dokumen Digital / Perpustakaan (tersinkronisasi dengan Database MySQL)
      if (Array.isArray(pdfBooks)) {
        pdfBooks.forEach(item => {
          if (safeIncludes(item?.judul, q) || safeIncludes(item?.penulis, q) || safeIncludes(item?.ringkasan, q) || safeIncludes(item?.penerbit, q) || safeIncludes(item?.kategori, q)) {
            results.push({
              type: 'Dokumen Digital',
              title: safeStr(item?.judul),
              desc: `Penulis: ${item?.penulis || 'Pustaka Lampung'} (${item?.tahun || '2026'})`,
              raw: item
            });
          }
        });
      }

      // 15. Custom & Dynamically Managed Articles
      if (Array.isArray(customArticles)) {
        customArticles.forEach(item => {
          if (!item) return;
          if (safeIncludes(item?.judul, q) || safeIncludes(item?.ringkasan, q) || safeIncludes(item?.konten, q) || safeIncludes(item?.wilayah, q)) {
            results.push({
              type: item?.kategori || 'Artikel Terkelola',
              title: safeStr(item?.judul),
              desc: safeStr(item?.ringkasan) || (item?.konten ? safeStr(item.konten).substring(0, 75) + '...' : 'Artikel terkelola sistem'),
              raw: item
            });
          }
        });
      }
    } catch (err) {
      console.error('Error while evaluating search results:', err);
    }

    // Limit maximum results for swift DOM rendering
    return results.slice(0, 50);
  }, [query, customArticles, pdfBooks]);

  if (!isOpen) return null;

  return createPortal(
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.72)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        zIndex: 999999,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '60px 16px 24px 16px',
        overflowY: 'auto',
        animation: 'fadeInSearch 0.15s ease-out'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '740px',
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.05)',
          overflow: 'hidden',
          border: '1.5px solid #fde68a',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {/* Search Header Input */}
        <div
          style={{
            padding: '16px 20px',
            borderBottom: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            backgroundColor: '#ffffff'
          }}
        >
          <Search size={20} style={{ color: '#d97706', flexShrink: 0 }} />
          <input
            ref={inputRef}
            type="text"
            placeholder="Cari entri pengetahuan, tokoh, sejarah, kuliner, naskah..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              backgroundColor: 'transparent',
              fontSize: '15px',
              fontWeight: '500',
              color: '#0f172a',
              fontFamily: "'Montserrat', sans-serif"
            }}
          />
          {query && (
            <button
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              style={{
                border: 'none',
                background: '#f1f5f9',
                borderRadius: '6px',
                padding: '4px 8px',
                cursor: 'pointer',
                color: '#64748b',
                fontSize: '12px',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
              title="Hapus pencarian"
            >
              <X size={13} />
              <span>Hapus</span>
            </button>
          )}
          <button
            onClick={onClose}
            style={{
              padding: '6px 12px',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              backgroundColor: '#f8fafc',
              color: '#334155',
              fontSize: '12px',
              fontWeight: '600',
              cursor: 'pointer',
              fontFamily: "'Montserrat', sans-serif",
              transition: 'all 0.15s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#f1f5f9';
              e.currentTarget.style.borderColor = '#94a3b8';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#f8fafc';
              e.currentTarget.style.borderColor = '#cbd5e1';
            }}
          >
            ESC / Tutup
          </button>
        </div>

        {/* Results Body */}
        <div style={{ maxHeight: '480px', overflowY: 'auto', padding: '16px' }}>
          {!query.trim() ? (
            <div style={{ padding: '36px 20px', textAlign: 'center' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  backgroundColor: '#fef3c7',
                  color: '#d97706',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 14px auto'
                }}
              >
                <Search size={22} />
              </div>
              <p style={{ fontSize: '15px', fontWeight: '700', color: '#0f172a', margin: '0 0 6px 0' }}>
                Pusat Pencarian Ensiklopedia Lampung
              </p>
              <p style={{ fontSize: '12.5px', color: '#64748b', margin: '0 0 16px 0', lineHeight: 1.5 }}>
                Cari informasi komprehensif di seluruh khazanah budaya, pahlawan, 15 kabupaten/kota, kuliner, flora fauna, & naskah digital.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px' }}>
                <span style={{ fontSize: '11px', color: '#94a3b8', alignSelf: 'center', marginRight: '4px' }}>
                  Saran:
                </span>
                {['Radin Inten', 'Kue Tat', 'Pahawang', 'Way Kambas', 'Tapis', 'Sekala Brak', 'Kopi Robusta', 'Unila'].map((tag, idx) => (
                  <button
                    key={idx}
                    onClick={() => setQuery(tag)}
                    style={{
                      fontSize: '11px',
                      fontWeight: '600',
                      padding: '3px 9px',
                      borderRadius: '12px',
                      backgroundColor: '#f1f5f9',
                      color: '#475569',
                      border: '1px solid #e2e8f0',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#fef3c7';
                      e.currentTarget.style.color = '#b45309';
                      e.currentTarget.style.borderColor = '#fde68a';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#f1f5f9';
                      e.currentTarget.style.color = '#475569';
                      e.currentTarget.style.borderColor = '#e2e8f0';
                    }}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : searchResults.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ fontSize: '11px', fontWeight: '700', color: '#b45309', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Ditemukan {searchResults.length} entri pengetahuan:
              </div>
              {searchResults.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    if (onSelectItem) onSelectItem(item);
                    onClose();
                  }}
                  style={{
                    padding: '12px 14px',
                    borderRadius: '10px',
                    border: '1px solid #e2e8f0',
                    backgroundColor: '#f8fafc',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#fefce8';
                    e.currentTarget.style.borderColor = '#fde68a';
                    e.currentTarget.style.transform = 'translateY(-1px)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(245, 158, 11, 0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#f8fafc';
                    e.currentTarget.style.borderColor = '#e2e8f0';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                    <span style={{ fontSize: '13.5px', fontWeight: '700', color: '#0f172a' }}>
                      {item.title}
                    </span>
                    <span
                      style={{
                        fontSize: '10px',
                        fontWeight: '700',
                        padding: '2px 8px',
                        borderRadius: '6px',
                        backgroundColor: '#fef3c7',
                        color: '#92400e',
                        border: '1px solid #fde68a',
                        letterSpacing: '0.03em',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {item.type}
                    </span>
                  </div>
                  <p style={{ fontSize: '12px', color: '#475569', margin: 0, lineHeight: 1.45 }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ padding: '40px 20px', textAlign: 'center' }}>
              <p style={{ fontSize: '14px', fontWeight: '600', color: '#0f172a', margin: '0 0 4px 0' }}>
                Tidak ada entri yang sesuai dengan "{query}"
              </p>
              <p style={{ fontSize: '12px', color: '#64748b', margin: 0 }}>
                Coba gunakan kata kunci umum seperti "Radin Inten", "Seruit", "Pahawang", "Way Kambas", "Tapis", atau "Unila".
              </p>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default SearchModal;

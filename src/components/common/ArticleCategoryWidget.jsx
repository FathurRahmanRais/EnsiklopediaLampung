import React, { useState } from 'react';
import useAdminAuth from '@/features/hooks/useAdminAuth';
import { useArticles } from '@/features/hooks/useArticles';
import ArticleEditorModal from '@/components/common/ArticleEditorModal';
import ArticleDetailModal from '@/components/common/ArticleDetailModal';
import ArticleImage from '@/components/common/ArticleImage';
import { Plus, Edit2, Trash2, BookOpen, Eye, MapPin, Calendar, User, Sparkles } from 'lucide-react';

const ArticleCategoryWidget = ({
  categoryName,
  title = 'Artikel Pengetahuan & Ulasan Terkelola'
}) => {
  const { isAdmin } = useAdminAuth();
  const { articles, deleteArticle } = useArticles();

  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);
  const [previewArticle, setPreviewArticle] = useState(null);
  const [feedbackMsg, setFeedbackMsg] = useState('');

  // Category Matching Helper
  const normalize = (str) =>
    (str || '')
      .toLowerCase()
      .replace(/&/g, 'dan')
      .replace(/[^a-z0-9\s]/g, '')
      .replace(/\s+/g, ' ')
      .trim();

  const targetNorm = normalize(categoryName);

  const matchedArticles = articles.filter(art => {
    if (!categoryName || categoryName === 'Semua') return true;
    if (!art.kategori) return false;

    const artNorm = normalize(art.kategori);

    if (artNorm === targetNorm) return true;
    if (artNorm.includes(targetNorm) || targetNorm.includes(artNorm)) return true;

    // Specific category aliases
    const aliases = {
      'sejarah': ['sejarah', 'sejarah dan peninggalan'],
      'kuliner': ['kuliner', 'kuliner tradisional'],
      'kudapan': ['kudapan', 'kudapan kue dan minuman khas lampung', 'kudapan dan minuman'],
      'wisata': ['wisata', 'wisata dan geowisata'],
      'tokoh': ['tokoh'],
      'seni': ['seni', 'seni dan tradisi'],
      'wilayah': ['wilayah', 'wilayah administratif'],
      'flora': ['flora dan fauna', 'alam dan lingkungan'],
      'fauna': ['flora dan fauna', 'alam dan lingkungan'],
      'tentang': ['tentang lampung', 'masyarakat dan adat'],
      'masyarakat': ['tentang lampung', 'masyarakat dan adat'],
      'pendidikan': ['pendidikan dan sains'],
      'oleh oleh': ['oleh oleh khas', 'warisan budaya'],
      'peribahasa': ['peribahasa dan sastra', 'peribahasa pantun dan bahasa gaul']
    };

    for (const key of Object.keys(aliases)) {
      if (targetNorm.includes(key) && aliases[key].some(a => artNorm.includes(a))) {
        return true;
      }
    }

    return false;
  });

  const handleDelete = async (id, judul) => {
    if (window.confirm(`Hapus artikel "${judul}" dari kategori ini?`)) {
      await deleteArticle(id);
      setFeedbackMsg(`🗑️ Artikel "${judul}" berhasil dihapus.`);
      setTimeout(() => setFeedbackMsg(''), 4000);
    }
  };

  const handleOpenEdit = (art) => {
    setEditingArticle(art);
    setIsEditorOpen(true);
  };

  const handleOpenCreate = () => {
    setEditingArticle(null);
    setIsEditorOpen(true);
  };

  return (
    <div style={{
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      border: '1.5px solid #e2e8f0',
      padding: '24px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.04)',
      display: 'flex',
      flexDirection: 'column',
      gap: '18px',
      marginTop: '10px'
    }}>
      {/* Widget Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
        borderBottom: '2px solid #f1f5f9',
        paddingBottom: '14px'
      }}>
        <div>
          <span style={{
            fontSize: '11px',
            fontWeight: '800',
            color: '#b45309',
            backgroundColor: '#fffbeb',
            border: '1px solid #fde68a',
            padding: '3px 10px',
            borderRadius: '12px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            Kategori: {categoryName || 'Semua'}
          </span>
          <h3 style={{
            fontSize: '18px',
            fontWeight: '800',
            color: '#0f172a',
            margin: '6px 0 2px 0',
            fontFamily: 'Georgia, serif'
          }}>
            {title}
          </h3>
          <span style={{ fontSize: '12.5px', color: '#64748b' }}>
            Terdapat {matchedArticles.length} artikel terkelola dalam kategori ini.
          </span>
        </div>

        {isAdmin && (
          <button
            type="button"
            onClick={handleOpenCreate}
            style={{
              padding: '9px 18px',
              borderRadius: '10px',
              border: 'none',
              backgroundColor: '#d97706',
              color: '#ffffff',
              fontSize: '13px',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 4px 14px rgba(217, 119, 6, 0.25)',
              transition: 'all 0.2s ease'
            }}
          >
            <Plus size={16} /> Tambah Artikel {categoryName ? `(${categoryName})` : ''}
          </button>
        )}
      </div>

      {feedbackMsg && (
        <div style={{
          backgroundColor: '#ecfdf5',
          border: '1.5px solid #a7f3d0',
          borderRadius: '10px',
          padding: '10px 14px',
          color: '#065f46',
          fontSize: '12.5px',
          fontWeight: '700'
        }}>
          {feedbackMsg}
        </div>
      )}

      {/* Articles Cards Grid */}
      {matchedArticles.length === 0 ? (
        <div style={{
          padding: '36px 20px',
          textAlign: 'center',
          backgroundColor: '#f8fafc',
          borderRadius: '12px',
          border: '1px dashed #cbd5e1'
        }}>
          <BookOpen size={36} style={{ color: '#94a3b8', margin: '0 auto 10px auto' }} />
          <h4 style={{ margin: '0 0 4px 0', fontSize: '14.5px', fontWeight: '800', color: '#334155' }}>
            Belum Ada Artikel Kustom untuk Kategori Ini
          </h4>
          <p style={{ margin: 0, fontSize: '12px', color: '#64748b' }}>
            {isAdmin
              ? 'Klik tombol "Tambah Artikel" di atas untuk menambahkan artikel baru beserta foto.'
              : 'Informasi artikel tambahan akan segera diperbarui oleh redaksi ensiklopedia.'}
          </p>
          {isAdmin && (
            <button
              onClick={handleOpenCreate}
              style={{
                marginTop: '12px',
                padding: '8px 16px',
                borderRadius: '8px',
                backgroundColor: '#d97706',
                color: '#ffffff',
                border: 'none',
                fontSize: '12.5px',
                fontWeight: '700',
                cursor: 'pointer'
              }}
            >
              ➕ Tambah Artikel Sekarang
            </button>
          )}
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '16px'
        }}>
          {matchedArticles.map(art => (
            <div
              key={art.id}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '14px',
                border: '1px solid #e2e8f0',
                overflow: 'hidden',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.03)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.03)';
              }}
            >
              {/* Photo Thumbnail */}
              <div style={{ position: 'relative', width: '100%', height: '160px', backgroundColor: '#f1f5f9' }}>
                <ArticleImage
                  src={art.gambar}
                  alt={art.judul}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover'
                  }}
                />

                {/* Region Pill */}
                {art.wilayah && (
                  <span style={{
                    position: 'absolute',
                    top: '10px',
                    left: '10px',
                    backgroundColor: 'rgba(15, 23, 42, 0.75)',
                    backdropFilter: 'blur(4px)',
                    color: '#ffffff',
                    fontSize: '10.5px',
                    fontWeight: '700',
                    padding: '2px 8px',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    <MapPin size={10} /> {art.wilayah}
                  </span>
                )}

                {/* Quick CRUD Action Overlay on Image for Admin */}
                {isAdmin && (
                  <div style={{
                    position: 'absolute',
                    top: '10px',
                    right: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}>
                    <span style={{
                      backgroundColor: art.status === 'Dipublikasi' ? 'rgba(5, 150, 105, 0.9)' : 'rgba(217, 119, 6, 0.9)',
                      backdropFilter: 'blur(4px)',
                      color: '#ffffff',
                      fontSize: '10px',
                      fontWeight: '800',
                      padding: '3px 7px',
                      borderRadius: '6px'
                    }}>
                      {art.status}
                    </span>
                    <button
                      type="button"
                      title="Edit Artikel"
                      onClick={(e) => { e.stopPropagation(); handleOpenEdit(art); }}
                      style={{
                        backgroundColor: 'rgba(15, 23, 42, 0.85)',
                        backdropFilter: 'blur(4px)',
                        border: '1px solid rgba(245, 158, 11, 0.5)',
                        color: '#f59e0b',
                        borderRadius: '6px',
                        width: '26px',
                        height: '26px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer'
                      }}
                    >
                      <Edit2 size={12} />
                    </button>
                    <button
                      type="button"
                      title="Hapus Artikel"
                      onClick={(e) => { e.stopPropagation(); handleDelete(art.id, art.judul); }}
                      style={{
                        backgroundColor: 'rgba(15, 23, 42, 0.85)',
                        backdropFilter: 'blur(4px)',
                        border: '1px solid rgba(239, 68, 68, 0.5)',
                        color: '#ef4444',
                        borderRadius: '6px',
                        width: '26px',
                        height: '26px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer'
                      }}
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                <h4 style={{
                  fontSize: '15px',
                  fontWeight: '800',
                  color: '#0f172a',
                  margin: 0,
                  lineHeight: 1.35
                }}>
                  {art.judul}
                </h4>

                <p style={{
                  fontSize: '12px',
                  color: '#64748b',
                  margin: 0,
                  lineHeight: 1.5,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                  flex: 1
                }}>
                  {art.ringkasan || art.konten}
                </p>

                <div style={{
                  fontSize: '11px',
                  color: '#94a3b8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderTop: '1px solid #f1f5f9',
                  paddingTop: '10px',
                  marginTop: 'auto'
                }}>
                  <span>✍️ {art.penulis || 'Redaksi'}</span>
                  {art.tanggal && <span>{art.tanggal}</span>}
                </div>

                {/* Card Action Buttons with Prominent CRUD Icons */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => setPreviewArticle(art)}
                    style={{
                      flex: 1,
                      minWidth: '100px',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      border: '1.5px solid #cbd5e1',
                      backgroundColor: '#f8fafc',
                      color: '#0369a1',
                      fontSize: '12px',
                      fontWeight: '800',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '5px'
                    }}
                  >
                    <Eye size={14} /> Baca Artikel
                  </button>

                  {isAdmin && (
                    <>
                      <button
                        type="button"
                        title="Edit Artikel Ini"
                        onClick={() => handleOpenEdit(art)}
                        style={{
                          padding: '8px 12px',
                          borderRadius: '8px',
                          border: '1.5px solid #fed7aa',
                          backgroundColor: '#fff7ed',
                          color: '#c2410c',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '12px',
                          fontWeight: '800'
                        }}
                      >
                        <Edit2 size={13} /> Edit
                      </button>

                      <button
                        type="button"
                        title="Hapus Artikel Ini"
                        onClick={() => handleDelete(art.id, art.judul)}
                        style={{
                          padding: '8px 12px',
                          borderRadius: '8px',
                          border: '1.5px solid #fecaca',
                          backgroundColor: '#fef2f2',
                          color: '#dc2626',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '12px',
                          fontWeight: '800'
                        }}
                      >
                        <Trash2 size={13} /> Hapus
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Editor & Modal Detail */}
      <ArticleEditorModal
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        editData={editingArticle}
        defaultCategory={categoryName && categoryName !== 'Semua' ? categoryName : 'Sejarah'}
        onSuccess={() => {
          setFeedbackMsg(editingArticle ? '🎉 Artikel berhasil diperbarui!' : '🎉 Artikel baru berhasil dipublikasikan!');
          setTimeout(() => setFeedbackMsg(''), 4000);
        }}
      />

      <ArticleDetailModal
        isOpen={!!previewArticle}
        onClose={() => setPreviewArticle(null)}
        article={previewArticle}
        onEdit={handleOpenEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default ArticleCategoryWidget;

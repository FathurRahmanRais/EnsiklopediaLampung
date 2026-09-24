import React from 'react';
import { createPortal } from 'react-dom';
import useAdminAuth from '@/features/hooks/useAdminAuth';
import ArticleImage from './ArticleImage';
import { X, Calendar, MapPin, User, BookOpen, Edit2, Trash2 } from 'lucide-react';

const ArticleDetailModal = ({ isOpen, onClose, article, onEdit = null, onDelete = null }) => {
  const { isAdmin } = useAdminAuth();
  if (!isOpen || !article) return null;

  return createPortal(
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(24, 21, 18, 0.8)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 999999,
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '14px',
        width: '100%',
        maxWidth: '820px',
        maxHeight: '90vh',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
        border: '1px solid #e8e2d5',
        overflow: 'hidden'
      }}>
        {/* Header / Hero Banner */}
        <div style={{ position: 'relative' }}>
          <ArticleImage
            src={article.gambar}
            alt={article.judul}
            style={{
              width: '100%',
              height: '240px',
              objectFit: 'cover'
            }}
          />
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(180deg, rgba(24,21,18,0.2) 0%, rgba(24,21,18,0.85) 100%)'
          }} />

          {/* Close Button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              backgroundColor: 'rgba(24, 21, 18, 0.75)',
              border: '1px solid rgba(255,255,255,0.25)',
              color: '#ffffff',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 10
            }}
          >
            <X size={18} />
          </button>

          {/* Floating Badges & Title on Image */}
          <div style={{
            position: 'absolute',
            bottom: '20px',
            left: '24px',
            right: '24px',
            color: '#ffffff',
            zIndex: 5
          }}>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
              <span style={{
                backgroundColor: '#c88d27',
                color: '#ffffff',
                fontSize: '11px',
                fontWeight: '700',
                padding: '3px 10px',
                borderRadius: '4px',
                textTransform: 'uppercase',
                letterSpacing: '0.06em'
              }}>
                {article.kategori}
              </span>
              {article.wilayah && (
                <span style={{
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  backdropFilter: 'blur(4px)',
                  color: '#ffffff',
                  fontSize: '11px',
                  fontWeight: '600',
                  padding: '3px 10px',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <MapPin size={11} /> {article.wilayah}
                </span>
              )}
            </div>

            <h2 style={{
              fontSize: '24px',
              fontWeight: '800',
              margin: 0,
              fontFamily: "'Playfair Display', Georgia, serif",
              lineHeight: 1.25,
              textShadow: '0 2px 4px rgba(0,0,0,0.5)'
            }}>
              {article.judul}
            </h2>
          </div>
        </div>

        {/* Content Body */}
        <div style={{ padding: '28px', overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Metadata Row */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            paddingBottom: '14px',
            borderBottom: '1px solid #f0ebe1',
            fontSize: '12.5px',
            color: '#686257'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <User size={14} style={{ color: '#9a6712' }} />
              <span>Penulis / Sumber: <strong>{article.penulis || 'Redaksi Ensiklopedia Lampung'}</strong></span>
            </div>
            {article.tanggal && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Calendar size={14} style={{ color: '#842029' }} />
                <span>Publikasi: <strong>{article.tanggal}</strong></span>
              </div>
            )}
          </div>

          {/* Ringkasan */}
          {article.ringkasan && (
            <div style={{
              backgroundColor: '#fdf6e7',
              borderLeft: '3px solid #c88d27',
              padding: '14px 18px',
              borderRadius: '0 8px 8px 0',
              fontSize: '13.5px',
              color: '#5c3e09',
              fontStyle: 'italic',
              lineHeight: 1.65
            }}>
              {article.ringkasan}
            </div>
          )}

          {/* Full Content */}
          <div style={{
            fontSize: '14.5px',
            color: '#26221d',
            lineHeight: '1.8',
            whiteSpace: 'pre-wrap',
            fontFamily: "'Inter', sans-serif"
          }}>
            {article.konten || article.deskripsi || 'Belum ada uraian lengkap untuk artikel ini.'}
          </div>

          {/* References */}
          {article.referensi && (
            <div style={{
              marginTop: '12px',
              padding: '14px 16px',
              backgroundColor: '#faf8f5',
              borderRadius: '8px',
              border: '1px solid #e8e2d5',
              fontSize: '12.5px',
              color: '#686257'
            }}>
              <strong style={{ color: '#181512' }}>Sumber Referensi & Rujukan:</strong> {article.referensi}
            </div>
          )}
        </div>

        {/* Footer with CRUD Action Icons */}
        <div style={{
          backgroundColor: '#faf8f5',
          borderTop: '1px solid #e8e2d5',
          padding: '14px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          {isAdmin && (onEdit || onDelete) ? (
            <div style={{ display: 'flex', gap: '8px' }}>
              {onEdit && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onEdit(article);
                  }}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '6px',
                    border: '1px solid #ebd9b5',
                    backgroundColor: '#fdf6e7',
                    color: '#8f5c09',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <Edit2 size={13} /> Edit Artikel
                </button>
              )}
              {onDelete && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onDelete(article.id, article.judul);
                  }}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '6px',
                    border: '1px solid #fecaca',
                    backgroundColor: '#fef2f2',
                    color: '#dc2626',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <Trash2 size={13} /> Hapus
                </button>
              )}
            </div>
          ) : <div />}

          <button
            type="button"
            onClick={onClose}
            style={{
              padding: '8px 20px',
              borderRadius: '6px',
              border: '1px solid #d8d1c0',
              backgroundColor: '#ffffff',
              color: '#181512',
              fontSize: '13px',
              fontWeight: '600',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <span>Tutup Bacaan</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ArticleDetailModal;

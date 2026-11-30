import React, { useState } from 'react';
import { useContributor } from '@/features/hooks/useContributor';
import useAdminAuth from '@/features/hooks/useAdminAuth';
import ContributorSubmissionModal from './ContributorSubmissionModal';
import { handleDownloadPdf, handlePreviewPdf } from '@/utils/pdfStorage';
import PdfCategoryWidget from '@/components/common/PdfCategoryWidget';
import tapisCategoryBg from '@/assets/image/tapis_category_bg.png';
import SigerIcon from '@/components/common/SigerIcon';

const ContributorView = () => {
  const { articles, deleteContribution, updateContributionStatus } = useContributor();
  const { isAdmin } = useAdminAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCat, setSelectedCat] = useState('Semua');

  const filteredArticles = articles.filter(art => {
    const matchesSearch = art.judul.toLowerCase().includes(searchTerm.toLowerCase()) ||
      art.penulis.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (art.ringkasan && art.ringkasan.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCat = selectedCat === 'Semua' || art.kategori === selectedCat ||
      (selectedCat === 'Bahasa & Sastra' && (art.kategori === 'Bahasa & Aksara' || art.kategori === 'Bahasa & Sastra'));
    return matchesSearch && matchesCat;
  });

  const handleOpenCreateModal = () => {
    setEditingArticle(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (art) => {
    setEditingArticle(art);
    setIsModalOpen(true);
  };

  const handleDeleteArticle = (id, judul) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus artikel kontributor "${judul}"?`)) {
      deleteContribution(id);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%' }}>
      {/* Admin Notice Bar */}
      {isAdmin && (
        <div style={{
          backgroundColor: '#fef3c7',
          border: '1.5px solid #f59e0b',
          borderRadius: '12px',
          padding: '12px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '10px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '18px' }}>👑</span>
            <span style={{ fontSize: '13px', fontWeight: '800', color: '#92400e' }}>
              Mode Administrator Aktif: Anda memiliki hak akses penuh CRUD (Tambah, Edit, Hapus, & Ubah Status) pada semua artikel kontributor.
            </span>
          </div>
          <button
            onClick={handleOpenCreateModal}
            style={{
              padding: '6px 14px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: '#d97706',
              color: '#ffffff',
              fontSize: '12px',
              fontWeight: '800',
              cursor: 'pointer'
            }}
          >
            ➕ Tambah Artikel Kontributor (Admin)
          </button>
        </div>
      )}

      {/* Hero Banner Portal Kontributor */}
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
          <span style={{ fontSize: '11px', fontWeight: '800', color: '#fef08a', textTransform: 'uppercase', letterSpacing: '1px', backgroundColor: 'rgba(255, 255, 255, 0.15)', padding: '4px 12px', borderRadius: '4px', border: '1px solid rgba(254, 240, 138, 0.4)', backdropFilter: 'blur(4px)' }}>
            Portal Kontributor & Riset Publik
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
            Ruang Kolaborasi Etnografi, Kebudayaan, & Repositori PDF Lampung
          </h2>
        </div>

        <div style={{
          width: '100%',
          height: '2px',
          background: 'linear-gradient(90deg, rgba(254, 240, 138, 0.8) 0%, rgba(217, 119, 6, 0.6) 50%, rgba(254, 240, 138, 0.1) 100%)',
          borderRadius: '2px',
          margin: '2px 0 6px 0'
        }} />

        <p style={{ fontSize: '13.5px', color: '#f1f5f9', margin: 0, maxWidth: '900px', lineHeight: 1.6, textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}>
          Wadah terbuka bagi akademisi, peneliti budaya, pegiat literasi, dan masyarakat umum untuk memublikasikan hasil kajian, artikel kebudayaan, dan naskah referensi PDF.
        </p>

        <div style={{ display: 'flex', gap: '16px', marginTop: '8px', flexWrap: 'wrap' }}>
          <button
            onClick={handleOpenCreateModal}
            style={{
              padding: '11px 22px',
              borderRadius: '8px',
              border: '1px solid #fde68a',
              backgroundColor: '#b45309',
              color: '#ffffff',
              fontSize: '13px',
              fontWeight: '800',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 4px 14px rgba(180, 83, 9, 0.35)',
              transition: 'all 0.2s ease'
            }}
          >
            <span>+ Tulis & Unggah Naskah / PDF Baru</span>
          </button>
        </div>
      </div>

      {/* Control Bar: Search + Category Filter */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '14px',
        padding: '16px 20px',
        border: '1px solid #e2e8f0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.02)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, minWidth: '260px' }}>
          <span style={{ fontSize: '16px' }}>🔍</span>
          <input
            type="text"
            placeholder="Cari artikel kontributor atau nama penulis..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: '100%', border: 'none', outline: 'none', fontSize: '13px', color: '#0f172a' }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '12px', fontWeight: '700', color: '#64748b' }}>Kategori:</span>
          <select
            value={selectedCat}
            onChange={(e) => setSelectedCat(e.target.value)}
            style={{ padding: '6px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '12.5px', outline: 'none' }}
          >
            <option value="Semua">Semua Kategori</option>
            <option value="Sejarah & Peninggalan">Sejarah & Peninggalan</option>
            <option value="Masyarakat & Adat">Masyarakat & Adat</option>
            <option value="Bahasa & Sastra">Bahasa & Sastra</option>
            <option value="Tokoh">Tokoh</option>
            <option value="Seni & Tradisi">Seni & Tradisi</option>
            <option value="Kuliner Tradisional">Kuliner Tradisional</option>
            <option value="Kudapan Kue dan Minuman Khas Lampung">Kudapan Kue & Minuman Khas</option>
          </select>
        </div>
      </div>

      {/* Articles Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px' }}>
        {filteredArticles.map(art => (
          <div
            key={art.id}
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '14px',
              padding: '20px',
              border: isAdmin ? '2px solid #f59e0b' : '1px solid #e2e8f0',
              boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '14px',
              transition: 'transform 0.2s ease, boxShadow 0.2s ease',
              position: 'relative'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '10px', fontWeight: '800', color: '#b45309', backgroundColor: '#fffbeb', padding: '3px 8px', borderRadius: '4px', border: '1px solid #fde68a' }}>
                  {art.kategori}
                </span>
                <span style={{ fontSize: '11px', color: '#94a3b8' }}>
                  📅 {art.tanggal}
                </span>
              </div>

              <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#0f172a', margin: '4px 0 0 0', lineHeight: '1.4' }}>
                {art.judul}
              </h3>

              <div style={{ fontSize: '12px', color: '#475569', fontWeight: '600' }}>
                ✍️ {art.penulis} {art.institusi && `(${art.institusi})`}
              </div>

              <p style={{ fontSize: '12.5px', color: '#64748b', lineHeight: '1.5', margin: 0, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {art.ringkasan || art.konten}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ borderTop: '1px solid #f1f5f9', paddingTop: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <button
                  onClick={() => setSelectedArticle(art)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '6px',
                    border: '1px solid #0f172a',
                    backgroundColor: '#0f172a',
                    color: '#ffffff',
                    fontSize: '12px',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                >
                  📖 Baca Artikel Lengkap
                </button>

                {art.filePdf && (
                  <button
                    onClick={() => handlePreviewPdf(art.filePdf, art.judul)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '6px',
                      border: '1px solid #2563eb',
                      backgroundColor: '#eff6ff',
                      color: '#2563eb',
                      fontSize: '11.5px',
                      fontWeight: '700',
                      cursor: 'pointer'
                    }}
                  >
                    📄 PDF Lampiran
                  </button>
                )}
              </div>

              {/* Admin CRUD Action Bar on Each Card */}
              {isAdmin && (
                <div style={{
                  backgroundColor: '#fffbeb',
                  borderRadius: '8px',
                  padding: '8px 12px',
                  border: '1px solid #fde68a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '10.5px', fontWeight: '800', color: '#78350f' }}>Status:</span>
                    <select
                      value={art.status || 'Disetujui'}
                      onChange={(e) => updateContributionStatus(art.id, e.target.value)}
                      style={{ fontSize: '11px', padding: '3px 6px', borderRadius: '4px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', fontWeight: '700', outline: 'none' }}
                    >
                      <option value="Disetujui">✅ Disetujui</option>
                      <option value="Menunggu Persetujuan">⏳ Menunggu</option>
                      <option value="Ditolak">❌ Ditolak</option>
                    </select>
                  </div>

                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      onClick={() => handleOpenEditModal(art)}
                      style={{
                        padding: '4px 10px',
                        borderRadius: '6px',
                        border: '1px solid #1d4ed8',
                        backgroundColor: '#1d4ed8',
                        color: '#ffffff',
                        fontSize: '11.5px',
                        fontWeight: '700',
                        cursor: 'pointer'
                      }}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => handleDeleteArticle(art.id, art.judul)}
                      style={{
                        padding: '4px 10px',
                        borderRadius: '6px',
                        border: '1px solid #dc2626',
                        backgroundColor: '#dc2626',
                        color: '#ffffff',
                        fontSize: '11.5px',
                        fontWeight: '700',
                        cursor: 'pointer'
                      }}
                    >
                      🗑️ Hapus
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Reader Modal */}
      {selectedArticle && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          padding: '20px'
        }}>
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            maxWidth: '750px',
            width: '100%',
            maxHeight: '85vh',
            padding: '28px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <span style={{ fontSize: '11px', fontWeight: '800', color: '#b45309', backgroundColor: '#fffbeb', padding: '3px 8px', borderRadius: '4px' }}>
                  {selectedArticle.kategori} &bull; Publikasi: {selectedArticle.tanggal}
                </span>
                <h2 style={{ fontSize: '22px', fontWeight: '800', color: '#0f172a', margin: '8px 0 2px 0', fontFamily: 'Georgia, serif' }}>
                  {selectedArticle.judul}
                </h2>
                <div style={{ fontSize: '12.5px', color: '#475569', fontWeight: '600' }}>
                  ✍️ Penulis: {selectedArticle.penulis} {selectedArticle.institusi && `(${selectedArticle.institusi})`}
                </div>
              </div>
              <button
                onClick={() => setSelectedArticle(null)}
                style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#64748b' }}
              >
                ✕
              </button>
            </div>

            <div style={{ height: '1px', backgroundColor: '#e2e8f0', width: '100%' }} />

            <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.7', fontSize: '14px', color: '#334155' }}>
              {selectedArticle.konten}
            </div>

            {selectedArticle.referensi && (
              <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                <h4 style={{ fontSize: '12px', fontWeight: '800', color: '#0f172a', margin: '0 0 4px 0' }}>📚 Rujukan Bibliografi:</h4>
                <div style={{ fontSize: '12px', color: '#64748b' }}>{selectedArticle.referensi}</div>
              </div>
            )}

            {selectedArticle.filePdf && (
              <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                <button
                  onClick={() => handlePreviewPdf(selectedArticle.filePdf, selectedArticle.judul)}
                  style={{ padding: '8px 16px', borderRadius: '8px', backgroundColor: '#2563eb', color: '#ffffff', border: 'none', fontWeight: '700', fontSize: '12.5px', cursor: 'pointer' }}
                >
                  👁️ Buka Pratinjau PDF Lampiran
                </button>
                <button
                  onClick={() => handleDownloadPdf(selectedArticle)}
                  style={{ padding: '8px 16px', borderRadius: '8px', backgroundColor: '#047857', color: '#ffffff', border: 'none', fontWeight: '700', fontSize: '12.5px', cursor: 'pointer' }}
                >
                  ⬇️ Unduh PDF Lampiran
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal Form Submission & Edit */}
      <ContributorSubmissionModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingArticle(null);
        }}
        editData={editingArticle}
      />

      {/* PDF Reference Books per Category */}
      <PdfCategoryWidget categoryName={selectedCat} title="📚 Buku Referensi & Dokumen PDF Komunitas" />
    </div>
  );
};

export default ContributorView;

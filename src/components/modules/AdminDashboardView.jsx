import React, { useState, useMemo } from 'react';
import useAdminAuth from '@/features/hooks/useAdminAuth';
import { useContributor } from '@/features/hooks/useContributor';
import { useArticles, ARTICLE_CATEGORIES } from '@/features/hooks/useArticles';
import ContributorSubmissionModal from './ContributorSubmissionModal';
import ArticleEditorModal from '@/components/common/ArticleEditorModal';
import ArticleDetailModal from '@/components/common/ArticleDetailModal';
import ArticleImage from '@/components/common/ArticleImage';
import PdfCategoryWidget from '@/components/common/PdfCategoryWidget';
import CountryVisitorCounter from '@/components/common/CountryVisitorCounter';
import { handlePreviewPdf } from '@/utils/pdfStorage';
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  Eye,
  FileText,
  CheckCircle,
  Filter,
  Image as ImageIcon,
  RotateCcw
} from 'lucide-react';

const AdminDashboardView = ({ onNavigatePublic }) => {
  const { isAdmin, logout } = useAdminAuth();
  const [activeAdminTab, setActiveAdminTab] = useState('contributor'); // 'contributor' | 'pdf' | 'articles'

  // Contributor Hook
  const { articles: contributorArticles, deleteContribution, updateContributionStatus } = useContributor();
  const [isContribModalOpen, setIsContribModalOpen] = useState(false);
  const [editingContribArticle, setEditingContribArticle] = useState(null);

  // Unified Articles Hook for All Categories (Synced to MySQL artikel_pengetahuan)
  const { articles: allArticles, deleteArticle, resetToDefault, isDbConnected: isArticlesDbConnected, syncWithDatabase: syncArticlesWithDatabase } = useArticles();
  const [isArticleModalOpen, setIsArticleModalOpen] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);
  const [previewingArticle, setPreviewingArticle] = useState(null);
  const [articleFilterCat, setArticleFilterCat] = useState('Semua Kategori');
  const [articleSearchQuery, setArticleSearchQuery] = useState('');
  const [articleFilterStatus, setArticleFilterStatus] = useState('Semua');
  const [notificationMsg, setNotificationMsg] = useState('');

  // Filtered articles list for admin table
  const filteredArticles = useMemo(() => {
    return allArticles.filter(art => {
      const matchCat = articleFilterCat === 'Semua Kategori' || art.kategori === articleFilterCat;
      const matchStatus = articleFilterStatus === 'Semua' || art.status === articleFilterStatus;
      const query = articleSearchQuery.toLowerCase().trim();
      const matchSearch = !query ||
        art.judul.toLowerCase().includes(query) ||
        (art.ringkasan && art.ringkasan.toLowerCase().includes(query)) ||
        (art.wilayah && art.wilayah.toLowerCase().includes(query)) ||
        (art.penulis && art.penulis.toLowerCase().includes(query));
      return matchCat && matchStatus && matchSearch;
    });
  }, [allArticles, articleFilterCat, articleFilterStatus, articleSearchQuery]);

  const handleDeleteArticleItem = async (id, judul) => {
    if (window.confirm(`Hapus artikel "${judul}" dari ensiklopedia? File gambar terkait juga akan dibersihkan.`)) {
      await deleteArticle(id);
      setNotificationMsg(`🗑️ Artikel "${judul}" berhasil dihapus.`);
      setTimeout(() => setNotificationMsg(''), 4000);
    }
  };

  const handleOpenEditArticle = (art) => {
    setEditingArticle(art);
    setIsArticleModalOpen(true);
  };

  const handleOpenCreateArticle = () => {
    setEditingArticle(null);
    setIsArticleModalOpen(true);
  };

  const handleDeleteContrib = (id, judul) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus artikel kontributor "${judul}"?`)) {
      deleteContribution(id);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%' }}>
      {/* Admin Header Bar */}
      <div style={{
        backgroundColor: '#0f172a',
        color: '#ffffff',
        borderRadius: '16px',
        padding: '24px',
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.25)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div>
          <span style={{ fontSize: '11px', fontWeight: '800', color: '#f59e0b', textTransform: 'uppercase', letterSpacing: '1px' }}>
            👑 Halaman Administrasi Khusus (Authenticated Admin)
          </span>
          <h2 style={{ fontSize: '22px', fontWeight: '800', margin: '4px 0 0 0', color: '#ffffff' }}>
            Dashboard Manajemen Konten & Artikel Kontributor
          </h2>
          <p style={{ fontSize: '12.5px', color: '#94a3b8', margin: 0 }}>
            Kelola artikel kontributor (CRUD), buku referensi PDF per kategori, data statistik, dan repositori digital.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            onClick={() => onNavigatePublic && onNavigatePublic()}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: '1px solid #334155',
              backgroundColor: '#1e293b',
              color: '#ffffff',
              fontSize: '12.5px',
              fontWeight: '700',
              cursor: 'pointer'
            }}
          >
            🌐 Sisi Publik (Tanpa Akses Kelola)
          </button>
          <button
            onClick={logout}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: '1px solid #ef4444',
              backgroundColor: '#7f1d1d',
              color: '#ffffff',
              fontSize: '12.5px',
              fontWeight: '700',
              cursor: 'pointer'
            }}
          >
            🚪 Keluar Admin
          </button>
        </div>
      </div>

      {/* Admin Tab Switcher */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button
          onClick={() => setActiveAdminTab('contributor')}
          style={{
            padding: '10px 20px',
            borderRadius: '10px',
            fontSize: '13px',
            fontWeight: '800',
            border: activeAdminTab === 'contributor' ? '1px solid #d97706' : '1px solid #cbd5e1',
            backgroundColor: activeAdminTab === 'contributor' ? '#d97706' : '#ffffff',
            color: activeAdminTab === 'contributor' ? '#ffffff' : '#475569',
            cursor: 'pointer'
          }}
        >
          🌐 Kelola Artikel Kontributor (CRUD)
        </button>
        <button
          onClick={() => setActiveAdminTab('pdf')}
          style={{
            padding: '10px 20px',
            borderRadius: '10px',
            fontSize: '13px',
            fontWeight: '800',
            border: activeAdminTab === 'pdf' ? '1px solid #7c3aed' : '1px solid #cbd5e1',
            backgroundColor: activeAdminTab === 'pdf' ? '#7c3aed' : '#ffffff',
            color: activeAdminTab === 'pdf' ? '#ffffff' : '#475569',
            cursor: 'pointer'
          }}
        >
          📚 Kelola Buku Referensi PDF (CRUD)
        </button>
        <button
          onClick={() => setActiveAdminTab('articles')}
          style={{
            padding: '10px 20px',
            borderRadius: '10px',
            fontSize: '13px',
            fontWeight: '800',
            border: activeAdminTab === 'articles' ? '1px solid #1d4ed8' : '1px solid #cbd5e1',
            backgroundColor: activeAdminTab === 'articles' ? '#1d4ed8' : '#ffffff',
            color: activeAdminTab === 'articles' ? '#ffffff' : '#475569',
            cursor: 'pointer'
          }}
        >
          📝 Kelola Artikel Pengetahuan
        </button>
        <button
          onClick={() => setActiveAdminTab('visitors')}
          style={{
            padding: '10px 20px',
            borderRadius: '10px',
            fontSize: '13px',
            fontWeight: '800',
            border: activeAdminTab === 'visitors' ? '1px solid #059669' : '1px solid #cbd5e1',
            backgroundColor: activeAdminTab === 'visitors' ? '#059669' : '#ffffff',
            color: activeAdminTab === 'visitors' ? '#ffffff' : '#475569',
            cursor: 'pointer'
          }}
        >
          🌍 Statistik Pengunjung Global
        </button>
      </div>

      {/* Tab 0: Contributor Articles CRUD Table */}
      {activeAdminTab === 'contributor' && (
        <div style={{
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          padding: '24px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a', margin: 0 }}>
                🌐 Manajemen Full CRUD Artikel Portal Kontributor
              </h3>
              <span style={{ fontSize: '12.5px', color: '#64748b' }}>
                Total {contributorArticles.length} artikel terdaftar &bull; Hak Admin: Tambah, Sunting Isi/PDF, Hapus, & Moderasi Status
              </span>
            </div>

            <button
              onClick={() => {
                setEditingContribArticle(null);
                setIsContribModalOpen(true);
              }}
              style={{
                padding: '10px 18px',
                borderRadius: '8px',
                backgroundColor: '#d97706',
                color: '#ffffff',
                border: 'none',
                fontWeight: '800',
                fontSize: '13px',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(217, 119, 6, 0.25)'
              }}
            >
              ✍️ Tambah Artikel Kontributor Baru
            </button>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
              <thead>
                <tr style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                  <th style={{ padding: '10px' }}>Judul Artikel</th>
                  <th style={{ padding: '10px' }}>Penulis & Institusi</th>
                  <th style={{ padding: '10px' }}>Kategori</th>
                  <th style={{ padding: '10px' }}>Tanggal</th>
                  <th style={{ padding: '10px' }}>Status Moderasi</th>
                  <th style={{ padding: '10px' }}>Dokumen PDF</th>
                  <th style={{ padding: '10px', textAlign: 'center' }}>Aksi CRUD Admin</th>
                </tr>
              </thead>
              <tbody>
                {contributorArticles.map(art => (
                  <tr key={art.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '10px', fontWeight: '700', color: '#0f172a', maxWidth: '240px' }}>
                      {art.judul}
                    </td>
                    <td style={{ padding: '10px', color: '#475569' }}>
                      <div>{art.penulis}</div>
                      {art.institusi && <div style={{ fontSize: '11px', color: '#94a3b8' }}>{art.institusi}</div>}
                    </td>
                    <td style={{ padding: '10px' }}>
                      <span style={{ fontSize: '11px', fontWeight: '700', backgroundColor: '#fffbeb', color: '#b45309', padding: '2px 8px', borderRadius: '4px', border: '1px solid #fde68a' }}>
                        {art.kategori}
                      </span>
                    </td>
                    <td style={{ padding: '10px', color: '#64748b', fontSize: '12px' }}>
                      {art.tanggal}
                    </td>
                    <td style={{ padding: '10px' }}>
                      <select
                        value={art.status || 'Disetujui'}
                        onChange={(e) => updateContributionStatus(art.id, e.target.value)}
                        style={{ fontSize: '11.5px', padding: '4px 8px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', fontWeight: '700', outline: 'none' }}
                      >
                        <option value="Disetujui">✅ Disetujui</option>
                        <option value="Menunggu Persetujuan">⏳ Menunggu</option>
                        <option value="Ditolak">❌ Ditolak</option>
                      </select>
                    </td>
                    <td style={{ padding: '10px' }}>
                      {art.filePdf ? (
                        <button
                          onClick={() => handlePreviewPdf({ id: art.id, filePdf: art.filePdf, judul: art.judul })}
                          style={{ border: 'none', background: 'none', color: '#2563eb', cursor: 'pointer', fontWeight: '700', fontSize: '12px' }}
                        >
                          📄 Lihat PDF
                        </button>
                      ) : (
                        <span style={{ fontSize: '11px', color: '#94a3b8' }}>Tidak ada</span>
                      )}
                    </td>
                    <td style={{ padding: '10px', textAlign: 'center' }}>
                      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
                        <button
                          onClick={() => {
                            setEditingContribArticle(art);
                            setIsContribModalOpen(true);
                          }}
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
                          onClick={() => handleDeleteContrib(art.id, art.judul)}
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
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ContributorSubmissionModal
            isOpen={isContribModalOpen}
            onClose={() => {
              setIsContribModalOpen(false);
              setEditingContribArticle(null);
            }}
            editData={editingContribArticle}
          />
        </div>
      )}

      {/* Tab 1: PDF Books CRUD Widget */}
      {activeAdminTab === 'pdf' && (
        <PdfCategoryWidget
          categoryName="Semua"
          title="👑 Panel Kelola Buku Referensi & Dokumen PDF Per Kategori (Admin CRUD)"
        />
      )}

      {/* Tab 2: Articles Management Across All Categories (FULL CRUD) */}
      {activeAdminTab === 'articles' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>
          {/* Notification Banner */}
          {notificationMsg && (
            <div style={{
              backgroundColor: '#ecfdf5',
              border: '1.5px solid #a7f3d0',
              borderRadius: '12px',
              padding: '12px 18px',
              color: '#065f46',
              fontSize: '13.5px',
              fontWeight: '700',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <CheckCircle size={18} />
              <span>{notificationMsg}</span>
            </div>
          )}

          {/* Top Stat Overview Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px' }}>
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '14px',
              padding: '16px',
              border: '1.5px solid #e2e8f0',
              boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
            }}>
              <span style={{ fontSize: '11.5px', fontWeight: '800', color: '#64748b', textTransform: 'uppercase' }}>
                Total Artikel Terkelola
              </span>
              <div style={{ fontSize: '26px', fontWeight: '900', color: '#0f172a', marginTop: '4px' }}>
                {allArticles.length}
              </div>
              <span style={{ fontSize: '11px', color: '#10b981', fontWeight: '700' }}>
                Semua Kategori Aktif
              </span>
            </div>

            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '14px',
              padding: '16px',
              border: '1.5px solid #e2e8f0',
              boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
            }}>
              <span style={{ fontSize: '11.5px', fontWeight: '800', color: '#64748b', textTransform: 'uppercase' }}>
                Dipublikasikan
              </span>
              <div style={{ fontSize: '26px', fontWeight: '900', color: '#047857', marginTop: '4px' }}>
                {allArticles.filter(a => a.status === 'Dipublikasi').length}
              </div>
              <span style={{ fontSize: '11px', color: '#059669', fontWeight: '700' }}>
                Tampil di Portal Publik
              </span>
            </div>

            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '14px',
              padding: '16px',
              border: '1.5px solid #e2e8f0',
              boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
            }}>
              <span style={{ fontSize: '11.5px', fontWeight: '800', color: '#64748b', textTransform: 'uppercase' }}>
                Draf / Moderasi
              </span>
              <div style={{ fontSize: '26px', fontWeight: '900', color: '#b45309', marginTop: '4px' }}>
                {allArticles.filter(a => a.status === 'Draf').length}
              </div>
              <span style={{ fontSize: '11px', color: '#d97706', fontWeight: '700' }}>
                Khusus Akses Admin
              </span>
            </div>

            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '14px',
              padding: '16px',
              border: '1.5px solid #e2e8f0',
              boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
            }}>
              <span style={{ fontSize: '11.5px', fontWeight: '800', color: '#64748b', textTransform: 'uppercase' }}>
                Jumlah Kategori
              </span>
              <div style={{ fontSize: '26px', fontWeight: '900', color: '#7c3aed', marginTop: '4px' }}>
                {ARTICLE_CATEGORIES.length - 1}
              </div>
              <span style={{ fontSize: '11px', color: '#7c3aed', fontWeight: '700' }}>
                Sejarah, Kuliner, Wisata, dll.
              </span>
            </div>
          </div>

          {/* Action & Filter Toolbar */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            padding: '18px 20px',
            border: '1.5px solid #e2e8f0',
            boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a', margin: 0 }}>
                    📝 Manajemen CRUD Artikel di Seluruh Kategori
                  </h3>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: '700',
                    color: isArticlesDbConnected ? '#15803d' : '#854d0e',
                    backgroundColor: isArticlesDbConnected ? '#dcfce7' : '#fef9c3',
                    border: `1px solid ${isArticlesDbConnected ? '#86efac' : '#fde047'}`,
                    padding: '3px 10px',
                    borderRadius: '20px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}>
                    <span style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      backgroundColor: isArticlesDbConnected ? '#22c55e' : '#eab308'
                    }} />
                    {isArticlesDbConnected ? `Database MySQL (artikel_pengetahuan): ${allArticles.length} Artikel` : `Sinkronisasi Lokal (${allArticles.length} Artikel)`}
                  </span>
                </div>
                <span style={{ fontSize: '12px', color: '#64748b' }}>
                  Tambah artikel baru, unggah foto/gambar dari perangkat, edit konten, atau hapus artikel (tersinkron live ke tabel artikel_pengetahuan MySQL).
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  type="button"
                  onClick={syncArticlesWithDatabase}
                  title="Sinkronkan Ulang dengan Database MySQL"
                  style={{
                    padding: '10px 14px',
                    borderRadius: '10px',
                    border: '1px solid #cbd5e1',
                    backgroundColor: '#ffffff',
                    color: '#334155',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  🔄 Refresh DB
                </button>
                <button
                  type="button"
                  onClick={handleOpenCreateArticle}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '10px',
                    border: 'none',
                    backgroundColor: '#1d4ed8',
                    color: '#ffffff',
                    fontWeight: '800',
                    fontSize: '13px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    boxShadow: '0 4px 14px rgba(29, 78, 216, 0.25)'
                  }}
                >
                  <Plus size={16} /> Tambah Artikel Baru
                </button>

                <button
                  type="button"
                  title="Kembalikan ke data bawaan awal"
                  onClick={() => {
                    if (window.confirm('Reset data artikel ke kondisi default ensiklopedia? Semua artikel kustom akan dihapus.')) {
                      resetToDefault();
                    }
                  }}
                  style={{
                    padding: '10px 14px',
                    borderRadius: '10px',
                    border: '1px solid #cbd5e1',
                    backgroundColor: '#f8fafc',
                    color: '#64748b',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <RotateCcw size={14} /> Reset
                </button>
              </div>
            </div>

            {/* Filter Row: Search, Category Select, Status Select */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
              {/* Search Box */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: '#f8fafc',
                border: '1.5px solid #cbd5e1',
                borderRadius: '10px',
                padding: '4px 12px',
                flex: '1 1 240px'
              }}>
                <Search size={16} style={{ color: '#94a3b8', marginRight: '8px' }} />
                <input
                  type="text"
                  placeholder="Cari judul artikel, penulis, atau wilayah..."
                  value={articleSearchQuery}
                  onChange={(e) => setArticleSearchQuery(e.target.value)}
                  style={{
                    border: 'none',
                    backgroundColor: 'transparent',
                    outline: 'none',
                    fontSize: '13px',
                    width: '100%',
                    padding: '6px 0'
                  }}
                />
              </div>

              {/* Category Filter */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '12px', fontWeight: '700', color: '#475569' }}>Kategori:</span>
                <select
                  value={articleFilterCat}
                  onChange={(e) => setArticleFilterCat(e.target.value)}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '10px',
                    border: '1.5px solid #cbd5e1',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    backgroundColor: '#ffffff',
                    outline: 'none'
                  }}
                >
                  {ARTICLE_CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Status Filter */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '12px', fontWeight: '700', color: '#475569' }}>Status:</span>
                <select
                  value={articleFilterStatus}
                  onChange={(e) => setArticleFilterStatus(e.target.value)}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '10px',
                    border: '1.5px solid #cbd5e1',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    backgroundColor: '#ffffff',
                    outline: 'none'
                  }}
                >
                  <option value="Semua">Semua Status</option>
                  <option value="Dipublikasi">Dipublikasi</option>
                  <option value="Draf">Draf</option>
                </select>
              </div>
            </div>
          </div>

          {/* Articles Table Card */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            padding: '20px',
            border: '1.5px solid #e2e8f0',
            boxShadow: '0 4px 16px rgba(0,0,0,0.03)',
            overflow: 'hidden'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <span style={{ fontSize: '13px', fontWeight: '800', color: '#0f172a' }}>
                Menampilkan {filteredArticles.length} artikel
              </span>
              {(articleSearchQuery || articleFilterCat !== 'Semua Kategori' || articleFilterStatus !== 'Semua') && (
                <button
                  onClick={() => {
                    setArticleSearchQuery('');
                    setArticleFilterCat('Semua Kategori');
                    setArticleFilterStatus('Semua');
                  }}
                  style={{
                    fontSize: '12px',
                    color: '#d97706',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: '700'
                  }}
                >
                  Reset Filter
                </button>
              )}
            </div>

            {filteredArticles.length === 0 ? (
              <div style={{
                padding: '48px 24px',
                textAlign: 'center',
                backgroundColor: '#f8fafc',
                borderRadius: '12px',
                border: '1px dashed #cbd5e1'
              }}>
                <FileText size={42} style={{ color: '#94a3b8', margin: '0 auto 12px auto' }} />
                <h4 style={{ margin: '0 0 6px 0', fontSize: '15px', fontWeight: '800', color: '#1e293b' }}>
                  Tidak ada artikel yang sesuai kriteria pencarian
                </h4>
                <p style={{ margin: 0, fontSize: '12.5px', color: '#64748b' }}>
                  Coba ubah kata kunci pencarian atau ganti filter kategori, atau tambahkan artikel baru.
                </p>
                <button
                  onClick={handleOpenCreateArticle}
                  style={{
                    marginTop: '16px',
                    padding: '8px 18px',
                    borderRadius: '8px',
                    backgroundColor: '#1d4ed8',
                    color: '#ffffff',
                    border: 'none',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                >
                  ➕ Tambah Artikel Sekarang
                </button>
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                      <th style={{ padding: '12px 10px', width: '70px' }}>🖼️ Foto</th>
                      <th style={{ padding: '12px 10px' }}>📰 Judul & Ringkasan</th>
                      <th style={{ padding: '12px 10px', width: '150px' }}>🏷️ Kategori</th>
                      <th style={{ padding: '12px 10px', width: '140px' }}>📍 Wilayah</th>
                      <th style={{ padding: '12px 10px', width: '110px' }}>📊 Status</th>
                      <th style={{ padding: '12px 10px', width: '220px', textAlign: 'center' }}>⚡ Aksi CRUD</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredArticles.map(art => (
                      <tr key={art.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        {/* Thumbnail Foto */}
                        <td style={{ padding: '10px' }}>
                          <ArticleImage
                            src={art.gambar}
                            alt={art.judul}
                            style={{
                              width: '56px',
                              height: '42px',
                              objectFit: 'cover',
                              borderRadius: '8px',
                              border: '1px solid #cbd5e1'
                            }}
                          />
                        </td>

                        {/* Judul & Excerpt */}
                        <td style={{ padding: '10px' }}>
                          <div style={{ fontWeight: '800', color: '#0f172a', fontSize: '13.5px', marginBottom: '3px' }}>
                            {art.judul}
                          </div>
                          <div style={{
                            fontSize: '11.5px',
                            color: '#64748b',
                            display: '-webkit-box',
                            WebkitLineClamp: 1,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden'
                          }}>
                            {art.ringkasan || art.konten}
                          </div>
                          {art.penulis && (
                            <div style={{ fontSize: '10.5px', color: '#94a3b8', marginTop: '2px' }}>
                              ✍️ {art.penulis} {art.tanggal && `• ${art.tanggal}`}
                            </div>
                          )}
                        </td>

                        {/* Kategori Badge */}
                        <td style={{ padding: '10px' }}>
                          <span style={{
                            fontSize: '11px',
                            fontWeight: '800',
                            backgroundColor: '#fffbeb',
                            color: '#b45309',
                            border: '1px solid #fde68a',
                            padding: '3px 8px',
                            borderRadius: '6px',
                            display: 'inline-block'
                          }}>
                            {art.kategori}
                          </span>
                        </td>

                        {/* Wilayah */}
                        <td style={{ padding: '10px', color: '#475569', fontSize: '12px' }}>
                          {art.wilayah || 'Lampung'}
                        </td>

                        {/* Status */}
                        <td style={{ padding: '10px' }}>
                          <span style={{
                            fontSize: '11px',
                            fontWeight: '800',
                            padding: '3px 8px',
                            borderRadius: '6px',
                            backgroundColor: art.status === 'Dipublikasi' ? '#ecfdf5' : '#fef3c7',
                            color: art.status === 'Dipublikasi' ? '#047857' : '#b45309',
                            border: '1px solid',
                            borderColor: art.status === 'Dipublikasi' ? '#a7f3d0' : '#fde68a',
                            display: 'inline-block'
                          }}>
                            {art.status}
                          </span>
                        </td>

                        {/* Action Buttons with Prominent CRUD Icons */}
                        <td style={{ padding: '10px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', flexWrap: 'wrap' }}>
                            {/* Read / View Detail */}
                            <button
                              type="button"
                              title="Lihat Detail Artikel Lengkap"
                              onClick={() => setPreviewingArticle(art)}
                              style={{
                                padding: '6px 10px',
                                borderRadius: '7px',
                                border: '1px solid #bae6fd',
                                backgroundColor: '#f0f9ff',
                                color: '#0369a1',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '5px',
                                fontSize: '11.5px',
                                fontWeight: '800',
                                transition: 'all 0.15s ease'
                              }}
                              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#e0f2fe'; }}
                              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#f0f9ff'; }}
                            >
                              <Eye size={13} />
                              <span>Lihat</span>
                            </button>

                            {/* Edit Article */}
                            <button
                              type="button"
                              title="Edit / Perbarui Data & Foto Artikel"
                              onClick={() => handleOpenEditArticle(art)}
                              style={{
                                padding: '6px 10px',
                                borderRadius: '7px',
                                border: '1px solid #fed7aa',
                                backgroundColor: '#fff7ed',
                                color: '#c2410c',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '5px',
                                fontSize: '11.5px',
                                fontWeight: '800',
                                transition: 'all 0.15s ease'
                              }}
                              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#ffedd5'; }}
                              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#fff7ed'; }}
                            >
                              <Edit2 size={13} />
                              <span>Edit</span>
                            </button>

                            {/* Delete Article */}
                            <button
                              type="button"
                              title="Hapus Artikel Permanen"
                              onClick={() => handleDeleteArticleItem(art.id, art.judul)}
                              style={{
                                padding: '6px 10px',
                                borderRadius: '7px',
                                border: '1px solid #fecaca',
                                backgroundColor: '#fef2f2',
                                color: '#dc2626',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '5px',
                                fontSize: '11.5px',
                                fontWeight: '800',
                                transition: 'all 0.15s ease'
                              }}
                              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#fee2e2'; }}
                              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#fef2f2'; }}
                            >
                              <Trash2 size={13} />
                              <span>Hapus</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 3: Global Country Visitor Statistics */}
      {activeAdminTab === 'visitors' && (
        <div style={{ width: '100%', marginTop: '4px' }}>
          <CountryVisitorCounter variant="full" />
        </div>
      )}

      {/* Article CRUD Modal with Image Upload */}
      <ArticleEditorModal
        isOpen={isArticleModalOpen}
        onClose={() => setIsArticleModalOpen(false)}
        editData={editingArticle}
        defaultCategory={articleFilterCat !== 'Semua Kategori' ? articleFilterCat : 'Sejarah'}
        onSuccess={() => {
          setNotificationMsg(editingArticle ? '🎉 Artikel berhasil diperbarui!' : '🎉 Artikel baru berhasil dipublikasikan!');
          setTimeout(() => setNotificationMsg(''), 4000);
        }}
      />

      {/* Article Detail Reader Modal with CRUD action icons */}
      <ArticleDetailModal
        isOpen={!!previewingArticle}
        onClose={() => setPreviewingArticle(null)}
        article={previewingArticle}
        onEdit={handleOpenEditArticle}
        onDelete={handleDeleteArticleItem}
      />
    </div>
  );
};

export default AdminDashboardView;

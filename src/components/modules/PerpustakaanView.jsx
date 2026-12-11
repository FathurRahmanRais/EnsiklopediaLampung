import React, { useState, useEffect, useMemo } from 'react';
import { createPortal } from 'react-dom';
import useAdminAuth from '@/features/hooks/useAdminAuth';
import usePdfBooks from '@/features/hooks/usePdfBooks';
import { Download, Search } from 'lucide-react';
import { handleDownloadPdf, handlePreviewPdf, resolvePdfPreviewUrl } from '@/utils/pdfStorage';
import tapisCategoryBg from '@/assets/image/tapis_category_bg.png';
import SigerIcon from '@/components/common/SigerIcon';

// Helper to convert size string (e.g. '3.5 MB', '850 KB') to numeric KB for sorting
const parseSizeInKB = (sizeStr) => {
  if (!sizeStr) return 0;
  const str = String(sizeStr).trim().toUpperCase();
  const num = parseFloat(str.replace(/[^\d.]/g, '')) || 0;
  if (str.includes('GB')) return num * 1024 * 1024;
  if (str.includes('MB')) return num * 1024;
  return num;
};


const PerpustakaanView = () => {
  const { isAdmin } = useAdminAuth();
  const { books, addBook, updateBook, deleteBook, syncWithDatabase, isDbConnected, pendingCount, loading } = usePdfBooks();

  const [filterKat, setFilterKat] = useState('Semua');
  const [sortBy, setSortBy] = useState('default');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [previewInfo, setPreviewInfo] = useState({ url: '', source: '', loading: false });

  useEffect(() => {
    let cancelled = false;
    let createdBlobUrl = null;

    if (!selectedDoc) {
      setPreviewInfo({ url: '', source: '', loading: false });
      return;
    }

    setPreviewInfo({ url: '', source: '', loading: true });
    resolvePdfPreviewUrl(selectedDoc)
      .then((res) => {
        if (cancelled) {
          if (res?.isObjectUrl && res?.url?.startsWith('blob:')) {
            URL.revokeObjectURL(res.url);
          }
          return;
        }
        if (res?.isObjectUrl && res?.url?.startsWith('blob:')) {
          createdBlobUrl = res.url;
        }
        setPreviewInfo({ url: res?.url || '', source: res?.source || '', loading: false });
      })
      .catch(() => {
        if (!cancelled) setPreviewInfo({ url: '', source: '', loading: false });
      });

    return () => {
      cancelled = true;
      if (createdBlobUrl) {
        URL.revokeObjectURL(createdBlobUrl);
      }
    };
  }, [selectedDoc]);

  // Form & CRUD Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [feedbackType, setFeedbackType] = useState('success');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState('');
  const [selectedFileObject, setSelectedFileObject] = useState(null);
  const fileInputRef = React.useRef(null);

  const [formData, setFormData] = useState({
    judul: '',
    penulis: '',
    tahun: new Date().getFullYear(),
    kategori: 'Sejarah & Peninggalan',
    penerbit: '',
    ukuran: '3.5 MB',
    filePdf: '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf',
    ringkasan: ''
  });

  const categories = [
    'Semua',
    'Sejarah & Peninggalan',
    'Tentang Lampung',
    'Bahasa & Sastra',
    'Peribahasa, Pantun & Bahasa Gaul',
    'Tokoh',
    'Seni & Tradisi',
    'Kuliner Tradisional',
    'Kudapan Kue dan Minuman Khas Lampung',
    'Wilayah Administratif',
    'Wisata & Geowisata',
    'Alam & Lingkungan',
    'Kelahiran, Perkawinan & Kematian',
    'Flora & Fauna',
    'Warisan & Cagar Budaya',
    'Oleh-Oleh Khas',
    'Pendidikan & Sains',
    'Lampung Masa Depan',
    'Ekonomi & PDRB'
  ];

  const processedDocs = useMemo(() => {
    return books
      .filter(doc => {
        // 1. Kategori Filter
        if (filterKat !== 'Semua') {
          const normDoc = (doc.kategori || '').toLowerCase().replace(/&/g, 'dan').replace(/[^a-z0-9\s]/g, '').trim();
          const normFilter = filterKat.toLowerCase().replace(/&/g, 'dan').replace(/[^a-z0-9\s]/g, '').trim();
          const isBahasaMatch = (normFilter.includes('bahasa') && (normDoc.includes('bahasa') || normDoc.includes('kamus') || normDoc.includes('sastra') || normDoc.includes('aksara')));
          if (normDoc !== normFilter && !normDoc.includes(normFilter) && !normFilter.includes(normDoc) && !isBahasaMatch) {
            return false;
          }
        }
        // 2. Pencarian
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchJudul = (doc.judul || '').toLowerCase().includes(q);
          const matchPenulis = (doc.penulis || '').toLowerCase().includes(q);
          const matchPenerbit = (doc.penerbit || '').toLowerCase().includes(q);
          const matchKategori = (doc.kategori || '').toLowerCase().includes(q);
          const matchRingkasan = (doc.ringkasan || '').toLowerCase().includes(q);
          if (!matchJudul && !matchPenulis && !matchPenerbit && !matchKategori && !matchRingkasan) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case 'tahun-desc': {
            const tA = parseInt(a.tahun, 10) || 0;
            const tB = parseInt(b.tahun, 10) || 0;
            if (tB !== tA) return tB - tA;
            return String(b.id || '').localeCompare(String(a.id || ''));
          }
          case 'tahun-asc': {
            const tA = parseInt(a.tahun, 10) || 0;
            const tB = parseInt(b.tahun, 10) || 0;
            if (tA !== tB) return tA - tB;
            return String(a.id || '').localeCompare(String(b.id || ''));
          }
          case 'judul-asc':
            return (a.judul || '').localeCompare(b.judul || '', 'id', { numeric: true, sensitivity: 'base' });
          case 'judul-desc':
            return (b.judul || '').localeCompare(a.judul || '', 'id', { numeric: true, sensitivity: 'base' });
          case 'penulis-asc':
            return (a.penulis || '').localeCompare(b.penulis || '', 'id', { numeric: true, sensitivity: 'base' });
          case 'penulis-desc':
            return (b.penulis || '').localeCompare(a.penulis || '', 'id', { numeric: true, sensitivity: 'base' });
          case 'ukuran-desc':
            return parseSizeInKB(b.ukuran) - parseSizeInKB(a.ukuran);
          case 'ukuran-asc':
            return parseSizeInKB(a.ukuran) - parseSizeInKB(b.ukuran);
          default:
            return 0;
        }
      });
  }, [books, filterKat, searchQuery, sortBy]);

  const handleDownload = (doc) => {
    handleDownloadPdf(doc);
  };

  const handleOpenAdd = () => {
    setFormData({
      judul: '',
      penulis: '',
      tahun: new Date().getFullYear(),
      kategori: filterKat !== 'Semua' ? filterKat : 'Sejarah & Peninggalan',
      penerbit: 'Pustaka Lampung Press',
      ukuran: '3.5 MB',
      filePdf: '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf',
      ringkasan: ''
    });
    setSelectedFileName('');
    setSelectedFileObject(null);
    setEditingBook(null);
    setShowAddModal(true);
  };

  const handleOpenEdit = (doc) => {
    setEditingBook(doc);
    setFormData({
      judul: doc.judul,
      penulis: doc.penulis,
      tahun: doc.tahun,
      kategori: doc.kategori,
      penerbit: doc.penerbit,
      ukuran: doc.ukuran,
      filePdf: doc.filePdf,
      ringkasan: doc.ringkasan
    });
    setSelectedFileName('');
    setSelectedFileObject(null);
    setShowAddModal(true);
  };

  const handlePdfFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      alert('Mohon pilih file berformat PDF (.pdf)');
      return;
    }

    setSelectedFileObject(file);

    const sizeInMB = file.size / (1024 * 1024);
    const sizeString = sizeInMB >= 1 ? `${sizeInMB.toFixed(1)} MB` : `${Math.max(1, Math.round(file.size / 1024))} KB`;
    setSelectedFileName(file.name);

    setFormData(prev => {
      let newTitle = prev.judul;
      if (!newTitle.trim()) {
        newTitle = file.name.replace(/\.pdf$/i, '').replace(/[-_]/g, ' ');
        newTitle = newTitle.replace(/\b\w/g, c => c.toUpperCase());
      }
      return {
        ...prev,
        judul: newTitle,
        ukuran: sizeString
      };
    });
  };

  const showToast = (msg, type = 'success') => {
    setFeedbackType(type);
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(''), 5500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.judul.trim() || !formData.ringkasan.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const result = editingBook
        ? await updateBook(editingBook.id, formData, selectedFileObject)
        : await addBook(formData, selectedFileObject);

      if (!result || !result.success) {
        showToast(`❌ Gagal menyimpan buku: ${result?.error || 'Terjadi kesalahan saat mengunggah PDF.'}`, 'error');
        return;
      }

      if (result.syncedToDb) {
        showToast(
          editingBook
            ? '✅ Buku referensi PDF berhasil diperbarui di database MySQL & server!'
            : '✅ Buku referensi PDF baru berhasil diunggah dan tersimpan ke database MySQL!',
          'success'
        );
      } else {
        showToast(
          `⚠️ Database MySQL sedang tidak terhubung (${result.error || 'offline'}). Buku disimpan sementara di browser dan akan otomatis disinkronkan saat database aktif.`,
          'warning'
        );
      }

      setShowAddModal(false);
      setSelectedFileName('');
      setSelectedFileObject(null);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id, judul) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus buku referensi "${judul}"?`)) {
      const result = await deleteBook(id);
      if (result?.syncedToDb) {
        showToast('🗑️ Buku referensi PDF telah dihapus dari database MySQL dan repositori.', 'success');
      } else {
        showToast('⚠️ Buku dihapus dari tampilan lokal dan dijadwalkan untuk dihapus di MySQL saat database terhubung.', 'warning');
      }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%' }}>
      {/* Banner */}
      <div style={{
        backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.90) 0%, rgba(180, 83, 9, 0.88) 100%), url(${tapisCategoryBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderRadius: '16px',
        padding: '28px 32px',
        border: '1.5px solid #fde68a',
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.14)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '20px',
        color: '#ffffff'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: '1 1 500px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '11px', fontWeight: '800', color: '#fef08a', textTransform: 'uppercase', letterSpacing: '1px', backgroundColor: 'rgba(255, 255, 255, 0.15)', padding: '4px 12px', borderRadius: '4px', border: '1px solid rgba(254, 240, 138, 0.4)', backdropFilter: 'blur(4px)' }}>
              Ensiklopedia Perpustakaan Digital
            </span>
            {/* Tampilan Status Database & Tombol Sinkronisasi Khusus Admin */}
            {isAdmin ? (
              <>
                <span style={{
                  fontSize: '11px',
                  fontWeight: '700',
                  color: isDbConnected ? '#86efac' : '#fde047',
                  backgroundColor: isDbConnected ? 'rgba(34, 197, 94, 0.2)' : 'rgba(234, 179, 8, 0.2)',
                  border: `1px solid ${isDbConnected ? 'rgba(74, 222, 128, 0.4)' : 'rgba(250, 204, 21, 0.4)'}`,
                  padding: '4px 10px',
                  borderRadius: '20px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}>
                  <span style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    backgroundColor: isDbConnected ? '#22c55e' : '#eab308',
                    display: 'inline-block'
                  }} />
                  {isDbConnected
                    ? `Database MySQL Terhubung (${books.length} Buku)`
                    : `Mode Lokal / DB Offline (${books.length} Buku${pendingCount > 0 ? ` • ${pendingCount} Menunggu Sinkron` : ''})`}
                </span>
                <button
                  onClick={syncWithDatabase}
                  disabled={loading}
                  title="Sinkronkan Ulang dengan Database MySQL"
                  style={{
                    background: 'rgba(255,255,255,0.12)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    color: '#ffffff',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    cursor: loading ? 'wait' : 'pointer',
                    fontSize: '11px',
                    fontWeight: '700',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    opacity: loading ? 0.7 : 1
                  }}
                >
                  {loading ? '⏳ Menyinkronkan...' : '🔄 Refresh DB'}
                </button>
              </>
            ) : (
              <span style={{
                fontSize: '11px',
                fontWeight: '600',
                color: '#fef08a',
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                border: '1px solid rgba(254, 240, 138, 0.3)',
                padding: '4px 12px',
                borderRadius: '20px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px'
              }}>
                📚 {books.length} Koleksi Pustaka Terbuka
              </span>
            )}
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
              Koleksi Buku Referensi & Dokumen PDF Per Kategori
            </h2>
          </div>

          <div style={{
            width: '100%',
            height: '2px',
            background: 'linear-gradient(90deg, rgba(254, 240, 138, 0.8) 0%, rgba(217, 119, 6, 0.6) 50%, rgba(254, 240, 138, 0.1) 100%)',
            borderRadius: '2px',
            margin: '2px 0 6px 0'
          }} />

          <p style={{ fontSize: '13.5px', color: '#f1f5f9', margin: 0, maxWidth: '850px', lineHeight: 1.6, textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}>
            Seluruh publikasi ilmiah, kamus bahasa, modul kebudayaan, jurnal riset, dan laporan statistik Lampung dapat diakses dan diunduh secara bebas oleh publik. {isAdmin ? 'Sebagai Admin, Anda dapat menambah, mengedit, dan menghapus dokumen PDF.' : ''}
          </p>
        </div>

        {/* Admin CRUD Action: Add PDF Book Button */}
        {isAdmin && (
          <button
            onClick={handleOpenAdd}
            style={{
              padding: '11px 20px',
              borderRadius: '8px',
              backgroundColor: '#b45309',
              color: '#ffffff',
              border: '1px solid #fde68a',
              fontWeight: '800',
              fontSize: '13px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              boxShadow: '0 4px 14px rgba(180, 83, 9, 0.35)',
              transition: 'all 0.2s ease'
            }}
          >
            <span>+ Tambah Buku PDF (Admin)</span>
          </button>
        )}
      </div>

      {/* Feedback Toast Message */}
      {feedbackMsg && (
        <div style={{
          padding: '12px 16px',
          borderRadius: '10px',
          backgroundColor: feedbackType === 'error' ? '#fef2f2' : feedbackType === 'warning' ? '#fffbeb' : '#ecfdf5',
          border: `1px solid ${feedbackType === 'error' ? '#fecaca' : feedbackType === 'warning' ? '#fde68a' : '#a7f3d0'}`,
          color: feedbackType === 'error' ? '#b91c1c' : feedbackType === 'warning' ? '#92400e' : '#047857',
          fontSize: '13px',
          fontWeight: '700'
        }}>
          {feedbackMsg}
        </div>
      )}

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '6px' }}>
        {categories.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => setFilterKat(cat)}
            style={{
              padding: '8px 16px',
              borderRadius: '24px',
              fontSize: '12px',
              fontWeight: '700',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              border: filterKat === cat ? '1px solid #7c3aed' : '1px solid #e2e8f0',
              backgroundColor: filterKat === cat ? '#7c3aed' : '#ffffff',
              color: filterKat === cat ? '#ffffff' : '#475569',
              boxShadow: filterKat === cat ? '0 4px 12px rgba(124, 58, 237, 0.2)' : '0 2px 4px rgba(0,0,0,0.02)'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Toolbar Sortir & Pencarian Dokumen PDF */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '14px',
        border: '1.5px solid #ede9fe',
        padding: '16px 20px',
        boxShadow: '0 4px 16px rgba(124, 58, 237, 0.05)',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px'
      }}>
        {/* Baris 1: Pencarian & Dropdown Sortir */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          {/* Kolom Pencarian */}
          <div style={{
            position: 'relative',
            flex: '1 1 280px',
            maxWidth: '460px'
          }}>
            <Search
              size={17}
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#8b5cf6',
                pointerEvents: 'none'
              }}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari judul buku, penulis, penerbit..."
              style={{
                width: '100%',
                padding: '9px 36px 9px 38px',
                borderRadius: '10px',
                border: '1.5px solid #ddd6fe',
                backgroundColor: '#faf5ff',
                fontSize: '13px',
                color: '#1e293b',
                outline: 'none',
                transition: 'all 0.2s ease',
                boxSizing: 'border-box'
              }}
              onFocus={(e) => {
                e.target.style.borderColor = '#7c3aed';
                e.target.style.backgroundColor = '#ffffff';
                e.target.style.boxShadow = '0 0 0 3px rgba(124, 58, 237, 0.12)';
              }}
              onBlur={(e) => {
                e.target.style.borderColor = '#ddd6fe';
                e.target.style.backgroundColor = '#faf5ff';
                e.target.style.boxShadow = 'none';
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{
                  position: 'absolute',
                  right: '10px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: '#94a3b8',
                  cursor: 'pointer',
                  fontSize: '14px',
                  padding: '2px 6px',
                  borderRadius: '4px'
                }}
                title="Hapus kata kunci pencarian"
              >
                ✕
              </button>
            )}
          </div>

          {/* Kolom Sortir Dropdown */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            flexWrap: 'wrap'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '13px', fontWeight: '800', color: '#6d28d9', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#6d28d9" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m3 16 4 4 4-4"/>
                  <path d="M7 20V4"/>
                  <path d="m21 8-4-4-4 4"/>
                  <path d="M17 4v16"/>
                </svg>
                Sortir:
              </span>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                padding: '9px 14px',
                borderRadius: '10px',
                border: '1.5px solid #7c3aed',
                backgroundColor: '#ffffff',
                color: '#4c1d95',
                fontSize: '13px',
                fontWeight: '700',
                cursor: 'pointer',
                outline: 'none',
                boxShadow: '0 2px 8px rgba(124, 58, 237, 0.08)',
                transition: 'all 0.15s ease'
              }}
            >
              <option value="default">✨ Urutan Bawaan</option>
              <option value="tahun-desc">📅 Tahun Terbit (Terbaru → Terlama)</option>
              <option value="tahun-asc">⏳ Tahun Terbit (Terlama → Terbaru)</option>
              <option value="judul-asc">🔤 Judul Buku (A - Z / 0 - 9)</option>
              <option value="judul-desc">🔠 Judul Buku (Z - A / 9 - 0)</option>
              <option value="penulis-asc">✍️ Nama Penulis (A → Z)</option>
              <option value="penulis-desc">✍️ Nama Penulis (Z → A)</option>
              <option value="ukuran-desc">💾 Ukuran File (Terbesar → Terkecil)</option>
              <option value="ukuran-asc">📁 Ukuran File (Terkecil → Terbesar)</option>
            </select>
          </div>
        </div>

        {/* Baris 2: Sortir Cepat (Pill Buttons) & Status Jumlah */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '10px',
          paddingTop: '10px',
          borderTop: '1px solid #f1f5f9'
        }}>
          {/* Quick Sort Pills */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '11.5px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Sortir Cepat:
            </span>
            {[
              { id: 'default', label: '✨ Bawaan' },
              { id: 'tahun-desc', label: '📅 Tahun Terbaru' },
              { id: 'tahun-asc', label: '⏳ Terlama' },
              { id: 'judul-asc', label: '🔤 Judul (A-Z)' },
              { id: 'judul-desc', label: '🔠 Judul (Z-A)' },
              { id: 'penulis-asc', label: '✍️ Penulis' },
              { id: 'ukuran-desc', label: '💾 File Terbesar' }
            ].map(pill => {
              const isActive = sortBy === pill.id;
              return (
                <button
                  key={pill.id}
                  onClick={() => setSortBy(pill.id)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '6px',
                    fontSize: '11.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    border: isActive ? '1px solid #7c3aed' : '1px solid #e2e8f0',
                    backgroundColor: isActive ? '#f5f3ff' : '#ffffff',
                    color: isActive ? '#6d28d9' : '#64748b',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          {/* Status Hasil & Tombol Reset */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '12.5px', fontWeight: '700', color: '#64748b' }}>
              Menampilkan <strong style={{ color: '#6d28d9' }}>{processedDocs.length}</strong> dari {books.length} buku
            </span>

            {(filterKat !== 'Semua' || searchQuery || sortBy !== 'default') && (
              <button
                onClick={() => {
                  setFilterKat('Semua');
                  setSearchQuery('');
                  setSortBy('default');
                }}
                style={{
                  padding: '4px 10px',
                  borderRadius: '6px',
                  fontSize: '11.5px',
                  fontWeight: '700',
                  color: '#dc2626',
                  backgroundColor: '#fef2f2',
                  border: '1px solid #fecaca',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
                title="Reset semua filter dan sortir"
              >
                <span>✕</span> Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Document Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '20px' }}>
        {processedDocs.length > 0 ? (
          processedDocs.map(doc => (
            <div
              key={doc.id}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '14px',
                border: '1px solid #e2e8f0',
                padding: '20px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                justifyContent: 'space-between'
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '10px', fontWeight: '800', color: '#7c3aed', backgroundColor: '#f5f3ff', padding: '2px 8px', borderRadius: '4px', border: '1px solid #ddd6fe' }}>
                    {doc.kategori}
                  </span>
                  <span style={{ fontSize: '11px', color: '#64748b', fontWeight: '700' }}>
                    {doc.ukuran} &bull; {doc.tahun}
                  </span>
                </div>

                <h3 style={{ fontSize: '15.5px', fontWeight: '800', color: '#0f172a', margin: 0, lineHeight: 1.4 }}>
                  📖 {doc.judul}
                </h3>

                <div style={{ fontSize: '12px', color: '#475569', fontWeight: '600' }}>
                  Penulis: {doc.penulis} ({doc.penerbit})
                </div>

                <p style={{ fontSize: '12.5px', color: '#64748b', lineHeight: 1.5, margin: 0, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {doc.ringkasan}
                </p>
              </div>

              {/* Public Download & Admin CRUD Controls */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px', borderTop: '1px solid #f1f5f9', paddingTop: '12px' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => setSelectedDoc(doc)}
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      borderRadius: '8px',
                      border: '1px solid #7c3aed',
                      backgroundColor: '#f5f3ff',
                      color: '#6d28d9',
                      fontSize: '12px',
                      fontWeight: '700',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '4px'
                    }}
                  >
                    <span>👁️</span> Pratinjau
                  </button>

                  <button
                    onClick={() => handleDownload(doc)}
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      borderRadius: '8px',
                      border: 'none',
                      backgroundColor: '#059669',
                      color: '#ffffff',
                      fontSize: '12px',
                      fontWeight: '700',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '5px',
                      boxShadow: '0 2px 6px rgba(5, 150, 105, 0.25)'
                    }}
                  >
                    <Download size={14} style={{ color: '#ffffff' }} /> Unduh PDF
                  </button>
                </div>

                {/* Admin-Only Edit & Delete buttons */}
                {isAdmin && (
                  <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end', paddingTop: '4px' }}>
                    <button
                      onClick={() => handleOpenEdit(doc)}
                      style={{
                        padding: '4px 10px',
                        borderRadius: '6px',
                        backgroundColor: '#fffbeb',
                        color: '#b45309',
                        border: '1px solid #fde68a',
                        fontSize: '11px',
                        fontWeight: '700',
                        cursor: 'pointer'
                      }}
                    >
                      ✏️ Edit Admin
                    </button>
                    <button
                      onClick={() => handleDelete(doc.id, doc.judul)}
                      style={{
                        padding: '4px 10px',
                        borderRadius: '6px',
                        backgroundColor: '#fef2f2',
                        color: '#dc2626',
                        border: '1px solid #fecaca',
                        fontSize: '11px',
                        fontWeight: '700',
                        cursor: 'pointer'
                      }}
                    >
                      🗑️ Hapus Admin
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div style={{
            gridColumn: '1 / -1',
            padding: '48px 24px',
            textAlign: 'center',
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            border: '1.5px dashed #cbd5e1',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '12px'
          }}>
            <div style={{ fontSize: '36px' }}>🔍</div>
            <h4 style={{ margin: 0, fontSize: '16px', fontWeight: '800', color: '#1e293b' }}>
              Tidak Ditemukan Buku yang Sesuai
            </h4>
            <p style={{ margin: 0, fontSize: '13px', color: '#64748b', maxWidth: '420px', lineHeight: 1.5 }}>
              {searchQuery
                ? `Tidak ada buku dengan kata kunci "${searchQuery}" pada kategori "${filterKat}".`
                : `Belum ada dokumen referensi PDF tercatat untuk kategori "${filterKat}".`}
            </p>
            <button
              onClick={() => {
                setFilterKat('Semua');
                setSearchQuery('');
                setSortBy('default');
              }}
              style={{
                marginTop: '6px',
                padding: '8px 18px',
                borderRadius: '8px',
                backgroundColor: '#7c3aed',
                color: '#ffffff',
                fontSize: '12.5px',
                fontWeight: '700',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(124, 58, 237, 0.25)'
              }}
            >
              Reset Filter & Tampilkan Semua
            </button>
          </div>
        )}
      </div>

      {/* PDF Modal Viewer */}
      {selectedDoc && createPortal(
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.85)',
          backdropFilter: 'blur(8px)',
          zIndex: 999999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            maxWidth: '800px',
            width: '100%',
            maxHeight: '90vh',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
          }}>
            <div style={{
              padding: '16px 20px',
              backgroundColor: '#0f172a',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div>
                <h3 style={{ fontSize: '15px', fontWeight: '800', margin: 0, color: '#ffffff' }}>
                  📄 Pratinjau Dokumen: {selectedDoc.judul}
                </h3>
                <span style={{ fontSize: '11px', color: '#94a3b8' }}>
                  Penulis: {selectedDoc.penulis} &bull; {selectedDoc.tahun}
                </span>
              </div>
              <button
                onClick={() => setSelectedDoc(null)}
                style={{ border: 'none', background: 'none', color: '#ffffff', fontSize: '18px', cursor: 'pointer' }}
              >
                ✖
              </button>
            </div>

            <div style={{ flex: 1, padding: '24px', overflowY: 'auto', backgroundColor: '#f8fafc', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
                <span style={{ fontSize: '11px', fontWeight: '800', color: '#7c3aed', textTransform: 'uppercase' }}>Abstrak Dokumen:</span>
                <p style={{ fontSize: '14px', color: '#334155', lineHeight: 1.6, marginTop: '6px' }}>{selectedDoc.ringkasan}</p>
                <div style={{ fontSize: '12px', color: '#64748b', display: 'flex', gap: '16px', borderTop: '1px solid #f1f5f9', paddingTop: '10px', marginTop: '14px' }}>
                  <div>Penerbit: <strong>{selectedDoc.penerbit}</strong></div>
                  <div>Ukuran File: <strong>{selectedDoc.ukuran}</strong></div>
                  <div>Kategori: <strong>{selectedDoc.kategori}</strong></div>
                </div>
              </div>

              {/* Embedded PDF Viewer & Direct New Tab / Download Actions */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center' }}>
                  {isAdmin && previewInfo.source === 'server-fallback' && (
                    <span style={{ fontSize: '11.5px', color: '#92400e', backgroundColor: '#fffbeb', border: '1px solid #fde68a', padding: '6px 10px', borderRadius: '8px', fontWeight: '600' }}>
                      ℹ️ Berkas PDF penuh belum ada di server (menampilkan lembar ringkasan). Klik Edit Admin untuk unggah ulang file .pdf asli.
                    </span>
                  )}
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginLeft: 'auto' }}>
                    <button
                      onClick={() => handlePreviewPdf(selectedDoc)}
                      style={{
                        padding: '9px 18px',
                        borderRadius: '8px',
                        backgroundColor: '#3b82f6',
                        color: '#ffffff',
                        fontWeight: '800',
                        border: 'none',
                        fontSize: '12.5px',
                        cursor: 'pointer',
                        boxShadow: '0 4px 12px rgba(59, 130, 246, 0.25)'
                      }}
                    >
                      👁️ Buka PDF di Tab Baru
                    </button>

                    <button
                      onClick={() => handleDownload(selectedDoc)}
                      style={{
                        padding: '9px 20px',
                        borderRadius: '8px',
                        backgroundColor: '#059669',
                        color: '#ffffff',
                        fontWeight: '800',
                        border: 'none',
                        fontSize: '12.5px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        boxShadow: '0 4px 12px rgba(5, 150, 105, 0.3)'
                      }}
                    >
                      <Download size={15} style={{ color: '#ffffff' }} /> Unduh File PDF ({selectedDoc.ukuran})
                    </button>
                  </div>
                </div>

                <div style={{ height: '420px', backgroundColor: '#1e293b', borderRadius: '12px', overflow: 'hidden', border: '1px solid #cbd5e1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {previewInfo.loading ? (
                    <span style={{ color: '#cbd5e1', fontSize: '13px', fontWeight: '600' }}>⏳ Memuat pratinjau dokumen PDF...</span>
                  ) : previewInfo.url ? (
                    <iframe
                      src={previewInfo.url}
                      title={`Pratinjau ${selectedDoc.judul}`}
                      style={{ width: '100%', height: '100%', border: 'none', backgroundColor: '#ffffff' }}
                    />
                  ) : (
                    <span style={{ color: '#94a3b8', fontSize: '13px' }}>Pratinjau tidak tersedia. Silakan klik "Buka PDF di Tab Baru" di atas.</span>
                  )}
                </div>
              </div>
            </div>

            <div style={{ padding: '12px 20px', borderTop: '1px solid #e2e8f0', textAlign: 'right', backgroundColor: '#ffffff' }}>
              <button
                onClick={() => setSelectedDoc(null)}
                style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', backgroundColor: '#ffffff', fontSize: '12.5px', fontWeight: '700', cursor: 'pointer' }}
              >
                Tutup
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Admin Add / Edit Modal */}
      {showAddModal && createPortal(
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.85)',
          backdropFilter: 'blur(8px)',
          zIndex: 999999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}>
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            maxWidth: '540px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto',
            padding: '24px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '17px', fontWeight: '800', color: '#0f172a', margin: 0 }}>
                {editingBook ? '✏️ Edit Buku Referensi PDF' : '➕ Tambah Buku Referensi PDF Baru'}
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                style={{ border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer', color: '#64748b' }}
              >
                ✖
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {/* PDF File Picker Field */}
              <div style={{
                backgroundColor: '#f5f3ff',
                border: '2px dashed #8b5cf6',
                borderRadius: '12px',
                padding: '16px',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px'
              }}>
                <span style={{ fontSize: '32px' }}>📁</span>
                <div>
                  <h4 style={{ fontSize: '13.5px', fontWeight: '800', color: '#6d28d9', margin: 0 }}>
                    Pilih File PDF Dari Komputer/Perangkat
                  </h4>
                  <p style={{ fontSize: '11.5px', color: '#7c3aed', margin: '2px 0 8px 0' }}>
                    File format .pdf akan diunggah & disimpan secara aman di repositori.
                  </p>
                </div>

                <input
                  type="file"
                  accept=".pdf,application/pdf"
                  ref={fileInputRef}
                  onChange={handlePdfFileChange}
                  style={{ display: 'none' }}
                />

                <button
                  type="button"
                  onClick={() => fileInputRef.current && fileInputRef.current.click()}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    backgroundColor: '#7c3aed',
                    color: '#ffffff',
                    border: 'none',
                    fontWeight: '700',
                    fontSize: '12.5px',
                    cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(124, 58, 237, 0.25)'
                  }}
                >
                  📂 Browse File PDF...
                </button>

                {selectedFileName && (
                  <div style={{ marginTop: '6px', padding: '6px 12px', backgroundColor: '#ddd6fe', borderRadius: '6px', fontSize: '12px', fontWeight: '700', color: '#5b21b6' }}>
                    ✅ File Terpilih: {selectedFileName} ({formData.ukuran})
                  </div>
                )}
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Judul Buku / Dokumen PDF:</label>
                <input
                  type="text"
                  placeholder="Judul lengkap dokumen..."
                  value={formData.judul}
                  onChange={(e) => setFormData({ ...formData, judul: e.target.value })}
                  required
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '4px', fontSize: '13px', outline: 'none' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Penulis / Peneliti:</label>
                  <input
                    type="text"
                    placeholder="Nama penulis..."
                    value={formData.penulis}
                    onChange={(e) => setFormData({ ...formData, penulis: e.target.value })}
                    required
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '4px', fontSize: '12.5px', outline: 'none' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Tahun Terbit:</label>
                  <input
                    type="number"
                    value={formData.tahun}
                    onChange={(e) => setFormData({ ...formData, tahun: parseInt(e.target.value) || 2026 })}
                    required
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '4px', fontSize: '12.5px', outline: 'none' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Kategori Pengetahuan:</label>
                  <select
                    value={formData.kategori}
                    onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '4px', fontSize: '12.5px', outline: 'none' }}
                  >
                    {categories.filter(c => c !== 'Semua').map((cat, i) => (
                      <option key={i} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Penerbit & Ukuran:</label>
                  <input
                    type="text"
                    placeholder="Penerbit / Ukuran (4.5 MB)"
                    value={formData.penerbit}
                    onChange={(e) => setFormData({ ...formData, penerbit: e.target.value })}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '4px', fontSize: '12.5px', outline: 'none' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>
                  Path File PDF / Link Dokumen {selectedFileObject ? '(Otomatis dibuat di server saat upload)' : ''}:
                </label>
                <input
                  type="text"
                  placeholder={selectedFileObject ? `Akan diunggah otomatis: ${selectedFileName}` : '/pdf/nama_file_buku.pdf'}
                  value={selectedFileObject ? `File siap diunggah ke server: ${selectedFileName}` : formData.filePdf}
                  onChange={(e) => setFormData({ ...formData, filePdf: e.target.value })}
                  readOnly={!!selectedFileObject}
                  required={!selectedFileObject}
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    marginTop: '4px',
                    fontSize: '12.5px',
                    outline: 'none',
                    backgroundColor: selectedFileObject ? '#f5f3ff' : '#ffffff',
                    color: selectedFileObject ? '#5b21b6' : '#0f172a'
                  }}
                />
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Ringkasan Abstrak Buku:</label>
                <textarea
                  rows={3}
                  placeholder="Uraikan ringkasan dokumen ilmiah..."
                  value={formData.ringkasan}
                  onChange={(e) => setFormData({ ...formData, ringkasan: e.target.value })}
                  required
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '4px', fontSize: '12.5px', outline: 'none', resize: 'vertical' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '8px' }}>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  style={{ padding: '8px 16px', borderRadius: '8px', backgroundColor: '#f1f5f9', color: '#475569', border: 'none', fontWeight: '700', cursor: 'pointer', fontSize: '12.5px' }}
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{ padding: '8px 20px', borderRadius: '8px', backgroundColor: '#7c3aed', color: '#ffffff', border: 'none', fontWeight: '700', cursor: isSubmitting ? 'wait' : 'pointer', fontSize: '12.5px', opacity: isSubmitting ? 0.75 : 1 }}
                >
                  {isSubmitting ? '⏳ Mengunggah ke Database...' : (editingBook ? 'Simpan Perubahan' : 'Tambah Buku PDF')}
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default PerpustakaanView;

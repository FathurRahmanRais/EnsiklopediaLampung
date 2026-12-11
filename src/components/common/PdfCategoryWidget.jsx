import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import useAdminAuth from '@/features/hooks/useAdminAuth';
import usePdfBooks from '@/features/hooks/usePdfBooks';
import AdminLoginModal from '@/components/common/AdminLoginModal';
import { Download } from 'lucide-react';
import { handleDownloadPdf, handlePreviewPdf } from '@/utils/pdfStorage';

const PdfCategoryWidget = ({ categoryName, title = 'Buku Referensi & Pustaka Digital PDF' }) => {
  const { isAdmin } = useAdminAuth();
  const { books, addBook, updateBook, deleteBook } = usePdfBooks();

  // Modals & Form State
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [feedbackType, setFeedbackType] = useState('success');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState('');
  const [selectedFileObject, setSelectedFileObject] = useState(null);

  const fileInputRef = useRef(null);

  // Form Fields
  const [formData, setFormData] = useState({
    judul: '',
    penulis: '',
    tahun: new Date().getFullYear(),
    kategori: categoryName && categoryName !== 'Semua' ? categoryName : 'Sejarah & Peninggalan',
    penerbit: '',
    ukuran: '3.5 MB',
    filePdf: '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf',
    ringkasan: ''
  });

  // Explicit whitelist category map to eliminate cross-category leaks
  const CATEGORY_MAP = {
    'sejarah dan peninggalan': ['sejarah dan peninggalan', 'sejarah'],
    'bahasa dan sastra': ['bahasa dan sastra', 'bahasa dan kamus', 'bahasa dan aksara', 'bahasa', 'sastra', 'kamus', 'aksara'],
    'bahasa dan kamus': ['bahasa dan sastra', 'bahasa dan kamus', 'bahasa dan aksara', 'bahasa', 'sastra', 'kamus', 'aksara'],
    'bahasa dan aksara': ['bahasa dan sastra', 'bahasa dan kamus', 'bahasa dan aksara', 'bahasa', 'sastra', 'kamus', 'aksara'],
    'kuliner tradisional': ['kuliner tradisional', 'kuliner'],
    'kudapan kue dan minuman khas lampung': ['kudapan kue dan minuman khas lampung', 'kudapan dan minuman', 'kudapan', 'minuman'],
    'tentang lampung': ['tentang lampung', 'masyarakat dan adat', 'masyarakat adat'],
    'masyarakat dan adat': ['tentang lampung', 'masyarakat dan adat', 'masyarakat adat'],
    'tokoh': ['tokoh', 'tokoh utama', 'biografi'],
    'wisata dan geowisata': ['wisata dan geowisata', 'wisata', 'geowisata'],
    'alam dan lingkungan': ['alam dan lingkungan', 'flora dan fauna', 'alam', 'flora', 'fauna'],
    'flora dan fauna': ['alam dan lingkungan', 'flora dan fauna', 'alam', 'flora', 'fauna'],
    'warisan dan cagar budaya': ['warisan dan cagar budaya', 'warisan budaya', 'cagar budaya'],
    'wilayah administratif': ['wilayah administratif', 'wilayah'],
    'seni dan tradisi': ['seni dan tradisi', 'seni'],
    'pendidikan dan sains': ['pendidikan dan sains', 'pendidikan', 'sains'],
    'lampung masa depan': ['lampung masa depan', 'masa depan', 'masterplan'],
    'ekonomi dan pdrb': ['ekonomi dan pdrb', 'ekonomi'],
    'oleh oleh khas': ['oleh oleh khas', 'oleh oleh', 'suvenir'],
    'peribahasa pantun dan bahasa gaul': ['peribahasa pantun dan bahasa gaul', 'peribahasa dan sastra', 'peribahasa', 'pantun', 'sastra'],
    'peribahasa dan sastra': ['peribahasa pantun dan bahasa gaul', 'peribahasa dan sastra', 'peribahasa', 'pantun', 'sastra'],
    'kelahiran perkawinan dan kematian': ['kelahiran perkawinan dan kematian', 'adat daur hidup', 'daur hidup', 'adat kelahiran perkawinan dan kematian'],
    'adat dan tradisi': ['kelahiran perkawinan dan kematian', 'adat daur hidup', 'daur hidup', 'adat kelahiran perkawinan dan kematian']
  };

  // Helper for strict category matching using explicit whitelist
  const isCategoryMatch = (bookCategory, targetCategory) => {
    if (!targetCategory || targetCategory === 'Semua') return true;
    if (!bookCategory) return false;

    const normalize = (str) =>
      str.toLowerCase()
        .replace(/&/g, 'dan')
        .replace(/[^a-z0-9\s]/g, '')
        .replace(/\s+/g, ' ')
        .trim();

    const b = normalize(bookCategory);
    const t = normalize(targetCategory);

    // 1. Direct exact match
    if (b === t) return true;

    // 2. Strict Whitelist lookup if target category is in map
    const allowedList = CATEGORY_MAP[t];
    if (allowedList) {
      return allowedList.includes(b);
    }

    // 3. Fallback: only match if target or book contains exact full name
    return b.includes(t) || t.includes(b);
  };

  // Filter books matching current category
  const filteredBooks = books.filter(b => isCategoryMatch(b.kategori, categoryName));

  const handleOpenAdd = () => {
    if (!isAdmin) {
      setShowAdminLogin(true);
      return;
    }
    setFormData({
      judul: '',
      penulis: '',
      tahun: new Date().getFullYear(),
      kategori: categoryName && categoryName !== 'Semua' ? categoryName : 'Sejarah & Peninggalan',
      penerbit: 'Pustaka Ensiklopedia Lampung Press',
      ukuran: '3.5 MB',
      filePdf: '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf',
      ringkasan: ''
    });
    setSelectedFileName('');
    setSelectedFileObject(null);
    setEditingBook(null);
    setShowAddModal(true);
  };

  const handleOpenEdit = (book) => {
    if (!isAdmin) {
      setShowAdminLogin(true);
      return;
    }
    setEditingBook(book);
    setFormData({
      judul: book.judul,
      penulis: book.penulis,
      tahun: book.tahun,
      kategori: book.kategori,
      penerbit: book.penerbit,
      ukuran: book.ukuran,
      filePdf: book.filePdf,
      ringkasan: book.ringkasan
    });
    setSelectedFileName('');
    setSelectedFileObject(null);
    setShowAddModal(true);
  };

  // Handle PDF file selection without converting huge files to Base64 in React state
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
    if (!isAdmin) {
      alert('Akses Dibatasi! Hanya Admin terautentikasi yang dapat mengunggah atau mengedit buku PDF.');
      setShowAdminLogin(true);
      return;
    }

    if (!formData.judul.trim() || !formData.ringkasan.trim() || isSubmitting) {
      if (!isSubmitting) alert('Mohon isi Judul dan Ringkasan buku referensi.');
      return;
    }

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
    if (!isAdmin) {
      setShowAdminLogin(true);
      return;
    }
    if (window.confirm(`Apakah Anda yakin ingin menghapus buku referensi "${judul}"?`)) {
      const result = await deleteBook(id);
      if (result?.syncedToDb) {
        showToast('🗑️ Buku referensi PDF telah dihapus dari database MySQL.', 'success');
      } else {
        showToast('⚠️ Buku dihapus dari tampilan lokal dan dijadwalkan untuk dihapus di MySQL saat database terhubung.', 'warning');
      }
    }
  };

  return (
    <div style={{
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      padding: '24px',
      border: '1px solid #e2e8f0',
      boxShadow: '0 4px 16px rgba(0, 0, 0, 0.03)',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      marginTop: '12px'
    }}>
      {/* Widget Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <span style={{ fontSize: '10.5px', fontWeight: '800', color: '#1d4ed8', backgroundColor: '#eff6ff', padding: '2px 8px', borderRadius: '4px', border: '1px solid #bfdbfe', textTransform: 'uppercase' }}>
            Dokumen Ilmiah PDF &bull; {categoryName ? `Kategori ${categoryName}` : 'Semua Kategori'}
          </span>
          <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a', margin: '4px 0 0 0', fontFamily: 'Georgia, serif' }}>
            {title}
          </h3>
        </div>

        {/* Admin CRUD Action / Login Trigger */}
        {isAdmin ? (
          <button
            onClick={handleOpenAdd}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              backgroundColor: '#1d4ed8',
              color: '#ffffff',
              border: 'none',
              fontWeight: '700',
              fontSize: '12.5px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 2px 8px rgba(29, 78, 216, 0.25)'
            }}
          >
            <span>📤</span> Upload Buku PDF (Admin)
          </button>
        ) : (
          <button
            onClick={() => setShowAdminLogin(true)}
            style={{
              padding: '8px 14px',
              borderRadius: '8px',
              backgroundColor: '#f8fafc',
              color: '#475569',
              border: '1px solid #cbd5e1',
              fontWeight: '700',
              fontSize: '12px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
            title="Login Admin untuk mengunggah file PDF di kategori ini"
          >
            <span>🔒</span> Upload PDF (Khusus Admin)
          </button>
        )}
      </div>

      {/* Admin Security Badge Note */}
      {!isAdmin && (
        <div style={{
          backgroundColor: '#fffbeb',
          border: '1px solid #fde68a',
          borderRadius: '8px',
          padding: '8px 12px',
          fontSize: '12px',
          color: '#92400e',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px'
        }}>
          <span>ℹ️ Fitur pengunggahan & manajemen file PDF buku referensi kategori ini <strong>hanya dapat diakses oleh Admin</strong>. Pengunjung publik dapat membaca & mengunduh dokumen secara bebas.</span>
          <button
            onClick={() => setShowAdminLogin(true)}
            style={{
              padding: '4px 10px',
              borderRadius: '6px',
              backgroundColor: '#b45309',
              color: '#ffffff',
              border: 'none',
              fontSize: '11px',
              fontWeight: '700',
              cursor: 'pointer',
              whiteSpace: 'nowrap'
            }}
          >
            🔑 Login Admin
          </button>
        </div>
      )}

      {/* Feedback Toast Message */}
      {feedbackMsg && (
        <div style={{
          padding: '10px 14px',
          borderRadius: '8px',
          backgroundColor: feedbackType === 'error' ? '#fef2f2' : feedbackType === 'warning' ? '#fffbeb' : '#ecfdf5',
          border: `1px solid ${feedbackType === 'error' ? '#fecaca' : feedbackType === 'warning' ? '#fde68a' : '#a7f3d0'}`,
          color: feedbackType === 'error' ? '#b91c1c' : feedbackType === 'warning' ? '#92400e' : '#047857',
          fontSize: '12.5px',
          fontWeight: '700'
        }}>
          {feedbackMsg}
        </div>
      )}

      {/* PDF Reference Books List Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <div
              key={book.id}
              style={{
                backgroundColor: '#f8fafc',
                borderRadius: '12px',
                padding: '16px',
                border: '1px solid #e2e8f0',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '24px' }}>📄</span>
                <span style={{ fontSize: '10px', fontWeight: '800', color: '#b45309', backgroundColor: '#fffbeb', padding: '2px 6px', borderRadius: '4px', border: '1px solid #fde68a' }}>
                  {book.ukuran || 'PDF'}
                </span>
              </div>

              <div>
                <h4 style={{ fontSize: '14px', fontWeight: '800', color: '#0f172a', margin: 0, lineHeight: 1.4 }}>
                  {book.judul}
                </h4>
                <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>
                  ✍️ {book.penulis} ({book.tahun}) &bull; {book.penerbit}
                </div>
              </div>

              <p style={{ fontSize: '12px', color: '#475569', margin: 0, lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {book.ringkasan}
              </p>

              {/* Public Download & Preview PDF Buttons */}
              <div style={{ marginTop: 'auto', paddingTop: '10px', borderTop: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px' }}>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    onClick={() => handlePreviewPdf(book)}
                    style={{
                      padding: '6px 10px',
                      borderRadius: '6px',
                      backgroundColor: '#eff6ff',
                      color: '#1d4ed8',
                      border: '1px solid #bfdbfe',
                      fontSize: '11.5px',
                      fontWeight: '700',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                    title="Buka & baca dokumen PDF di tab baru"
                  >
                    👁️ Baca
                  </button>

                  <button
                    onClick={() => handleDownloadPdf(book)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '6px',
                      backgroundColor: '#059669',
                      color: '#ffffff',
                      border: 'none',
                      fontSize: '11.5px',
                      fontWeight: '700',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '5px',
                      boxShadow: '0 2px 6px rgba(5, 150, 105, 0.25)'
                    }}
                    title="Unduh dokumen PDF ke komputer/perangkat"
                  >
                    <Download size={13} style={{ color: '#ffffff' }} /> Download PDF
                  </button>
                </div>

                {/* Admin-Only Edit & Delete Buttons */}
                {isAdmin && (
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      onClick={() => handleOpenEdit(book)}
                      style={{
                        padding: '4px 8px',
                        borderRadius: '6px',
                        backgroundColor: '#fffbeb',
                        color: '#b45309',
                        border: '1px solid #fde68a',
                        fontSize: '11px',
                        fontWeight: '700',
                        cursor: 'pointer'
                      }}
                      title="Edit Buku PDF"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => handleDelete(book.id, book.judul)}
                      style={{
                        padding: '4px 8px',
                        borderRadius: '6px',
                        backgroundColor: '#fef2f2',
                        color: '#dc2626',
                        border: '1px solid #fecaca',
                        fontSize: '11px',
                        fontWeight: '700',
                        cursor: 'pointer'
                      }}
                      title="Hapus Buku PDF"
                    >
                      🗑️ Hapus
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div style={{ gridColumn: '1 / -1', padding: '20px', textAlign: 'center', color: '#94a3b8', fontStyle: 'italic', fontSize: '13px' }}>
            Belum ada dokumen referensi PDF tercatat untuk kategori ini. {isAdmin ? 'Silakan klik "Upload Buku PDF" di atas untuk menambahkan dokumen.' : ''}
          </div>
        )}
      </div>

      {/* Admin Upload / Edit Modal */}
      {showAddModal && isAdmin && createPortal(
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
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '12px' }}>
              <div>
                <span style={{ fontSize: '11px', fontWeight: '800', color: '#1d4ed8', textTransform: 'uppercase' }}>👑 Akses Admin Terverifikasi</span>
                <h3 style={{ fontSize: '17px', fontWeight: '800', color: '#0f172a', margin: '2px 0 0 0' }}>
                  {editingBook ? '✏️ Edit Buku Referensi PDF' : '📤 Upload Buku Referensi PDF Baru'}
                </h3>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                style={{ border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer', color: '#64748b' }}
              >
                ✖
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {/* PDF File Picker Field */}
              <div style={{
                backgroundColor: '#eff6ff',
                border: '2px dashed #3b82f6',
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
                  <h4 style={{ fontSize: '13.5px', fontWeight: '800', color: '#1e40af', margin: 0 }}>
                    Pilih File PDF Dari Komputer/Perangkat
                  </h4>
                  <p style={{ fontSize: '11.5px', color: '#3b82f6', margin: '2px 0 8px 0' }}>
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
                    backgroundColor: '#2563eb',
                    color: '#ffffff',
                    border: 'none',
                    fontWeight: '700',
                    fontSize: '12.5px',
                    cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(37, 99, 235, 0.25)'
                  }}
                >
                  📂 Browse File PDF...
                </button>

                {selectedFileName && (
                  <div style={{ marginTop: '6px', padding: '6px 12px', backgroundColor: '#dbeafe', borderRadius: '6px', fontSize: '12px', fontWeight: '700', color: '#1e40af' }}>
                    ✅ File Terpilih: {selectedFileName} ({formData.ukuran})
                  </div>
                )}
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Judul Buku / Dokumen PDF:</label>
                <input
                  type="text"
                  placeholder="Masukkan judul buku referensi..."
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
                    <option value="Sejarah & Peninggalan">Sejarah & Peninggalan</option>
                    <option value="Tentang Lampung">Tentang Lampung</option>
                    <option value="Bahasa & Sastra">Bahasa & Sastra</option>
                    <option value="Peribahasa, Pantun & Bahasa Gaul">Peribahasa, Pantun & Bahasa Gaul</option>
                    <option value="Tokoh">Tokoh</option>
                    <option value="Seni & Tradisi">Seni & Tradisi</option>
                    <option value="Kuliner Tradisional">Kuliner Tradisional</option>
                    <option value="Wilayah Administratif">Wilayah Administratif</option>
                    <option value="Wisata & Geowisata">Wisata & Geowisata</option>
                    <option value="Kudapan Kue dan Minuman Khas Lampung">Kudapan Kue dan Minuman Khas Lampung</option>
                    <option value="Alam & Lingkungan">Alam & Lingkungan</option>
                    <option value="Kelahiran, Perkawinan & Kematian">Kelahiran, Perkawinan & Kematian</option>
                    <option value="Flora & Fauna">Flora & Fauna</option>
                    <option value="Warisan & Cagar Budaya">Warisan & Cagar Budaya</option>
                    <option value="Oleh-Oleh Khas">Oleh-Oleh Khas</option>
                    <option value="Pendidikan & Sains">Pendidikan & Sains</option>
                    <option value="Lampung Masa Depan">Lampung Masa Depan</option>
                    <option value="Ekonomi & PDRB">Ekonomi & PDRB</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Penerbit & Ukuran File:</label>
                  <input
                    type="text"
                    placeholder="Penerbit / Ukuran (misal: 3.5 MB)"
                    value={formData.penerbit}
                    onChange={(e) => setFormData({ ...formData, penerbit: e.target.value })}
                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '4px', fontSize: '12.5px', outline: 'none' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>
                  Path File PDF {selectedFileObject ? '(Otomatis dibuat di server saat upload)' : ''}:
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
                    fontSize: '12px',
                    outline: 'none',
                    backgroundColor: selectedFileObject ? '#eff6ff' : '#ffffff',
                    color: selectedFileObject ? '#1e40af' : '#0f172a'
                  }}
                />
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: '700', color: '#334155' }}>Ringkasan / Abstrak Buku:</label>
                <textarea
                  rows={3}
                  placeholder="Uraikan ikhtisar isi buku referensi..."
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
                  style={{ padding: '8px 20px', borderRadius: '8px', backgroundColor: '#1d4ed8', color: '#ffffff', border: 'none', fontWeight: '700', cursor: isSubmitting ? 'wait' : 'pointer', fontSize: '12.5px', opacity: isSubmitting ? 0.75 : 1 }}
                >
                  {isSubmitting ? '⏳ Mengunggah ke Database...' : (editingBook ? 'Simpan Perubahan' : 'Simpan & Upload PDF')}
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}

      {/* Admin Login Modal Trigger */}
      <AdminLoginModal
        isOpen={showAdminLogin}
        onClose={() => setShowAdminLogin(false)}
      />
    </div>
  );
};

export default PdfCategoryWidget;


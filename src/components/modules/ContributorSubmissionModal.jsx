import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useContributor } from '@/features/hooks/useContributor';
import { handleDownloadPdf, handlePreviewPdf } from '@/utils/pdfStorage';
import { Edit3, PenTool, Eye, FileText, Upload, CheckCircle } from 'lucide-react';

const CATEGORIES_LIST = [
  'Sejarah & Peninggalan',
  'Masyarakat & Adat',
  'Bahasa & Aksara',
  'Tokoh',
  'Seni & Tradisi',
  'Kuliner Tradisional',
  'Kudapan Kue dan Minuman Khas Lampung',
  'Wilayah Administratif',
  'Wisata & Geowisata',
  'Alam & Lingkungan',
  'Warisan & Cagar Budaya',
  'Oleh-Oleh Khas',
  'Pendidikan & Sains'
];

const ContributorSubmissionModal = ({ isOpen, onClose, onSuccess, editData = null }) => {
  const { submitContribution, updateContribution } = useContributor();
  const fileInputRef = useRef(null);

  const [activeTab, setActiveTab] = useState('editor'); // 'editor' | 'preview'
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState('');
  const [pdfFileObj, setPdfFileObj] = useState(null);

  const [formData, setFormData] = useState({
    judul: '',
    penulis: '',
    institusi: '',
    kategori: 'Masyarakat & Adat',
    ringkasan: '',
    konten: '',
    referensi: '',
    namaPdf: '',
    ukuranPdf: ''
  });

  useEffect(() => {
    if (editData) {
      setFormData({
        judul: editData.judul || '',
        penulis: editData.penulis || '',
        institusi: editData.institusi || '',
        kategori: editData.kategori || 'Masyarakat & Adat',
        ringkasan: editData.ringkasan || '',
        konten: editData.konten || '',
        referensi: editData.referensi || '',
        namaPdf: editData.namaPdf || '',
        ukuranPdf: editData.ukuranPdf || ''
      });
      setSelectedFileName(editData.namaPdf || '');
    } else {
      setFormData({
        judul: '',
        penulis: '',
        institusi: '',
        kategori: 'Masyarakat & Adat',
        ringkasan: '',
        konten: '',
        referensi: '',
        namaPdf: '',
        ukuranPdf: ''
      });
      setSelectedFileName('');
    }
    setPdfFileObj(null);
  }, [editData, isOpen]);

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        alert('Format file harus berupa PDF (.pdf)!');
        return;
      }
      setPdfFileObj(file);
      setSelectedFileName(file.name);
      const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
      setFormData(prev => ({
        ...prev,
        namaPdf: file.name,
        ukuranPdf: `${sizeMb} MB`
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.judul || !formData.penulis || !formData.konten) {
      alert('Mohon lengkapi Judul, Nama Kontributor, dan Isi Artikel!');
      return;
    }

    setIsSubmitting(true);
    try {
      if (editData) {
        await updateContribution(editData.id, formData, pdfFileObj);
        alert('🎉 Artikel kontributor berhasil diperbarui!');
      } else {
        await submitContribution(formData, pdfFileObj);
        alert('🎉 Artikel & Dokumen PDF berhasil dipublikasikan ke Ensiklopedia Lampung!');
      }
      setSelectedFileName('');
      setPdfFileObj(null);
      if (onSuccess) onSuccess();
      onClose();
    } catch (err) {
      console.error('Gagal memproses artikel:', err);
      alert('Terjadi kesalahan saat memproses artikel.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return createPortal(
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.85)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 999999,
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        width: '100%',
        maxWidth: '850px',
        maxHeight: '90vh',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
        overflow: 'hidden',
        border: '1px solid #cbd5e1'
      }}>
        {/* Header Modal */}
        <div style={{
          backgroundColor: '#0f172a',
          color: '#ffffff',
          padding: '20px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '3px solid #f59e0b'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {editData ? <Edit3 size={22} style={{ color: '#f59e0b' }} /> : <PenTool size={22} style={{ color: '#f59e0b' }} />}
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '800', margin: 0, color: '#ffffff' }}>
                {editData ? 'Kelola / Edit Artikel Kontributor (Admin Mode)' : 'Portal Kontributor Artikel & Buku PDF (Wikipedia Style)'}
              </h3>
              <p style={{ fontSize: '12px', color: '#94a3b8', margin: '2px 0 0 0' }}>
                {editData ? 'Sunting isi, metadata, atau lampiran PDF artikel kontributor' : 'Bagikan pengetahuan kebudayaan, sejarah, dan dokumen ilmiah Sang Bumi Ruwa Jurai'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              backgroundColor: 'transparent',
              border: 'none',
              color: '#94a3b8',
              fontSize: '22px',
              cursor: 'pointer',
              fontWeight: '700'
            }}
          >
            ✕
          </button>
        </div>

        {/* Tab Switcher */}
        <div style={{
          display: 'flex',
          borderBottom: '1px solid #e2e8f0',
          backgroundColor: '#f8fafc',
          padding: '0 24px'
        }}>
          <button
            onClick={() => setActiveTab('editor')}
            style={{
              padding: '12px 20px',
              fontSize: '13px',
              fontWeight: '700',
              border: 'none',
              borderBottom: activeTab === 'editor' ? '3px solid #2563eb' : '3px solid transparent',
              backgroundColor: 'transparent',
              color: activeTab === 'editor' ? '#2563eb' : '#64748b',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Edit3 size={15} /> Form Penyuntingan Teks & PDF
          </button>
          <button
            onClick={() => setActiveTab('preview')}
            style={{
              padding: '12px 20px',
              fontSize: '13px',
              fontWeight: '700',
              border: 'none',
              borderBottom: activeTab === 'preview' ? '3px solid #2563eb' : '3px solid transparent',
              backgroundColor: 'transparent',
              color: activeTab === 'preview' ? '#2563eb' : '#64748b',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Eye size={15} /> Pratinjau Tampilan Artikel
          </button>
        </div>

        {/* Content Area */}
        <div style={{ padding: '24px', overflowY: 'auto', flex: 1 }}>
          {activeTab === 'editor' ? (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>

              {/* Form Section: Informasi Utama */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '12.5px', fontWeight: '700', color: '#1e293b' }}>
                    Judul Artikel / Pengetahuan *
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Tradisi Nyeser Pesisir Barat..."
                    value={formData.judul}
                    onChange={(e) => setFormData({ ...formData, judul: e.target.value })}
                    required
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #cbd5e1',
                      marginTop: '4px',
                      fontSize: '13px'
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '12.5px', fontWeight: '700', color: '#1e293b' }}>
                    Kategori Pengetahuan *
                  </label>
                  <select
                    value={formData.kategori}
                    onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #cbd5e1',
                      marginTop: '4px',
                      fontSize: '13px'
                    }}
                  >
                    {CATEGORIES_LIST.map((cat, idx) => (
                      <option key={idx} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '12.5px', fontWeight: '700', color: '#1e293b' }}>
                    Nama Kontributor / Penulis *
                  </label>
                  <input
                    type="text"
                    placeholder="Nama lengkap & gelar..."
                    value={formData.penulis}
                    onChange={(e) => setFormData({ ...formData, penulis: e.target.value })}
                    required
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #cbd5e1',
                      marginTop: '4px',
                      fontSize: '13px'
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '12.5px', fontWeight: '700', color: '#1e293b' }}>
                    Afiliasi / Komunitas / Kampus
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: UNILA, Komunitas Literasi Saibatin..."
                    value={formData.institusi}
                    onChange={(e) => setFormData({ ...formData, institusi: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #cbd5e1',
                      marginTop: '4px',
                      fontSize: '13px'
                    }}
                  />
                </div>
              </div>

              {/* Ringkasan Singkat */}
              <div>
                <label style={{ fontSize: '12.5px', fontWeight: '700', color: '#1e293b' }}>
                  Ringkasan Artikel / Abstrak Singkat
                </label>
                <textarea
                  rows={2}
                  placeholder="Gambarkan uraian singkat artikel ini dalam 2-3 kalimat..."
                  value={formData.ringkasan}
                  onChange={(e) => setFormData({ ...formData, ringkasan: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    marginTop: '4px',
                    fontSize: '12.5px'
                  }}
                />
              </div>

              {/* Isi Artikel Lengkap */}
              <div>
                <label style={{ fontSize: '12.5px', fontWeight: '700', color: '#1e293b' }}>
                  Isi Artikel Lengkap (Gaya Wikipedia) *
                </label>
                <textarea
                  rows={8}
                  placeholder="Tulis uraian artikel ensiklopedia di sini. Anda bisa menggunakan format bab/subbab (## Bab 1) dan penebalan teks (**teks**)..."
                  value={formData.konten}
                  onChange={(e) => setFormData({ ...formData, konten: e.target.value })}
                  required
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    marginTop: '4px',
                    fontSize: '13px',
                    fontFamily: 'monospace',
                    lineHeight: '1.5'
                  }}
                />
              </div>

              {/* Section Upload PDF Lampiran */}
              <div style={{
                backgroundColor: '#eff6ff',
                border: '1.5px dashed #3b82f6',
                borderRadius: '12px',
                padding: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '28px' }}>📄</span>
                  <div>
                    <h4 style={{ fontSize: '13px', fontWeight: '800', color: '#1e40af', margin: 0 }}>
                      Lampirkan Buku / Jurnal Referensi PDF (Opsional)
                    </h4>
                    <p style={{ fontSize: '11.5px', color: '#3b82f6', margin: '2px 0 0 0' }}>
                      Dokumen PDF akan otomatis tersimpan di Repositori Digital IndexedDB
                    </p>
                  </div>
                </div>

                <input
                  type="file"
                  accept=".pdf,application/pdf"
                  ref={fileInputRef}
                  onChange={handleFileChange}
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
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}
                >
                  📁 Upload PDF...
                </button>
              </div>

              {selectedFileName && (
                <div style={{ fontSize: '12px', fontWeight: '700', color: '#1e40af', backgroundColor: '#dbeafe', padding: '6px 12px', borderRadius: '6px' }}>
                  ✅ Berkas Terlampir: {selectedFileName} ({formData.ukuranPdf})
                </div>
              )}

              {/* Referensi / Bibliografi */}
              <div>
                <label style={{ fontSize: '12.5px', fontWeight: '700', color: '#1e293b' }}>
                  Daftar Pustaka / Sumber Rujukan Literasi
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Syarif, Admi (2026). Kebudayaan Lampung. Bandar Lampung: Unila Press."
                  value={formData.referensi}
                  onChange={(e) => setFormData({ ...formData, referensi: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    marginTop: '4px',
                    fontSize: '12.5px'
                  }}
                />
              </div>

              {/* Actions Footer */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
                <button
                  type="button"
                  onClick={onClose}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    backgroundColor: '#ffffff',
                    color: '#475569',
                    fontSize: '13px',
                    fontWeight: '700',
                    cursor: 'pointer'
                  }}
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    padding: '10px 24px',
                    borderRadius: '8px',
                    border: 'none',
                    backgroundColor: editData ? '#1d4ed8' : '#047857',
                    color: '#ffffff',
                    fontSize: '13px',
                    fontWeight: '800',
                    cursor: 'pointer',
                    boxShadow: editData ? '0 4px 12px rgba(29, 78, 216, 0.25)' : '0 4px 12px rgba(4, 120, 87, 0.25)'
                  }}
                >
                  {isSubmitting
                    ? (editData ? '⏳ Menyimpan...' : '⏳ Memublikasikan...')
                    : (editData ? '💾 Simpan Perubahan Artikel' : '🚀 Publikasikan Artikel & PDF')
                  }
                </button>
              </div>

            </form>
          ) : (
            /* Live Preview Tab */
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ borderBottom: '2px solid #e2e8f0', pb: '12px' }}>
                <span style={{ fontSize: '11px', fontWeight: '800', color: '#2563eb', textTransform: 'uppercase', backgroundColor: '#eff6ff', padding: '3px 10px', borderRadius: '4px' }}>
                  🌐 PRATINJAU ARTIKEL WIKIPEDIA
                </span>
                <h1 style={{ fontSize: '24px', fontWeight: '800', color: '#0f172a', margin: '8px 0 4px 0', fontFamily: 'Georgia, serif' }}>
                  {formData.judul || 'Judul Artikel Kontribusi'}
                </h1>
                <div style={{ fontSize: '12px', color: '#64748b' }}>
                  ✍️ Penulis: <strong>{formData.penulis || 'Nama Kontributor'}</strong> {formData.institusi && `(${formData.institusi})`} &bull; Kategori: <strong>{formData.kategori}</strong>
                </div>
              </div>

              {formData.ringkasan && (
                <div style={{ backgroundColor: '#f8fafc', padding: '14px', borderRadius: '10px', borderLeft: '4px solid #3b82f6', fontStyle: 'italic', fontSize: '13px', color: '#334155' }}>
                  "{formData.ringkasan}"
                </div>
              )}

              <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.7', fontSize: '14px', color: '#1e293b' }}>
                {formData.konten || 'Isi artikel lengkap akan tampil di sini...'}
              </div>

              {selectedFileName && (
                <div style={{ backgroundColor: '#ecfdf5', padding: '12px', borderRadius: '10px', border: '1px solid #a7f3d0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: '800', color: '#047857' }}>📄 Dokumen PDF Terlampir</div>
                    <div style={{ fontSize: '12px', color: '#065f46' }}>{selectedFileName} ({formData.ukuranPdf})</div>
                  </div>
                </div>
              )}

              {formData.referensi && (
                <div style={{ marginTop: '16px', borderTop: '1px solid #e2e8f0', paddingTop: '12px' }}>
                  <h4 style={{ fontSize: '13px', fontWeight: '800', color: '#0f172a', margin: '0 0 4px 0' }}>📚 Rujukan & Bibliografi:</h4>
                  <div style={{ fontSize: '12px', color: '#64748b' }}>{formData.referensi}</div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ContributorSubmissionModal;

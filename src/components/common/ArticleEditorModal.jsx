import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useArticles, ARTICLE_CATEGORIES, LAMPUNG_REGIONS } from '@/features/hooks/useArticles';
import { compressImage, getImageFileFromDB } from '@/utils/imageStorage';
import {
  Upload,
  Image as ImageIcon,
  X,
  CheckCircle,
  AlertCircle,
  FileText,
  Eye,
  Edit3,
  Link,
  Trash2
} from 'lucide-react';

const ArticleEditorModal = ({ isOpen, onClose, onSuccess, editData = null, defaultCategory = null }) => {
  const { createArticle, updateArticle } = useArticles();
  const fileInputRef = useRef(null);

  // Form State
  const [activeTab, setActiveTab] = useState('editor'); // 'editor' | 'preview'
  const [imageInputMode, setImageInputMode] = useState('file'); // 'file' | 'url'
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Image Upload State
  const [imageFile, setImageFile] = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState('');
  const [imageFileName, setImageFileName] = useState('');
  const [imageFileSize, setImageFileSize] = useState('');

  const [formData, setFormData] = useState({
    judul: '',
    kategori: 'Sejarah',
    wilayah: 'Seluruh Lampung',
    penulis: 'Admin Redaksi Ensiklopedia',
    status: 'Dipublikasi',
    gambar: '',
    ringkasan: '',
    konten: '',
    referensi: ''
  });

  // Filter out 'Semua Kategori' for dropdown
  const categoryOptions = ARTICLE_CATEGORIES.filter(c => c !== 'Semua Kategori');

  useEffect(() => {
    let previewCleanup = null;

    if (isOpen) {
      setErrorMsg('');
      setActiveTab('editor');
      setImageFile(null);

      if (editData) {
        setFormData({
          judul: editData.judul || '',
          kategori: editData.kategori || defaultCategory || 'Sejarah',
          wilayah: editData.wilayah || 'Seluruh Lampung',
          penulis: editData.penulis || 'Admin Redaksi Ensiklopedia',
          status: editData.status || 'Dipublikasi',
          gambar: editData.gambar || '',
          ringkasan: editData.ringkasan || '',
          konten: editData.konten || '',
          referensi: editData.referensi || ''
        });

        // Resolve existing image for preview
        if (editData.gambar) {
          if (editData.gambar.startsWith('indexeddb://')) {
            const id = editData.gambar.replace('indexeddb://', '');
            getImageFileFromDB(id).then(blob => {
              if (blob) {
                const url = URL.createObjectURL(blob);
                setImagePreviewUrl(url);
                setImageFileName('Gambar Terlampir (Database)');
                setImageFileSize(`${(blob.size / 1024).toFixed(1)} KB`);
                previewCleanup = url;
              }
            });
          } else {
            setImagePreviewUrl(editData.gambar);
            setImageFileName('URL Gambar Eksternal');
            setImageFileSize('');
          }
        } else {
          setImagePreviewUrl('');
          setImageFileName('');
          setImageFileSize('');
        }
      } else {
        // New Article
        setFormData({
          judul: '',
          kategori: defaultCategory && defaultCategory !== 'Semua' && defaultCategory !== 'Semua Kategori' ? defaultCategory : 'Sejarah',
          wilayah: 'Seluruh Lampung',
          penulis: 'Admin Redaksi Ensiklopedia',
          status: 'Dipublikasi',
          gambar: '',
          ringkasan: '',
          konten: '',
          referensi: ''
        });
        setImagePreviewUrl('');
        setImageFileName('');
        setImageFileSize('');
      }
    }

    return () => {
      if (previewCleanup) {
        URL.revokeObjectURL(previewCleanup);
      }
    };
  }, [isOpen, editData, defaultCategory]);

  if (!isOpen) return null;

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Format file harus berupa gambar (.jpg, .jpeg, .png, .webp)!');
      return;
    }

    setErrorMsg('');
    try {
      // Compress image client-side to keep browser storage performant
      const compressedBlob = await compressImage(file, 1280, 1280, 0.85);
      setImageFile(compressedBlob);
      setImageFileName(file.name);
      setImageFileSize(`${(compressedBlob.size / (1024 * 1024)).toFixed(2)} MB`);

      // Generate local preview URL
      const previewUrl = URL.createObjectURL(compressedBlob);
      setImagePreviewUrl(previewUrl);
    } catch (err) {
      console.error('Gagal memproses gambar:', err);
      setErrorMsg('Gagal memproses file gambar. Silakan coba file lain.');
    }
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreviewUrl('');
    setImageFileName('');
    setImageFileSize('');
    setFormData(prev => ({ ...prev, gambar: '' }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.judul.trim()) {
      setErrorMsg('Judul artikel wajib diisi!');
      return;
    }
    if (!formData.konten.trim()) {
      setErrorMsg('Isi uraian artikel wajib diisi!');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      if (editData) {
        await updateArticle(editData.id, formData, imageFile);
      } else {
        await createArticle(formData, imageFile);
      }

      if (onSuccess) onSuccess();
      onClose();
    } catch (err) {
      console.error('Error saving article:', err);
      setErrorMsg('Terjadi kesalahan saat menyimpan artikel. Silakan coba lagi.');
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
      backgroundColor: 'rgba(15, 23, 42, 0.82)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 999999,
      padding: '16px'
    }}>
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '20px',
        width: '100%',
        maxWidth: '820px',
        maxHeight: '92vh',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
        border: '1.5px solid #e2e8f0',
        overflow: 'hidden'
      }}>
        {/* Header Modal */}
        <div style={{
          backgroundColor: '#0f172a',
          color: '#ffffff',
          padding: '18px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '3px solid #f59e0b'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              backgroundColor: '#d97706',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              fontSize: '18px'
            }}>
              {editData ? <Edit3 size={20} /> : <FileText size={20} />}
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '18px', fontWeight: '800', color: '#ffffff' }}>
                {editData ? 'Edit Artikel Ensiklopedia' : 'Tambah Artikel Ensiklopedia Baru'}
              </h3>
              <span style={{ fontSize: '12px', color: '#94a3b8' }}>
                Kelola konten literasi & pengetahuan untuk seluruh kategori daerah Lampung
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: '#94a3b8',
              cursor: 'pointer',
              padding: '6px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#ffffff'; e.currentTarget.style.backgroundColor = '#334155'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.backgroundColor = 'transparent'; }}
          >
            <X size={22} />
          </button>
        </div>

        {/* Tab Switcher (Editor vs Pratinjau Baca) */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#f8fafc',
          borderBottom: '1px solid #e2e8f0',
          padding: '0 24px',
          gap: '12px'
        }}>
          <button
            type="button"
            onClick={() => setActiveTab('editor')}
            style={{
              padding: '12px 18px',
              border: 'none',
              borderBottom: activeTab === 'editor' ? '3px solid #d97706' : '3px solid transparent',
              backgroundColor: 'transparent',
              color: activeTab === 'editor' ? '#b45309' : '#64748b',
              fontWeight: activeTab === 'editor' ? '800' : '600',
              fontSize: '13.5px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Edit3 size={16} /> Formulir Editor
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('preview')}
            style={{
              padding: '12px 18px',
              border: 'none',
              borderBottom: activeTab === 'preview' ? '3px solid #d97706' : '3px solid transparent',
              backgroundColor: 'transparent',
              color: activeTab === 'preview' ? '#b45309' : '#64748b',
              fontWeight: activeTab === 'preview' ? '800' : '600',
              fontSize: '13.5px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Eye size={16} /> Pratinjau Tampilan
          </button>
        </div>

        {/* Modal Body Scrollable */}
        <div style={{ padding: '24px', overflowY: 'auto', flex: 1 }}>
          {errorMsg && (
            <div style={{
              backgroundColor: '#fef2f2',
              border: '1.5px solid #fecaca',
              borderRadius: '10px',
              padding: '12px 16px',
              marginBottom: '18px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              color: '#dc2626',
              fontSize: '13px'
            }}>
              <AlertCircle size={18} />
              <span>{errorMsg}</span>
            </div>
          )}

          {activeTab === 'editor' ? (
            <form id="article-editor-form" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {/* Row 1: Judul Artikel */}
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '800', color: '#1e293b', marginBottom: '6px' }}>
                  Judul Artikel / Pengetahuan <span style={{ color: '#ef4444' }}>*</span>
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Mengenal Tradisi Seruit dan Filosofi Kebersamaan Ulun Lampung"
                  value={formData.judul}
                  onChange={(e) => setFormData({ ...formData, judul: e.target.value })}
                  required
                  style={{
                    width: '100%',
                    padding: '11px 14px',
                    borderRadius: '10px',
                    border: '1.5px solid #cbd5e1',
                    fontSize: '14px',
                    outline: 'none',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              {/* Row 2: Kategori, Wilayah, Status */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12.5px', fontWeight: '800', color: '#1e293b', marginBottom: '6px' }}>
                    Kategori Ensiklopedia <span style={{ color: '#ef4444' }}>*</span>
                  </label>
                  <select
                    value={formData.kategori}
                    onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      border: '1.5px solid #cbd5e1',
                      fontSize: '13px',
                      fontWeight: '700',
                      backgroundColor: '#ffffff',
                      outline: 'none'
                    }}
                  >
                    {categoryOptions.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '12.5px', fontWeight: '800', color: '#1e293b', marginBottom: '6px' }}>
                    Wilayah / Daerah Terkait
                  </label>
                  <select
                    value={formData.wilayah}
                    onChange={(e) => setFormData({ ...formData, wilayah: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      border: '1.5px solid #cbd5e1',
                      fontSize: '13px',
                      backgroundColor: '#ffffff',
                      outline: 'none'
                    }}
                  >
                    {LAMPUNG_REGIONS.map(reg => (
                      <option key={reg} value={reg}>{reg}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '12.5px', fontWeight: '800', color: '#1e293b', marginBottom: '6px' }}>
                    Status Publikasi
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      border: '1.5px solid #cbd5e1',
                      fontSize: '13px',
                      fontWeight: '700',
                      color: formData.status === 'Dipublikasi' ? '#047857' : '#b45309',
                      backgroundColor: '#ffffff',
                      outline: 'none'
                    }}
                  >
                    <option value="Dipublikasi">🟢 Dipublikasi (Aktif di Publik)</option>
                    <option value="Draf">🟡 Draf (Hanya Terlihat Admin)</option>
                  </select>
                </div>
              </div>

              {/* Row 3: Penulis & Sumber Referensi */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12.5px', fontWeight: '800', color: '#1e293b', marginBottom: '6px' }}>
                    Penulis / Narasumber
                  </label>
                  <input
                    type="text"
                    placeholder="Nama penulis, peneliti, atau lembaga"
                    value={formData.penulis}
                    onChange={(e) => setFormData({ ...formData, penulis: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      border: '1.5px solid #cbd5e1',
                      fontSize: '13px',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '12.5px', fontWeight: '800', color: '#1e293b', marginBottom: '6px' }}>
                    Referensi / Sumber Pustaka
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Balai Pelestarian Kebudayaan (2024)"
                    value={formData.referensi}
                    onChange={(e) => setFormData({ ...formData, referensi: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      border: '1.5px solid #cbd5e1',
                      fontSize: '13px',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>
              </div>

              {/* Row 4: FEATURE UPLOAD GAMBAR */}
              <div style={{
                backgroundColor: '#f8fafc',
                border: '1.5px solid #e2e8f0',
                borderRadius: '14px',
                padding: '16px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
                  <label style={{ fontSize: '13px', fontWeight: '800', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <ImageIcon size={17} style={{ color: '#d97706' }} />
                    Upload Foto / Ilustrasi Artikel
                  </label>

                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      type="button"
                      onClick={() => setImageInputMode('file')}
                      style={{
                        padding: '4px 10px',
                        fontSize: '11.5px',
                        fontWeight: '700',
                        borderRadius: '6px',
                        border: '1px solid #cbd5e1',
                        backgroundColor: imageInputMode === 'file' ? '#d97706' : '#ffffff',
                        color: imageInputMode === 'file' ? '#ffffff' : '#64748b',
                        cursor: 'pointer'
                      }}
                    >
                      📁 Unggah File
                    </button>
                    <button
                      type="button"
                      onClick={() => setImageInputMode('url')}
                      style={{
                        padding: '4px 10px',
                        fontSize: '11.5px',
                        fontWeight: '700',
                        borderRadius: '6px',
                        border: '1px solid #cbd5e1',
                        backgroundColor: imageInputMode === 'url' ? '#d97706' : '#ffffff',
                        color: imageInputMode === 'url' ? '#ffffff' : '#64748b',
                        cursor: 'pointer'
                      }}
                    >
                      🔗 Link URL
                    </button>
                  </div>
                </div>

                {imageInputMode === 'file' ? (
                  <div>
                    <input
                      type="file"
                      ref={fileInputRef}
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      onChange={handleFileSelect}
                      style={{ display: 'none' }}
                    />

                    {imagePreviewUrl ? (
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '16px',
                        backgroundColor: '#ffffff',
                        border: '1.5px solid #cbd5e1',
                        borderRadius: '12px',
                        padding: '12px',
                        position: 'relative'
                      }}>
                        <img
                          src={imagePreviewUrl}
                          alt="Pratinjau"
                          style={{
                            width: '100px',
                            height: '75px',
                            objectFit: 'cover',
                            borderRadius: '8px',
                            border: '1px solid #e2e8f0'
                          }}
                        />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <CheckCircle size={15} style={{ color: '#059669' }} />
                            <span style={{ fontSize: '13px', fontWeight: '800', color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {imageFileName || 'File Gambar Terpilih'}
                            </span>
                          </div>
                          {imageFileSize && (
                            <span style={{ fontSize: '11.5px', color: '#64748b' }}>
                              Ukuran: {imageFileSize} &bull; Tersimpan di IndexedDB
                            </span>
                          )}
                          <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              style={{
                                fontSize: '11.5px',
                                fontWeight: '700',
                                color: '#d97706',
                                background: 'none',
                                border: 'none',
                                padding: 0,
                                cursor: 'pointer',
                                textDecoration: 'underline'
                              }}
                            >
                              Ganti Gambar
                            </button>
                            <button
                              type="button"
                              onClick={handleRemoveImage}
                              style={{
                                fontSize: '11.5px',
                                fontWeight: '700',
                                color: '#dc2626',
                                background: 'none',
                                border: 'none',
                                padding: 0,
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '3px'
                              }}
                            >
                              <Trash2 size={12} /> Hapus
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        style={{
                          border: '2px dashed #cbd5e1',
                          borderRadius: '12px',
                          padding: '24px 16px',
                          textAlign: 'center',
                          backgroundColor: '#ffffff',
                          cursor: 'pointer',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#d97706'; e.currentTarget.style.backgroundColor = '#fffbeb'; }}
                        onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#cbd5e1'; e.currentTarget.style.backgroundColor = '#ffffff'; }}
                      >
                        <Upload size={32} style={{ color: '#d97706', margin: '0 auto 8px auto' }} />
                        <div style={{ fontSize: '13.5px', fontWeight: '800', color: '#1e293b' }}>
                          Klik untuk Memilih File Foto / Gambar
                        </div>
                        <span style={{ fontSize: '11.5px', color: '#64748b' }}>
                          Mendukung PNG, JPG, JPEG, WEBP (Otomatis dioptimasi dan disimpan ke IndexedDB)
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div>
                    <input
                      type="url"
                      placeholder="https://example.com/foto-adat-lampung.jpg"
                      value={formData.gambar}
                      onChange={(e) => {
                        setFormData({ ...formData, gambar: e.target.value });
                        setImagePreviewUrl(e.target.value);
                      }}
                      style={{
                        width: '100%',
                        padding: '10px 14px',
                        borderRadius: '10px',
                        border: '1.5px solid #cbd5e1',
                        fontSize: '13px',
                        outline: 'none',
                        boxSizing: 'border-box'
                      }}
                    />
                    {imagePreviewUrl && (
                      <div style={{ marginTop: '10px' }}>
                        <img
                          src={imagePreviewUrl}
                          alt="Pratinjau URL"
                          style={{ maxHeight: '120px', borderRadius: '8px', objectFit: 'cover' }}
                          onError={() => setErrorMsg('URL gambar tidak valid atau tidak dapat dimuat.')}
                        />
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Row 5: Ringkasan Singkat */}
              <div>
                <label style={{ display: 'block', fontSize: '12.5px', fontWeight: '800', color: '#1e293b', marginBottom: '6px' }}>
                  Ringkasan Singkat (Lead / Abstrak)
                </label>
                <textarea
                  rows={2}
                  placeholder="Ringkasan 1-2 kalimat untuk kartu artikel dan hasil pencarian..."
                  value={formData.ringkasan}
                  onChange={(e) => setFormData({ ...formData, ringkasan: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    border: '1.5px solid #cbd5e1',
                    fontSize: '13px',
                    outline: 'none',
                    resize: 'vertical',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              {/* Row 6: Isi Artikel Lengkap */}
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '800', color: '#1e293b', marginBottom: '6px' }}>
                  Isi Artikel / Uraian Pengetahuan Lengkap <span style={{ color: '#ef4444' }}>*</span>
                </label>
                <textarea
                  rows={8}
                  placeholder="Tuliskan uraian pengetahuan, sejarah, adat budaya, langkah, deskripsi ilmiah atau ulasan lengkap di sini... (Mendukung paragraf dan format teks)"
                  value={formData.konten}
                  onChange={(e) => setFormData({ ...formData, konten: e.target.value })}
                  required
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '10px',
                    border: '1.5px solid #cbd5e1',
                    fontSize: '13.5px',
                    lineHeight: '1.6',
                    outline: 'none',
                    resize: 'vertical',
                    fontFamily: "'Inter', sans-serif",
                    boxSizing: 'border-box'
                  }}
                />
              </div>
            </form>
          ) : (
            /* TAB PRATINJAU TAMPILAN */
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {imagePreviewUrl ? (
                <img
                  src={imagePreviewUrl}
                  alt={formData.judul || 'Pratinjau'}
                  style={{
                    width: '100%',
                    maxHeight: '260px',
                    objectFit: 'cover',
                    borderRadius: '14px',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.1)'
                  }}
                />
              ) : (
                <div style={{
                  height: '140px',
                  backgroundColor: '#f1f5f9',
                  borderRadius: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#94a3b8',
                  fontSize: '13px',
                  border: '1px dashed #cbd5e1'
                }}>
                  Belum ada gambar yang diunggah
                </div>
              )}

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{
                  fontSize: '11px',
                  fontWeight: '800',
                  color: '#b45309',
                  backgroundColor: '#fffbeb',
                  border: '1px solid #fde68a',
                  padding: '3px 10px',
                  borderRadius: '12px'
                }}>
                  🏷️ {formData.kategori}
                </span>
                <span style={{
                  fontSize: '11px',
                  fontWeight: '700',
                  color: '#0369a1',
                  backgroundColor: '#e0f2fe',
                  border: '1px solid #bae6fd',
                  padding: '3px 10px',
                  borderRadius: '12px'
                }}>
                  📍 {formData.wilayah}
                </span>
                <span style={{
                  fontSize: '11px',
                  fontWeight: '700',
                  color: formData.status === 'Dipublikasi' ? '#047857' : '#b45309',
                  backgroundColor: formData.status === 'Dipublikasi' ? '#ecfdf5' : '#fef3c7',
                  border: '1px solid',
                  borderColor: formData.status === 'Dipublikasi' ? '#a7f3d0' : '#fde68a',
                  padding: '3px 10px',
                  borderRadius: '12px'
                }}>
                  {formData.status}
                </span>
              </div>

              <h2 style={{ fontSize: '22px', fontWeight: '800', color: '#0f172a', margin: '4px 0', fontFamily: 'Georgia, serif' }}>
                {formData.judul || 'Judul Artikel Masih Kosong'}
              </h2>

              <div style={{ fontSize: '12px', color: '#64748b' }}>
                Penulis: <strong>{formData.penulis || 'Redaksi'}</strong> &bull; {formData.referensi && `Sumber: ${formData.referensi}`}
              </div>

              {formData.ringkasan && (
                <div style={{
                  backgroundColor: '#f8fafc',
                  borderLeft: '4px solid #d97706',
                  padding: '12px 16px',
                  borderRadius: '0 8px 8px 0',
                  fontSize: '13.5px',
                  color: '#334155',
                  fontStyle: 'italic',
                  lineHeight: 1.5
                }}>
                  {formData.ringkasan}
                </div>
              )}

              <div style={{
                fontSize: '14px',
                color: '#1e293b',
                lineHeight: '1.7',
                whiteSpace: 'pre-wrap',
                marginTop: '10px'
              }}>
                {formData.konten || 'Uraian artikel belum diisi...'}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div style={{
          backgroundColor: '#f8fafc',
          borderTop: '1px solid #e2e8f0',
          padding: '16px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          gap: '12px'
        }}>
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            style={{
              padding: '10px 18px',
              borderRadius: '10px',
              border: '1.5px solid #cbd5e1',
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
            form="article-editor-form"
            disabled={isSubmitting}
            style={{
              padding: '10px 22px',
              borderRadius: '10px',
              border: 'none',
              backgroundColor: '#d97706',
              color: '#ffffff',
              fontSize: '13px',
              fontWeight: '800',
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              boxShadow: '0 4px 14px rgba(217, 119, 6, 0.25)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            {isSubmitting ? (
              <span>Menyimpan...</span>
            ) : (
              <>
                <CheckCircle size={16} />
                <span>{editData ? 'Simpan Perubahan' : 'Publikasikan Artikel'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ArticleEditorModal;

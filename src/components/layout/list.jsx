import React, { useEffect, useState } from 'react';
import '@/Global.scss';
import '@/styles/App.scss';
import '@/styles/Active.scss';
import { Link } from 'react-router-dom';
import withToggleActive from '@/features/utils/withToggleActive';
import ButtonWithLoading from '@/features/hooks/ButtonWithLoading';
import checkDuplicateArr from '@/features/hooks/checkDuplicateArr';
import SigerIcon from '@/components/common/SigerIcon';
import useAdminAuth from '@/features/hooks/useAdminAuth';
import { Download, Upload, Star, Quote, Volume2, VolumeX } from 'lucide-react';

let arrSpecies = [];

const getPdfUrlForBook = (title) => {
  const lower = (title || '').toLowerCase();
  if (lower.includes('radin intan')) return '/pdf/radin_intan_ii.pdf';
  if (lower.includes('aksara') || lower.includes('kaganga')) return '/pdf/aksara_lampung_kaganga.pdf';
  if (lower.includes('cerita rakyat') || lower.includes('legenda')) return '/pdf/cerita_rakyat_lampung.pdf';
  if (lower.includes('adat') || lower.includes('saibatin')) return '/pdf/adat_kebudayaan_lampung.pdf';
  if (lower.includes('krakatau') || lower.includes('geologi')) return '/pdf/krakatau_geologi_lampung.pdf';
  if (lower.includes('kuliner') || lower.includes('kudapan') || lower.includes('kue') || lower.includes('minuman')) return '/pdf/kuliner_kudapan_lampung.pdf';
  return '/pdf/radin_intan_ii.pdf';
};

const List = ({ isActive, toggleActive, ...props }) => {
  const { dinosaurus, deskripsi, lokasi, periode } = props;
  const species = dinosaurus.split(' ').join('').toLocaleLowerCase();
  
  arrSpecies.push(species);
  const noDuplicateArr = checkDuplicateArr(arrSpecies);

  const { isAdmin } = useAdminAuth();
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [showCiteModal, setShowCiteModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [customPdfName, setCustomPdfName] = useState('');
  const [pdfFileUrl, setPdfFileUrl] = useState('');

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('book_bookmarks') || '[]');
    setIsBookmarked(saved.includes(dinosaurus));

    // Check if custom PDF uploaded for this book
    const savedPdfs = JSON.parse(localStorage.getItem('uploaded_pdfs') || '{}');
    if (savedPdfs[species]) {
      setPdfFileUrl(savedPdfs[species]);
    } else {
      setPdfFileUrl(getPdfUrlForBook(dinosaurus));
    }
  }, [dinosaurus, species]);

  const toggleBookmark = (e) => {
    e.stopPropagation();
    const saved = JSON.parse(localStorage.getItem('book_bookmarks') || '[]');
    let updated;
    if (saved.includes(dinosaurus)) {
      updated = saved.filter(item => item !== dinosaurus);
      setIsBookmarked(false);
    } else {
      updated = [...saved, dinosaurus];
      setIsBookmarked(true);
    }
    localStorage.setItem('book_bookmarks', JSON.stringify(updated));
  };

  const handleSpeak = (e) => {
    e.stopPropagation();
    if (!('speechSynthesis' in window)) {
      alert('Fitur Audio Narasi tidak didukung oleh browser Anda.');
      return;
    }

    if (isPlayingAudio) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
    } else {
      window.speechSynthesis.cancel();
      const textToRead = `${dinosaurus}. Kategori: ${periode}. ${deskripsi}`;
      const utterance = new SpeechSynthesisUtterance(textToRead);
      utterance.lang = 'id-ID';
      utterance.rate = 0.95;
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);
      setIsPlayingAudio(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handlePdfFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        alert('Mohon pilih berkas dengan format .PDF saja!');
        return;
      }
      const url = URL.createObjectURL(file);
      setPdfFileUrl(url);
      setCustomPdfName(file.name);

      const savedPdfs = JSON.parse(localStorage.getItem('uploaded_pdfs') || '{}');
      savedPdfs[species] = url;
      localStorage.setItem('uploaded_pdfs', JSON.stringify(savedPdfs));

      alert(`Berkas PDF "${file.name}" berhasil diunggah untuk buku: ${dinosaurus}!`);
      setShowUploadModal(false);
    }
  };

  const citeAPA = `${dinosaurus}. (2024). ${lokasi}: Ensiklopedia Pustaka Lampung.`;
  const citeMLA = `"${dinosaurus}." Ensiklopedia Lampung, ${lokasi}, 2024.`;

  return (
    <div className='scholar-paper-card' style={{
      width: '100%',
      backgroundColor: '#ffffff',
      border: '1px solid #e2e8f0',
      borderLeft: '4px solid #f59e0b',
      borderRadius: '12px',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      marginBottom: '16px',
      boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)'
    }}>
      {/* Scholar Title Header with Siger Accent */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <SigerIcon width={20} height={16} />
            <span style={{ fontSize: '11px', color: '#b45309', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              LITERATUR LAMPUNG
            </span>
          </div>
          <Link 
            to={`/ensiklopedia-lampung/details/${species}`}
            style={{ fontSize: '17px', fontWeight: '800', color: '#1d4ed8', textDecoration: 'none', lineHeight: '1.4', fontFamily: 'Georgia, serif' }}
          >
            {dinosaurus}
          </Link>
        </div>
        <span style={{ fontSize: '11.5px', color: '#92400e', backgroundColor: '#fffbeb', padding: '4px 10px', borderRadius: '8px', border: '1px solid #fde68a', whiteSpace: 'nowrap', fontWeight: '700' }}>
          {periode}
        </span>
      </div>

      {/* Academic Author & Metadata Line */}
      <div style={{ fontSize: '12.5px', color: '#047857', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
        <span style={{ color: '#334155' }}>{lokasi}</span> &bull; <span style={{ color: '#dc2626', fontWeight: '700', backgroundColor: '#fef2f2', padding: '2px 8px', borderRadius: '4px', border: '1px solid #fecaca' }}>📄 Berkas PDF Resmi</span>
      </div>

      {/* Abstract Snippet */}
      <div style={{ fontSize: '13.5px', color: '#475569', lineHeight: '1.65', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        <strong style={{ color: '#0f172a' }}>Ringkasan Buku: </strong>{deskripsi}
      </div>

      {/* Google Scholar Style Action Buttons Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', paddingTop: '10px', borderTop: '1px solid #f1f5f9', marginTop: '6px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <a
            href={pdfFileUrl}
            download={`${dinosaurus}.pdf`}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              backgroundColor: '#059669',
              color: '#ffffff',
              padding: '6px 12px',
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: '700',
              textDecoration: 'none',
              boxShadow: '0 2px 6px rgba(5, 150, 105, 0.25)'
            }}
          >
            <Download size={14} style={{ color: '#ffffff' }} />
            Unduh PDF
          </a>

          {/* Upload PDF Only Visible when Admin is Logged In */}
          {isAdmin && (
            <button
              onClick={() => setShowUploadModal(true)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: '#eff6ff',
                color: '#1d4ed8',
                border: '1px solid #bfdbfe',
                padding: '6px 12px',
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: '700',
                cursor: 'pointer'
              }}
            >
              <Upload size={14} style={{ color: '#1d4ed8' }} />
              Upload PDF
            </button>
          )}

          <button 
            onClick={toggleBookmark}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: 'transparent',
              border: 'none',
              color: isBookmarked ? '#d97706' : '#64748b',
              fontSize: '12.5px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            <Star size={15} fill={isBookmarked ? '#d97706' : 'none'} style={{ color: isBookmarked ? '#d97706' : '#64748b' }} />
            {isBookmarked ? "Tersimpan" : "Simpan"}
          </button>

          <button 
            onClick={() => setShowCiteModal(!showCiteModal)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: 'transparent',
              border: 'none',
              color: '#64748b',
              fontSize: '12.5px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            <Quote size={15} style={{ color: '#d97706' }} />
            Kutip
          </button>

          <button 
            onClick={handleSpeak}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: 'transparent',
              border: 'none',
              color: isPlayingAudio ? '#d97706' : '#64748b',
              fontSize: '12.5px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            {isPlayingAudio ? <VolumeX size={15} style={{ color: '#d97706' }} /> : <Volume2 size={15} />}
            {isPlayingAudio ? "Henti Audio" : "Dengar Audio"}
          </button>
        </div>

        <div style={{ minWidth: '130px' }}>
          <ButtonWithLoading 
            icon="document-text" 
            name="BACA BUKU" 
            type='gif' 
            event='blur' 
            timeout='5000' 
            usePlants={false}
            data={noDuplicateArr} 
            page={`/ensiklopedia-lampung/details/${species}`} 
          />
        </div>
      </div>

      {/* Cite Modal Popup */}
      {showCiteModal && (
        <div style={{
          backgroundColor: '#fffbeb',
          border: '1px solid #fde68a',
          borderRadius: '8px',
          padding: '14px',
          marginTop: '8px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', fontWeight: '700', color: '#92400e' }}>Format Sitasi / Kutipan Buku Lampung</span>
            <button onClick={() => setShowCiteModal(false)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '16px' }}>✕</button>
          </div>
          <div style={{ fontSize: '12px', color: '#334155' }}>
            <strong style={{ color: '#047857' }}>APA:</strong> <em>{citeAPA}</em>
          </div>
          <div style={{ fontSize: '12px', color: '#334155' }}>
            <strong style={{ color: '#1d4ed8' }}>MLA:</strong> <em>{citeMLA}</em>
          </div>
        </div>
      )}

      {/* PDF Upload Modal Popup */}
      {showUploadModal && isAdmin && (
        <div style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #cbd5e1',
          borderRadius: '8px',
          padding: '16px',
          marginTop: '8px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ fontSize: '13px', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Upload size={16} style={{ color: '#1d4ed8' }} />
              Upload Naskah Berkas PDF untuk: {dinosaurus}
            </strong>
            <button onClick={() => setShowUploadModal(false)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '16px' }}>✕</button>
          </div>
          <p style={{ fontSize: '12px', color: '#475569', margin: 0 }}>
            Pilih file berkas `.pdf` dari komputer/perangkat Anda untuk mengganti dokumen PDF buku ini.
          </p>
          <input 
            type="file" 
            accept="application/pdf"
            onChange={handlePdfFileUpload}
            style={{ fontSize: '12.5px', color: '#0f172a', padding: '6px', backgroundColor: '#ffffff', border: '1px solid #cbd5e1', borderRadius: '6px' }}
          />
          {customPdfName && (
            <span style={{ fontSize: '11.5px', color: '#047857', fontWeight: '600' }}>
              ✓ Terunggah: {customPdfName}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default withToggleActive(List);
import React, { useState, useEffect } from 'react';
import DOMpurify from 'dompurify';
import { BookOpen, Quote, Volume2, VolumeX, Star, ListFilter } from 'lucide-react';

const SpeciesDetail = (props, id) => {
  const { 
    usia_terpanjang, tinggi, tentang_penemu, teknik_berburu, teknik_pertahanan, 
    predator, periode, penemu, panjang, nama, mangsa, makanan, lokasi_fosil, 
    kecepatan_lari, hidup, habitat, fosil_ditemukan_di, deskripsi, ciri_khusus, berat, article 
  } = props.id;
  
  const [cleanHTML, setCleanHTML] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showCiteBox, setShowCiteBox] = useState(false);

  // Calculate estimated reading time
  const plainText = (article || '').replace(/<[^>]+>/g, ' ');
  const wordCount = plainText.split(/\s+/).filter(Boolean).length;
  const readingTimeMinutes = Math.max(1, Math.ceil(wordCount / 200));
  
  useEffect(() => {
   const sanitizedHTML = DOMpurify.sanitize(article);
   setCleanHTML(sanitizedHTML);

   const saved = JSON.parse(localStorage.getItem('book_bookmarks') || '[]');
   setIsBookmarked(saved.includes(nama));

   return () => {
     if ('speechSynthesis' in window) {
       window.speechSynthesis.cancel();
     }
   };
  }, [article, nama]);

  const toggleBookmark = () => {
    const saved = JSON.parse(localStorage.getItem('book_bookmarks') || '[]');
    let updated;
    if (saved.includes(nama)) {
      updated = saved.filter(item => item !== nama);
      setIsBookmarked(false);
    } else {
      updated = [...saved, nama];
      setIsBookmarked(true);
    }
    localStorage.setItem('book_bookmarks', JSON.stringify(updated));
  };

  const handleToggleSpeech = () => {
    if (!('speechSynthesis' in window)) {
      alert('Fitur Audio Narasi tidak didukung oleh browser Anda.');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      window.speechSynthesis.cancel();
      const textToRead = `${nama} karya ${penemu}. ${deskripsi}. Ringkasan Artikel: ${plainText.substring(0, 500)}`;
      const utterance = new SpeechSynthesisUtterance(textToRead);
      utterance.lang = 'id-ID';
      utterance.rate = 0.95;

      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  const apaCitation = `${penemu}. (${hidup}). ${nama}. ${lokasi_fosil}. ISBN: ${berat}.`;
  const mlaCitation = `${penemu}. "${nama}." ${lokasi_fosil}, ${hidup}. ${panjang}.`;
  const bibtexCitation = `@article{${nama.toLowerCase().replace(/\s+/g, '')}${hidup},\n  author = {${penemu}},\n  title = {${nama}},\n  publisher = {${lokasi_fosil}},\n  year = {${hidup}}\n}`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>
      {/* Academic Scholar Actions Header - Light Theme */}
      <div style={{
        width: '100%',
        backgroundColor: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        padding: '14px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.04)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#475569', fontSize: '13px' }}>
          <BookOpen size={20} style={{ color: '#047857' }} />
          <span>Panjang Naskah: <strong style={{ color: '#0f172a' }}>{wordCount} Kata (~{readingTimeMinutes} Menit)</strong></span>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => setShowCiteBox(!showCiteBox)}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: '1px solid #1d4ed8',
              backgroundColor: '#eff6ff',
              color: '#1d4ed8',
              fontSize: '12.5px',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Quote size={16} />
            Kutip Jurnal
          </button>

          <button
            onClick={handleToggleSpeech}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: isSpeaking ? '1px solid #d97706' : '1px solid #e2e8f0',
              backgroundColor: isSpeaking ? '#fffbeb' : '#ffffff',
              color: isSpeaking ? '#b45309' : '#475569',
              fontSize: '12.5px',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            {isSpeaking ? <VolumeX size={16} /> : <Volume2 size={16} />}
            {isSpeaking ? "Hentikan Narasi" : "Dengar Audio"}
          </button>

          <button
            onClick={toggleBookmark}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: isBookmarked ? '1px solid #d97706' : '1px solid #e2e8f0',
              backgroundColor: isBookmarked ? '#fffbeb' : '#ffffff',
              color: isBookmarked ? '#b45309' : '#475569',
              fontSize: '12.5px',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Star size={16} fill={isBookmarked ? '#d97706' : 'none'} style={{ color: isBookmarked ? '#d97706' : '#64748b' }} />
            {isBookmarked ? "Tersimpan" : "Simpan"}
          </button>
        </div>
      </div>

      {/* Citation Box Modal - Light Theme */}
      {showCiteBox && (
        <div style={{
          backgroundColor: '#fffbeb',
          border: '1px solid #fde68a',
          borderRadius: '12px',
          padding: '18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #fef3c7', paddingBottom: '8px' }}>
            <span style={{ fontSize: '13.5px', fontWeight: '800', color: '#92400e' }}>📚 Formatter Sitasi & Kutipan Akademik</span>
            <button onClick={() => setShowCiteBox(false)} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '16px' }}>✕</button>
          </div>
          <div style={{ fontSize: '12.5px', color: '#334155' }}>
            <strong style={{ color: '#047857' }}>APA Format:</strong><br />
            <code style={{ backgroundColor: '#ffffff', padding: '6px 10px', borderRadius: '6px', display: 'block', marginTop: '4px', border: '1px solid #fde68a' }}>{apaCitation}</code>
          </div>
          <div style={{ fontSize: '12.5px', color: '#334155' }}>
            <strong style={{ color: '#1d4ed8' }}>MLA Format:</strong><br />
            <code style={{ backgroundColor: '#ffffff', padding: '6px 10px', borderRadius: '6px', display: 'block', marginTop: '4px', border: '1px solid #fde68a' }}>{mlaCitation}</code>
          </div>
          <div style={{ fontSize: '12.5px', color: '#334155' }}>
            <strong style={{ color: '#b45309' }}>BibTeX:</strong><br />
            <pre style={{ backgroundColor: '#ffffff', padding: '8px 10px', borderRadius: '6px', marginTop: '4px', fontSize: '12px', overflowX: 'auto', color: '#475569', border: '1px solid #fde68a' }}>{bibtexCitation}</pre>
          </div>
        </div>
      )}

      {/* Academic Paper Metadata Table - Light Theme */}
      <div style={{
        backgroundColor: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.04)'
      }}>
        <h3 style={{ fontSize: '15px', fontWeight: '800', color: '#0f172a', borderBottom: '1px solid #e2e8f0', paddingBottom: '8px', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ListFilter size={20} style={{ color: '#1d4ed8' }} />
          Spesifikasi Katalogs & Data Jurnal
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
          <div style={{ backgroundColor: '#f8fafc', padding: '10px 14px', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
            <span style={{ fontSize: '11.5px', color: '#64748b', display: 'block', marginBottom: '2px' }}>✍️ Penulis / Peneliti Utama</span>
            <strong style={{ fontSize: '13.5px', color: '#0f172a' }}>{penemu}</strong>
          </div>
          <div style={{ backgroundColor: '#f8fafc', padding: '10px 14px', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
            <span style={{ fontSize: '11.5px', color: '#64748b', display: 'block', marginBottom: '2px' }}>🏛️ Institusi Penerbit</span>
            <strong style={{ fontSize: '13.5px', color: '#0f172a' }}>{lokasi_fosil}</strong>
          </div>
          <div style={{ backgroundColor: '#f8fafc', padding: '10px 14px', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
            <span style={{ fontSize: '11.5px', color: '#64748b', display: 'block', marginBottom: '2px' }}>📂 Kategori / Subjek Riset</span>
            <strong style={{ fontSize: '13.5px', color: '#1d4ed8' }}>{periode}</strong>
          </div>
          <div style={{ backgroundColor: '#f8fafc', padding: '10px 14px', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
            <span style={{ fontSize: '11.5px', color: '#64748b', display: 'block', marginBottom: '2px' }}>📅 Tahun Terbit & Publikasi</span>
            <strong style={{ fontSize: '13.5px', color: '#0f172a' }}>{hidup}</strong>
          </div>
          <div style={{ backgroundColor: '#f8fafc', padding: '10px 14px', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
            <span style={{ fontSize: '11.5px', color: '#64748b', display: 'block', marginBottom: '2px' }}>📖 Halaman / Volume</span>
            <strong style={{ fontSize: '13.5px', color: '#0f172a' }}>{panjang}</strong>
          </div>
          <div style={{ backgroundColor: '#f8fafc', padding: '10px 14px', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
            <span style={{ fontSize: '11.5px', color: '#64748b', display: 'block', marginBottom: '2px' }}>🗣️ Bahasa Naskah</span>
            <strong style={{ fontSize: '13.5px', color: '#0f172a' }}>{tinggi}</strong>
          </div>
          <div style={{ backgroundColor: '#f8fafc', padding: '10px 14px', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
            <span style={{ fontSize: '11.5px', color: '#64748b', display: 'block', marginBottom: '2px' }}>🔢 ISBN / DOI Kode</span>
            <strong style={{ fontSize: '13.5px', color: '#0f172a' }}>{berat}</strong>
          </div>
          <div style={{ backgroundColor: '#f8fafc', padding: '10px 14px', borderRadius: '8px', border: '1px solid #f1f5f9' }}>
            <span style={{ fontSize: '11.5px', color: '#64748b', display: 'block', marginBottom: '2px' }}>📍 Wilayah / Lokasi Riset</span>
            <strong style={{ fontSize: '13.5px', color: '#0f172a' }}>{fosil_ditemukan_di}</strong>
          </div>
        </div>
      </div>

      {/* Main Journal Article Content - Light Theme */}
      <div style={{
        backgroundColor: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        padding: '28px',
        display: 'flex',
        flexDirection: 'column',
        gap: '18px',
        boxShadow: '0 4px 16px rgba(0,0,0,0.04)'
      }}>
        <h2 style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a', borderBottom: '3px solid #1d4ed8', paddingBottom: '10px', margin: 0, fontFamily: 'Georgia, serif' }}>
          Teks Lengkap & Ulasan Naskah Jurnal
        </h2>
        <div
          style={{ fontSize: '15px', color: '#334155', lineHeight: '1.85', fontFamily: 'Georgia, serif', textAlign: 'justify' }}
          dangerouslySetInnerHTML={{ __html: cleanHTML }}
        />
      </div>
    </div>
  );
};

export default SpeciesDetail;
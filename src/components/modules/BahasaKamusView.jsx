import React, { useState } from 'react';
import { BAHASA_AKSARA_DICTIONARY } from '@/data/ensiklopediaData';
import PdfCategoryWidget from '@/components/common/PdfCategoryWidget';
import tapisCategoryBg from '@/assets/image/tapis_category_bg.png';
import SigerIcon from '@/components/common/SigerIcon';
import { Waves, Mountain, Volume2, BookOpen, MessageSquare } from 'lucide-react';

const DIALECT_CLASSIFICATIONS = [
  {
    code: 'Dialek A (Api / Belalau / Pesisir)',
    penutur: 'Dipakai oleh Ulun Lampung Saibatin & beberapa kelompok Pepadun (Pubian, Way Kanan)',
    wilayah: 'Lampung Barat, Pesisir Barat, Tanggamus, Lampung Selatan, Pesawaran, Way Kanan, Ranau',
    fonologi: 'Mempertahankan vokal /a/ pada akhir kata (misal: "Mangan", "Lamban", "Sikam").',
    ciriKhusus: 'Pelafalan vokal terbuka dan jernih, variasi kosa kata bertema bahari dan kebudayaan perbukitan.',
    icon: <Waves size={20} style={{ color: '#2563eb' }} />
  },
  {
    code: 'Dialek O (Nyow / Abung / Menggala)',
    penutur: 'Dipakai oleh Ulun Lampung Pepadun (Abung Siwo Mego & Tulang Bawang Mego Pak)',
    wilayah: 'Lampung Utara, Tulang Bawang, Tulang Bawang Barat, Lampung Tengah, Menggala',
    fonologi: 'Terjadi fenomena vokal harmoni di mana vokal /a/ terbuka berubah menjadi /o/ (misal: "Mano", "Nuwo", "Ikam").',
    ciriKhusus: 'Penggunaan artikulasi velar yang khas, variasi kosa kata adat musyawarah dan ritual Begawi.',
    icon: <Mountain size={20} style={{ color: '#d97706' }} />
  }
];

const GRAMMAR_RULES = [
  { pilar: 'Kata Ganti Orang (Pronomina)', deskripsi: 'Penyebutan "Saya" menggunakan Nyak/Sikam (Dialek A) dan Nyak/Ikam (Dialek O). Untuk gelar kehormatan penyimbang adat menggunakan Puskam / Metei.' },
  { pilar: 'Fononemia & Alofon', deskripsi: 'Huruf "R" dalam bahasa Lampung sebagian besar diucapkan secara guttural (bunyi cadel velar /gh/ atau /gq/) seperti ucapan huruf ghain (غ).' },
  { pilar: 'Ragam Bahasa Adat', deskripsi: 'Mengenal ragam halus (Halus / Merendah) untuk majelis adat dan ragam biasa (Kasar / Biasa) untuk percakapan sehari-hari sesama sebaya.' }
];

const BahasaKamusView = () => {
  const [activeSubTab, setActiveSubTab] = useState('kamus'); // 'kamus' | 'dialek'
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDict = BAHASA_AKSARA_DICTIONARY.filter(item =>
    item.ind.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.lmpA.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.lmpO.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'id-ID';
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%' }}>
      {/* Main Banner */}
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
          <span style={{ fontSize: '11px', fontWeight: '800', color: '#fef08a', textTransform: 'uppercase', letterSpacing: '1px', backgroundColor: 'rgba(255,255,255,0.15)', padding: '4px 12px', borderRadius: '4px', border: '1px solid rgba(254,240,138,0.4)', backdropFilter: 'blur(4px)' }}>
            Ensiklopedia Bahasa & Sastra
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
            Kajian Linguistik Dialek Api & Nyow, Tata Bahasa & Kamus Digital
          </h2>
        </div>

        <div style={{
          width: '100%',
          height: '2px',
          background: 'linear-gradient(90deg, rgba(254, 240, 138, 0.8) 0%, rgba(217, 119, 6, 0.6) 50%, rgba(254, 240, 138, 0.1) 100%)',
          borderRadius: '2px',
          margin: '2px 0 6px 0'
        }} />

        <p style={{ fontSize: '13.5px', color: '#f1f5f9', margin: 0, lineHeight: 1.6, textShadow: '0 1px 2px rgba(0,0,0,0.3)', maxWidth: '900px' }}>
          Dokumentasi kosa kata dan tata bahasa daerah Lampung sesuai rujukan Balai Bahasa Provinsi Lampung (Kemendikbudristek): memuat Kamus Digital Terpadu interaktif dua dialek utama (Dialek A - Api/Belalau & Dialek O - Nyow/Abung), klasifikasi persebaran wilayah penutur, serta pedoman kaidah tata bahasa lisan.
        </p>
      </div>

      {/* Sub Tab Navigation */}
      {/* Sub Tab Navigation */}
      <div style={{ display: 'flex', gap: '8px', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px', overflowX: 'auto' }}>
        {[
          { id: 'kamus', label: 'Kamus Digital (Dialek A & O)', icon: <BookOpen size={14} /> },
          { id: 'dialek', label: 'Klasifikasi Dialek Api vs Nyow & Tata Bahasa', icon: <MessageSquare size={14} /> }
        ].map((tab) => {
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id)}
              style={{
                padding: '10px 18px',
                borderRadius: '10px',
                fontSize: '13px',
                fontWeight: '800',
                cursor: 'pointer',
                border: 'none',
                backgroundColor: isActive ? '#1d4ed8' : '#f1f5f9',
                color: isActive ? '#ffffff' : '#475569',
                transition: 'all 0.2s ease',
                boxShadow: isActive ? '0 4px 12px rgba(29, 78, 216, 0.25)' : 'none',
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              {tab.icon} {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Kamus Digital Interaktif */}
      {activeSubTab === 'kamus' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.03)',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a', margin: 0, fontFamily: 'Georgia, serif', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <BookOpen size={20} style={{ color: '#1d4ed8' }} /> Kamus Digital Bahasa Lampung Dialek Api (A) & Nyow (O)
                </h3>
                <span style={{ fontSize: '12px', color: '#64748b' }}>
                  Standardisasi Kosa Kata Resmi Balai Bahasa Provinsi Lampung
                </span>
              </div>

              <input
                type="text"
                placeholder="Cari kata: Makan, Rumah, Air, Cantik..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  padding: '10px 16px',
                  borderRadius: '20px',
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#f8fafc',
                  fontSize: '13px',
                  width: '280px',
                  outline: 'none'
                }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
              {filteredDict.map(item => (
                <div
                  key={item.id}
                  style={{
                    border: '1px solid #e2e8f0',
                    borderRadius: '14px',
                    padding: '18px',
                    backgroundColor: '#ffffff',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #f1f5f9', paddingBottom: '8px' }}>
                    <span style={{ fontSize: '16px', fontWeight: '800', color: '#0f172a', fontFamily: 'Georgia, serif' }}>
                      {item.ind}
                    </span>
                    <button
                      onClick={() => speakText(item.lmpA)}
                      title="Dengarkan pengucapan audio"
                      style={{ border: 'none', background: '#eff6ff', color: '#1d4ed8', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', fontSize: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                      <Volume2 size={16} />
                    </button>
                  </div>

                  <div style={{ fontSize: '13px', color: '#334155', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ backgroundColor: '#fef2f2', padding: '6px 10px', borderRadius: '6px', borderLeft: '3px solid #ef4444' }}>
                      🔴 <strong>Dialek A (Api / Belalau):</strong> <span style={{ color: '#b91c1c', fontWeight: '800' }}>{item.lmpA}</span>
                    </div>
                    <div style={{ backgroundColor: '#eff6ff', padding: '6px 10px', borderRadius: '6px', borderLeft: '3px solid #3b82f6' }}>
                      🔵 <strong>Dialek O (Nyow / Abung):</strong> <span style={{ color: '#1d4ed8', fontWeight: '800' }}>{item.lmpO}</span>
                    </div>
                  </div>

                  <div style={{
                    fontSize: '12px',
                    color: '#475569',
                    fontStyle: 'italic',
                    backgroundColor: '#f8fafc',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    border: '1px solid #f1f5f9'
                  }}>
                    💬 <strong>Contoh Kalimat:</strong> "{item.contoh}"
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Dialek Api vs Nyow & Tata Bahasa */}
      {activeSubTab === 'dialek' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Dialect Classification Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '16px'
          }}>
            {DIALECT_CLASSIFICATIONS.map((d, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '14px',
                  padding: '20px',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.03)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{d.icon}</div>
                  <h4 style={{ fontSize: '16px', fontWeight: '800', color: '#0f172a', margin: 0 }}>
                    {d.code}
                  </h4>
                </div>

                <div style={{ fontSize: '12.5px', color: '#334155', lineHeight: 1.6 }}>
                  <div><strong>Wilayah Persebaran:</strong> {d.wilayah}</div>
                  <div style={{ marginTop: '4px' }}><strong>Suku & Penutur:</strong> {d.penutur}</div>
                </div>

                <div style={{ backgroundColor: '#fffbeb', padding: '10px 12px', borderRadius: '8px', border: '1px solid #fde68a', fontSize: '12px', color: '#78350f' }}>
                  <strong>Ciri Fonologi:</strong> {d.fonologi}
                </div>
              </div>
            ))}
          </div>

          {/* Grammar & Structural Rules */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            padding: '24px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 14px rgba(0,0,0,0.03)'
          }}>
            <h3 style={{ fontSize: '17px', fontWeight: '800', color: '#0f172a', margin: '0 0 14px 0', fontFamily: 'Georgia, serif' }}>
              📜 Kaidah Tata Bahasa & Etika Pengucapan Bahasa Lampung
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
              {GRAMMAR_RULES.map((g, idx) => (
                <div key={idx} style={{ backgroundColor: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                  <div style={{ fontSize: '13px', fontWeight: '800', color: '#1d4ed8', marginBottom: '4px' }}>
                    {g.pilar}
                  </div>
                  <div style={{ fontSize: '12px', color: '#475569', lineHeight: 1.5 }}>
                    {g.deskripsi}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PDF Reference Books for Bahasa & Sastra */}
      <PdfCategoryWidget categoryName="Bahasa & Sastra" title="📚 Buku Referensi Bahasa, Sastra & Kamus Lampung PDF" />
    </div>
  );
};

export default BahasaKamusView;

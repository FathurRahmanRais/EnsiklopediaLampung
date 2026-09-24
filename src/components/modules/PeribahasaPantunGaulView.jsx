import React, { useState } from 'react';
import { PERIBAHASA_PANTUN_GAUL_DATA } from '@/data/ensiklopediaData';
import PdfCategoryWidget from '@/components/common/PdfCategoryWidget';
import tapisCategoryBg from '@/assets/image/tapis_category_bg.png';
import SigerIcon from '@/components/common/SigerIcon';

const PeribahasaPantunGaulView = () => {
  const [activeSubTab, setActiveSubTab] = useState('peribahasa'); // 'peribahasa' | 'pantun' | 'gaul'
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredPeribahasa = PERIBAHASA_PANTUN_GAUL_DATA.peribahasa.filter(item =>
    item.ungkapan.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.artian.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.kategori.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredPantun = PERIBAHASA_PANTUN_GAUL_DATA.pantun.filter(item =>
    item.baitLampung.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.terjemahan.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.jenis.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredGaul = PERIBAHASA_PANTUN_GAUL_DATA.bahasaGaul.filter(item =>
    item.istilah.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.arti.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.contoh.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%' }}>
      {/* Header Banner */}
      <div style={{
        backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.90) 0%, rgba(180, 83, 9, 0.88) 100%), url(${tapisCategoryBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        color: '#ffffff',
        borderRadius: '16px',
        padding: '28px 32px',
        border: '1.5px solid #fde68a',
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.14)',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: '800', color: '#fef08a', textTransform: 'uppercase', letterSpacing: '1px', backgroundColor: 'rgba(255,255,255,0.15)', padding: '4px 12px', borderRadius: '4px', border: '1px solid rgba(254,240,138,0.4)', backdropFilter: 'blur(4px)' }}>
            Ensiklopedia Peribahasa & Pantun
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
            Khazanah Peribahasa Adat, Sastra Lisan (Segata/Pisaan) & Bahasa Khas
          </h2>
        </div>

        <div style={{
          width: '100%',
          height: '2px',
          background: 'linear-gradient(90deg, rgba(254, 240, 138, 0.8) 0%, rgba(217, 119, 6, 0.6) 50%, rgba(254, 240, 138, 0.1) 100%)',
          borderRadius: '2px',
          margin: '2px 0 6px 0'
        }} />

        <p style={{ fontSize: '13.5px', color: '#f1f5f9', margin: 0, lineHeight: 1.6, maxWidth: '900px', textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}>
          Kumpulan kebudayaan tutur lisan masyarakat Lampung rujukan Balai Bahasa Provinsi Lampung (Kemendikbudristek). Menghadirkan peribahasa dan ungkapan hikmah adat, sastra tutur pantun kebudayaan (Pisaan, Bandung, Wawancan), serta kamus pergaulan khas Lampung.
        </p>
      </div>

      {/* Navigation Filter Tabs & Search Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', borderBottom: '2px solid #e2e8f0', paddingBottom: '12px' }}>
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto' }}>
          {[
            { id: 'peribahasa', label: `📜 Peribahasa (${PERIBAHASA_PANTUN_GAUL_DATA.peribahasa.length})` },
            { id: 'pantun', label: `🎭 Sastra Lisan & Pantun (${PERIBAHASA_PANTUN_GAUL_DATA.pantun.length})` },
            { id: 'gaul', label: `😎 Bahasa Gaul & Prokem (${PERIBAHASA_PANTUN_GAUL_DATA.bahasaGaul.length})` }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id)}
              style={{
                padding: '9px 16px',
                borderRadius: '10px',
                fontSize: '12.5px',
                fontWeight: '800',
                cursor: 'pointer',
                border: 'none',
                backgroundColor: activeSubTab === tab.id ? '#6d28d9' : '#f1f5f9',
                color: activeSubTab === tab.id ? '#ffffff' : '#475569',
                transition: 'all 0.2s ease',
                boxShadow: activeSubTab === tab.id ? '0 4px 12px rgba(109, 40, 217, 0.25)' : 'none',
                whiteSpace: 'nowrap'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <input
          type="text"
          placeholder="Cari kata: Yay, Mak Kawa, Pisaan..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            padding: '9px 16px',
            borderRadius: '20px',
            border: '1px solid #cbd5e1',
            backgroundColor: '#ffffff',
            fontSize: '13px',
            width: '260px',
            outline: 'none'
          }}
        />
      </div>

      {/* SUB-TAB 1: PERIBAHASA */}
      {activeSubTab === 'peribahasa' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '18px' }}>
          {filteredPeribahasa.map((item) => (
            <div
              key={item.id}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '16px',
                padding: '20px',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.03)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                position: 'relative'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '10px', fontWeight: '800', color: '#6d28d9', backgroundColor: '#f3e8ff', padding: '2px 8px', borderRadius: '4px', textTransform: 'uppercase' }}>
                  {item.kategori}
                </span>
                <button
                  onClick={() => handleCopy(`${item.ungkapan} - ${item.artian}`, item.id)}
                  style={{ border: 'none', background: '#f1f5f9', borderRadius: '6px', padding: '4px 8px', fontSize: '11px', cursor: 'pointer', color: '#475569' }}
                >
                  {copiedId === item.id ? '✓ Tersalin' : '📋 Salin'}
                </button>
              </div>

              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a', margin: 0, fontFamily: 'Georgia, serif' }}>
                  "{item.ungkapan}"
                </h3>
              </div>

              <div style={{ backgroundColor: '#f8fafc', padding: '12px', borderRadius: '10px', borderLeft: '4px solid #6d28d9', fontSize: '13px', color: '#334155' }}>
                <strong>Arti:</strong> {item.artian}
              </div>

              <p style={{ fontSize: '12px', color: '#64748b', margin: 0, lineHeight: 1.5 }}>
                💡 <strong>Makna Filosofis:</strong> {item.maknaBudaya}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* SUB-TAB 2: PANTUN / SASTRA LISAN */}
      {activeSubTab === 'pantun' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '18px' }}>
          {filteredPantun.map((item) => (
            <div
              key={item.id}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '16px',
                padding: '22px',
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.03)',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
                backgroundImage: 'linear-gradient(180deg, #ffffff 0%, #faf5ff 100%)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '10.5px', fontWeight: '800', color: '#7c3aed', backgroundColor: '#f3e8ff', padding: '3px 10px', borderRadius: '6px' }}>
                  {item.jenis}
                </span>
                <button
                  onClick={() => handleCopy(`${item.baitLampung}\n\nTerjemahan:\n${item.terjemahan}`, item.id)}
                  style={{ border: 'none', background: '#e9d5ff', borderRadius: '6px', padding: '4px 8px', fontSize: '11px', cursor: 'pointer', color: '#6d28d9', fontWeight: '700' }}
                >
                  {copiedId === item.id ? '✓ Copied' : '📋 Salin Pantun'}
                </button>
              </div>

              <div style={{ backgroundColor: '#ffffff', padding: '14px', borderRadius: '10px', border: '1px dashed #c4b5fd' }}>
                <pre style={{ margin: 0, fontFamily: 'Georgia, serif', fontSize: '13.5px', fontWeight: '600', color: '#1e1b4b', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                  {item.baitLampung}
                </pre>
              </div>

              <div style={{ fontSize: '12.5px', color: '#475569', lineHeight: 1.5 }}>
                <strong style={{ color: '#6d28d9' }}>Terjemahan Indonesia:</strong>
                <pre style={{ margin: '4px 0 0 0', fontFamily: 'inherit', fontSize: '12px', color: '#64748b', whiteSpace: 'pre-wrap' }}>
                  {item.terjemahan}
                </pre>
              </div>

              <div style={{ fontSize: '11.5px', color: '#7c3aed', fontStyle: 'italic', borderTop: '1px solid #f3e8ff', paddingTop: '8px' }}>
                📝 <strong>Konteks Penggunaan:</strong> {item.makna}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SUB-TAB 3: BAHASA GAUL / PROKEM LAMPUNG */}
      {activeSubTab === 'gaul' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
          {filteredGaul.map((item) => (
            <div
              key={item.id}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '16px',
                padding: '20px',
                boxShadow: '0 4px 14px rgba(0,0,0,0.03)',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '10px', fontWeight: '800', color: '#047857', backgroundColor: '#ecfdf5', padding: '2px 8px', borderRadius: '4px' }}>
                  {item.ragam}
                </span>
                <span style={{ fontSize: '10px', color: '#64748b', fontStyle: 'italic' }}>
                  {item.populritas.split('(')[0]}
                </span>
              </div>

              <div>
                <h3 style={{ fontSize: '20px', fontWeight: '900', color: '#6d28d9', margin: 0 }}>
                  "{item.istilah}"
                </h3>
                <div style={{ fontSize: '13px', fontWeight: '700', color: '#0f172a', marginTop: '2px' }}>
                  Meaning: {item.arti}
                </div>
              </div>

              <div style={{ backgroundColor: '#fffbeb', padding: '10px', borderRadius: '8px', border: '1px solid #fef3c7', fontSize: '12.5px', color: '#b45309' }}>
                💬 <strong>Contoh Kalimat:</strong> "{item.contoh}"
              </div>

              <p style={{ fontSize: '11.5px', color: '#64748b', margin: 0, lineHeight: 1.4 }}>
                🔍 <strong>Asal Usul:</strong> {item.asalUsul}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* PDF Reference Books Widget */}
      <PdfCategoryWidget categoryName="Peribahasa & Sastra" title="📚 Buku Referensi Sastra Lisan, Peribahasa & Dialek Lampung PDF" />
    </div>
  );
};

export default PeribahasaPantunGaulView;

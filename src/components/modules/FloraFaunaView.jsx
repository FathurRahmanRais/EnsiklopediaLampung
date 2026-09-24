import React, { useState } from 'react';
import { FLORA_FAUNA_DATA } from '@/data/ensiklopediaData';
import PdfCategoryWidget from '@/components/common/PdfCategoryWidget';
import tapisCategoryBg from '@/assets/image/tapis_category_bg.png';
import SigerIcon from '@/components/common/SigerIcon';
import { Trees, ShieldAlert, Leaf } from 'lucide-react';

const CONSERVATION_PARKS = [
  {
    nama: 'Taman Nasional Way Kambas (TNWK)',
    status: 'Taman Warisan ASEAN (ASEAN Heritage Park)',
    luas: '125.621 Hektar (Lampung Timur)',
    fokus: 'Pusat Konservasi Gajah (PKG), Suaka Rhino Sumatra (SRS), Suaka Tapir & Burung Mentok Rimba',
    deskripsi: 'Taman nasional tertua di Indonesia yang terdiri dari hutan rawa air tawar, padang rumput ilalang, dan hutan pantai pesisir timur.',
    icon: <Trees size={28} style={{ color: '#047857' }} />
  },
  {
    nama: 'Taman Nasional Bukit Barisan Selatan (TNBBS)',
    status: 'Situs Warisan Dunia UNESCO (Tropical Rainforest Heritage of Sumatra)',
    luas: '355.611 Hektar (Lampung Barat, Tanggamus, Pesisir Barat)',
    fokus: 'Benteng Pelindungan Harimau Sumatra, Badak Sumatra, Gajah, & Bunga Bangkai Raksasa',
    deskripsi: 'Bentang alam pegunungan Bukit Barisan yang kaya akan biodiversitas flora ekosistem hutan hujan tropis basah Asia Tenggara.',
    icon: <ShieldAlert size={28} style={{ color: '#b45309' }} />
  },
  {
    nama: 'Kawasan Repong Damar Krui & Kebun Raya Liwa',
    status: 'WBTb Indonesia & Pusat Etnobotani BRIN',
    luas: '86,6 Hektar (Kebun Raya) & Ribuan Hektar Hutan Damar',
    fokus: 'Pohon Damar Mata Kucing (Shorea javanica), Anggrek Liar Pegunungan, & Nepenthes',
    deskripsi: 'Sistem agroforestri purba berbasis kearifan lokal adat Lampung dan pusat riset ex-situ tumbuhan obat tradisional.',
    icon: <Leaf size={28} style={{ color: '#059669' }} />
  }
];

const FloraFaunaView = () => {
  const [activeTab, setActiveTab] = useState('semua'); // 'semua' | 'fauna' | 'flora' | 'taman'
  const [selectedItem, setSelectedItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = FLORA_FAUNA_DATA.filter(item => {
    const matchesSearch = item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.habitat.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.taksonomi.toLowerCase().includes(searchTerm.toLowerCase());
    if (activeTab === 'fauna') return matchesSearch && item.kategori.includes('Fauna');
    if (activeTab === 'flora') return matchesSearch && item.kategori.includes('Flora');
    return matchesSearch;
  });

  const getStatusBadgeStyle = (status) => {
    if (status.includes('Kritis') || status.includes('Critically')) {
      return { bg: '#fee2e2', text: '#991b1b', border: '#fca5a5', label: '🚨 CRITICAL' };
    }
    if (status.includes('Terancam')) {
      return { bg: '#fff7ed', text: '#c2410c', border: '#ffedd5', label: '⚠️ ENDANGERED' };
    }
    return { bg: '#ecfdf5', text: '#047857', border: '#a7f3d0', label: '🌿 PROTECTED' };
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%' }}>
      {/* Header Banner */}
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
            Ensiklopedia Flora & Fauna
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
            Keanekaragaman Hayati, Satwa Endemik & Ekosistem Hutan Lampung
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
          Dokumentasi kekayaan flora dan fauna khas Provinsi Lampung rujukan Taman Nasional Way Kambas (TNWK), Taman Nasional Bukit Barisan Selatan (TNBBS - UNESCO World Heritage), BKSDA Lampung, dan IUCN Red List. Memuat profil satwa langka yang dilindungi, tumbuhan etnobotani, serta kawasan konservasi suaka alam.
        </p>
      </div>

      {/* Navigation Filter Tabs & Search */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', borderBottom: '2px solid #e2e8f0', paddingBottom: '12px' }}>
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto' }}>
          {[
            { id: 'semua', label: '🌿 Semua Kehati' },
            { id: 'fauna', label: '🦣 Fauna Langka & Endemik' },
            { id: 'flora', label: '🌸 Flora & Tumbuhan Khas' },
            { id: 'taman', label: '🏞️ Taman Nasional & Suaka Alam' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '9px 16px',
                borderRadius: '10px',
                fontSize: '12.5px',
                fontWeight: '800',
                cursor: 'pointer',
                border: 'none',
                backgroundColor: activeTab === tab.id ? '#047857' : '#f1f5f9',
                color: activeTab === tab.id ? '#ffffff' : '#475569',
                transition: 'all 0.2s ease',
                boxShadow: activeTab === tab.id ? '0 4px 12px rgba(4, 120, 87, 0.25)' : 'none',
                whiteSpace: 'nowrap'
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab !== 'taman' && (
          <input
            type="text"
            placeholder="Cari Satwa/Flora: Gajah, Badak, Damar..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              padding: '9px 16px',
              borderRadius: '20px',
              border: '1px solid #cbd5e1',
              backgroundColor: '#ffffff',
              fontSize: '13px',
              width: '240px',
              outline: 'none'
            }}
          />
        )}
      </div>

      {/* CONTENT FOR TAB: TAMAN NASIONAL */}
      {activeTab === 'taman' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px' }}>
          {CONSERVATION_PARKS.map((park, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '16px',
                padding: '24px',
                boxShadow: '0 4px 14px rgba(0,0,0,0.03)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{park.icon}</div>
                <div>
                  <span style={{ fontSize: '10px', fontWeight: '800', color: '#047857', textTransform: 'uppercase', backgroundColor: '#ecfdf5', padding: '2px 8px', borderRadius: '4px' }}>
                    {park.status}
                  </span>
                  <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#0f172a', margin: '2px 0 0 0' }}>
                    {park.nama}
                  </h3>
                </div>
              </div>

              <div style={{ fontSize: '12.5px', color: '#334155', lineHeight: 1.6 }}>
                <div>📍 <strong>Luas & Lokasi:</strong> {park.luas}</div>
                <div style={{ marginTop: '4px' }}>🎯 <strong>Fokus Pelindungan:</strong> {park.fokus}</div>
              </div>

              <p style={{ fontSize: '12px', color: '#64748b', margin: 0, backgroundColor: '#f8fafc', padding: '10px', borderRadius: '8px', lineHeight: 1.5 }}>
                {park.deskripsi}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* CONTENT FOR TABS: SEMUA, FAUNA, FLORA */}
      {activeTab !== 'taman' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '18px' }}>
          {filteredData.map((item) => {
            const badge = getStatusBadgeStyle(item.statusKonservasi);
            return (
              <div
                key={item.id}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: '0 4px 14px rgba(0, 0, 0, 0.03)',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  cursor: 'pointer'
                }}
                onClick={() => setSelectedItem(item)}
              >
                <div style={{ position: 'relative', height: '180px', width: '100%', overflow: 'hidden' }}>
                  <img
                    src={item.gambar}
                    alt={item.nama}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    backgroundColor: badge.bg,
                    color: badge.text,
                    border: `1px solid ${badge.border}`,
                    padding: '3px 8px',
                    borderRadius: '6px',
                    fontSize: '10px',
                    fontWeight: '800'
                  }}>
                    {badge.label}
                  </div>
                  <div style={{
                    position: 'absolute',
                    bottom: '10px',
                    right: '12px',
                    backgroundColor: 'rgba(15, 23, 42, 0.75)',
                    color: '#ffffff',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    fontSize: '11px',
                    fontWeight: '600'
                  }}>
                    {item.kategori}
                  </div>
                </div>

                <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '8px', flexGrow: 1 }}>
                  <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#0f172a', margin: 0, fontFamily: 'Georgia, serif' }}>
                    {item.nama}
                  </h3>

                  <div style={{ fontSize: '11.5px', color: '#047857', fontWeight: '700' }}>
                    🔬 {item.taksonomi}
                  </div>

                  <p style={{ fontSize: '12.5px', color: '#475569', margin: 0, lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {item.ringkasan}
                  </p>

                  <div style={{ marginTop: 'auto', paddingTop: '10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #f1f5f9', fontSize: '11.5px', color: '#64748b' }}>
                    <span>📍 {item.habitat.split(',')[0]}</span>
                    <span style={{ color: '#047857', fontWeight: '700' }}>Detail ➔</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Detail Modal Overlay */}
      {selectedItem && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.75)',
          zIndex: 99999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }} onClick={() => setSelectedItem(null)}>
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '20px',
            maxWidth: '650px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto',
            padding: '24px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
              <div>
                <span style={{ fontSize: '11px', fontWeight: '800', color: '#047857', textTransform: 'uppercase', backgroundColor: '#ecfdf5', padding: '3px 10px', borderRadius: '4px' }}>
                  {selectedItem.kategori} &bull; {selectedItem.taksonomi}
                </span>
                <h2 style={{ fontSize: '20px', fontWeight: '800', color: '#0f172a', margin: '6px 0 0 0', fontFamily: 'Georgia, serif' }}>
                  {selectedItem.nama}
                </h2>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                style={{ border: 'none', background: '#f1f5f9', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer', fontWeight: '800', color: '#475569' }}
              >
                ✕
              </button>
            </div>

            <img
              src={selectedItem.gambar}
              alt={selectedItem.nama}
              style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '12px' }}
            />

            <div style={{ backgroundColor: '#f8fafc', padding: '14px', borderRadius: '10px', border: '1px solid #e2e8f0', fontSize: '12.5px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div><strong>Status Konservasi:</strong> <span style={{ color: '#b45309', fontWeight: '700' }}>{selectedItem.statusKonservasi}</span></div>
              <div><strong>Habitat Utama:</strong> {selectedItem.habitat}</div>
              <div><strong>Peran Ekologis:</strong> {selectedItem.peranEkologi}</div>
              <div><strong>Ancaman Utama:</strong> <span style={{ color: '#dc2626' }}>{selectedItem.ancaman}</span></div>
            </div>

            <div style={{ fontSize: '13px', color: '#334155', lineHeight: 1.6 }}>
              <h4 style={{ fontSize: '14px', fontWeight: '800', color: '#0f172a', marginBottom: '6px' }}>Deskripsi Spesies & Habitat:</h4>
              <p style={{ margin: 0 }}>{selectedItem.deskripsi}</p>
            </div>

            <div style={{ backgroundColor: '#ecfdf5', padding: '14px', borderRadius: '10px', border: '1px solid #a7f3d0' }}>
              <h4 style={{ fontSize: '13px', fontWeight: '800', color: '#047857', margin: '0 0 8px 0' }}>💡 Poin Penting Konservasi:</h4>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '12.5px', color: '#065f46' }}>
                {selectedItem.poinPenting.map((pt, idx) => (
                  <li key={idx} style={{ marginBottom: '4px' }}>{pt}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* PDF References Widget */}
      <PdfCategoryWidget categoryName="Alam & Lingkungan" title="📚 Buku Referensi Flora, Fauna & Konservasi Taman Nasional PDF" />
    </div>
  );
};

export default FloraFaunaView;

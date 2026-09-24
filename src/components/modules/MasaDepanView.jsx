import React, { useState } from 'react';
import { LAMPUNG_MASA_DEPAN_DATA } from '@/data/ensiklopediaData';
import PdfCategoryWidget from '@/components/common/PdfCategoryWidget';
import tapisCategoryBg from '@/assets/image/tapis_category_bg.png';

const MasaDepanView = () => {
  const [selectedProject, setSelectedProject] = useState(LAMPUNG_MASA_DEPAN_DATA[0]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%' }}>
      {/* Banner */}
      <div style={{
        backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.90) 0%, rgba(49, 46, 129, 0.88) 100%), url(${tapisCategoryBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderRadius: '16px',
        padding: '26px',
        color: '#ffffff',
        border: '1.5px solid #a5b4fc',
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.2)'
      }}>
        <span style={{ fontSize: '11px', fontWeight: '800', color: '#c7d2fe', textTransform: 'uppercase', letterSpacing: '1px', backgroundColor: 'rgba(255, 255, 255, 0.15)', padding: '3px 10px', borderRadius: '4px', border: '1px solid rgba(199, 210, 254, 0.4)', backdropFilter: 'blur(4px)' }}>
          🚀 Visi & Megaproyek Lampung Masa Depan
        </span>
        <h2 style={{ fontSize: '24px', fontWeight: '800', color: '#ffffff', margin: '10px 0 6px 0', fontFamily: 'Georgia, serif', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
          Masterplan Pembangunan, Inovasi Digital & Transisi Hijau Sang Bumi Ruwa Jurai
        </h2>
        <p style={{ fontSize: '13.5px', color: '#f1f5f9', margin: 0, maxWidth: '800px', lineHeight: 1.6, textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}>
          Mendokumentasikan inisiatif strategis penataan kawasan Bakauheni Harbour City, industri terpadu, bauran energi panas bumi geothermal Ulubelu, hingga kecerdasan buatan untuk preservasi kebudayaan Lampung.
        </p>
      </div>

      {/* Grid: Initiative Cards List + Detailed Card */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        
        {/* Left Initiative Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h3 style={{ fontSize: '15px', fontWeight: '800', color: '#0f172a', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span>🏙️</span> Inisiatif & Megaproyek Strategis:
          </h3>
          {LAMPUNG_MASA_DEPAN_DATA.map(item => {
            const isSelected = selectedProject.id === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setSelectedProject(item)}
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  border: isSelected ? '2px solid #4f46e5' : '1px solid #e2e8f0',
                  backgroundColor: isSelected ? '#eef2ff' : '#ffffff',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  boxShadow: isSelected ? '0 4px 14px rgba(79, 70, 229, 0.15)' : 'none',
                  transition: 'all 0.2s ease'
                }}
              >
                <img
                  src={item.gambar}
                  alt={item.judul}
                  style={{ width: '75px', height: '75px', objectFit: 'cover', borderRadius: '10px' }}
                />
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: '10px', fontWeight: '800', color: '#4338ca', textTransform: 'uppercase' }}>
                    {item.bidang}
                  </span>
                  <h4 style={{ fontSize: '15px', fontWeight: '800', color: '#0f172a', margin: '3px 0' }}>
                    {item.judul}
                  </h4>
                  <span style={{ fontSize: '11px', color: '#64748b' }}>
                    📅 Target: {item.targetTahun} &bull; 📍 {item.lokasi.split(',')[0]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Detail Pane */}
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
          <img
            src={selectedProject.gambar}
            alt={selectedProject.judul}
            style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '12px' }}
          />

          <div>
            <span style={{ fontSize: '11px', fontWeight: '800', color: '#4338ca', backgroundColor: '#eef2ff', padding: '3px 10px', borderRadius: '4px', border: '1px solid #c7d2fe' }}>
              {selectedProject.bidang} &bull; Target: {selectedProject.targetTahun}
            </span>
            <h2 style={{ fontSize: '20px', fontWeight: '800', color: '#0f172a', margin: '8px 0 2px 0', fontFamily: 'Georgia, serif' }}>
              {selectedProject.judul}
            </h2>
            <div style={{ fontSize: '12px', color: '#64748b' }}>
              📍 Wilayah Pelaksanaan: <strong>{selectedProject.lokasi}</strong>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '13.5px', fontWeight: '800', color: '#0f172a', marginBottom: '4px' }}>📌 Deskripsi & Rencana Strategis:</h4>
            <p style={{ fontSize: '13px', color: '#334155', lineHeight: 1.6, margin: 0 }}>
              {selectedProject.deskripsi}
            </p>
          </div>

          <div style={{ backgroundColor: '#f0fdf4', padding: '14px', borderRadius: '10px', border: '1px solid #bbf7d0' }}>
            <h4 style={{ fontSize: '13px', fontWeight: '800', color: '#15803d', margin: '0 0 4px 0' }}>📈 Indikator Dampak Pembangunan:</h4>
            <p style={{ fontSize: '12.5px', color: '#166534', margin: 0, fontWeight: '600' }}>
              {selectedProject.indikatorDampak}
            </p>
          </div>

          {selectedProject.poinStrategis && (
            <div style={{ backgroundColor: '#faf5ff', padding: '14px', borderRadius: '10px', border: '1px solid #e9d5ff' }}>
              <h4 style={{ fontSize: '13px', fontWeight: '800', color: '#7e22ce', margin: '0 0 6px 0' }}>🎯 Pilar Utama Masterplan:</h4>
              <ul style={{ margin: 0, paddingLeft: '20px', fontSize: '12.5px', color: '#6b21a8' }}>
                {selectedProject.poinStrategis.map((pt, idx) => (
                  <li key={idx} style={{ marginBottom: '3px' }}>{pt}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

      </div>

      {/* PDF Reference Books for Lampung Masa Depan */}
      <PdfCategoryWidget categoryName="Lampung Masa Depan" title="📚 Masterplan & Dokumen Perencanaan Masa Depan Lampung PDF" />
    </div>
  );
};

export default MasaDepanView;

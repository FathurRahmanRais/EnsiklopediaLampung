import React, { useState } from 'react';
import { SEJARAH_DATA } from '@/data/ensiklopediaData';
import PdfCategoryWidget from '@/components/common/PdfCategoryWidget';
import ArticleCategoryWidget from '@/components/common/ArticleCategoryWidget';
import tapisCategoryBg from '@/assets/image/tapis_category_bg.png';

import SigerIcon from '@/components/common/SigerIcon';

const SejarahTimelineView = () => {
  const [activeItem, setActiveItem] = useState(SEJARAH_DATA[0]);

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
        color: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: '800', color: '#fef08a', textTransform: 'uppercase', letterSpacing: '1px', backgroundColor: 'rgba(255,255,255,0.15)', padding: '4px 12px', borderRadius: '4px', border: '1px solid rgba(254,240,138,0.4)', backdropFilter: 'blur(4px)' }}>
            Ensiklopedia Sejarah Lampung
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
            Timeline Perjalanan Sejarah & Perjuangan Lampung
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
          Menelusuri rekonstruksi sejarah dari peradaban prasejarah Pugung Raharjo, kejayaan Kerajaan Sekala Brak, perang lada Radin Inten II, hingga kelahiran Provinsi Lampung pada tahun 1964.
        </p>
      </div>

      {/* Horizontal Interactive Timeline Navigator */}
      <div style={{
        display: 'flex',
        gap: '12px',
        overflowX: 'auto',
        paddingBottom: '12px',
        scrollBehavior: 'smooth'
      }}>
        {SEJARAH_DATA.map((item, index) => {
          const isActive = activeItem.id === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveItem(item)}
              style={{
                flexShrink: 0,
                padding: '12px 18px',
                borderRadius: '12px',
                border: isActive ? '2px solid #d97706' : '1px solid #cbd5e1',
                backgroundColor: isActive ? '#fffbeb' : '#ffffff',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: isActive ? '0 4px 14px rgba(217, 119, 6, 0.2)' : '0 2px 4px rgba(0,0,0,0.02)',
                maxWidth: '220px'
              }}
            >
              <span style={{ fontSize: '10px', fontWeight: '800', color: isActive ? '#b45309' : '#64748b', display: 'block' }}>
                {item.tahun}
              </span>
              <div style={{ fontSize: '13px', fontWeight: '700', color: isActive ? '#78350f' : '#0f172a', margin: '2px 0' }}>
                {item.era}
              </div>
              <span style={{ fontSize: '11px', color: '#64748b', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {item.judul}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Timeline Card Detail */}
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        border: '1px solid #e2e8f0',
        padding: '24px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '24px',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.04)'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '12px', fontWeight: '800', color: '#b45309', backgroundColor: '#fffbeb', padding: '4px 12px', borderRadius: '20px', border: '1px solid #fde68a' }}>
              {activeItem.tahun} &bull; {activeItem.era}
            </span>
            <span style={{ fontSize: '12px', color: '#64748b' }}>
              📍 {activeItem.wilayah}
            </span>
          </div>

          <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#0f172a', margin: 0, fontFamily: 'Georgia, serif' }}>
            {activeItem.judul}
          </h3>

          <p style={{ fontSize: '14px', fontWeight: '600', color: '#334155', fontStyle: 'italic', margin: 0 }}>
            "{activeItem.ringkasan}"
          </p>

          <p style={{ fontSize: '13.5px', color: '#475569', lineHeight: '1.7', margin: 0 }}>
            {activeItem.deskripsi}
          </p>

          <div style={{ backgroundColor: '#f8fafc', borderRadius: '10px', padding: '12px 16px', border: '1px solid #e2e8f0', marginTop: '8px' }}>
            <span style={{ fontSize: '11px', fontWeight: '800', color: '#047857', textTransform: 'uppercase' }}>
              💡 Pengaruh Terhadap Kebudayaan Lampung:
            </span>
            <p style={{ fontSize: '12.5px', color: '#334155', margin: '4px 0 0 0' }}>
              Peristiwa ini memperkokoh jatidiri kemasyarakatan Lampung serta memperkaya peninggalan situs dan dokumen warisan budaya.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <img
            src={activeItem.gambar}
            alt={activeItem.judul}
            style={{ width: '100%', height: '260px', objectFit: 'cover', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
          />
          <div style={{ textAlign: 'center', fontSize: '11px', color: '#64748b', fontStyle: 'italic' }}>
            Dokumentasi Ilustratif Kebudayaan & Sejarah {activeItem.era}
          </div>
        </div>
      </div>

      {/* Managed Articles per Category (CRUD & Upload Foto) */}
      <ArticleCategoryWidget categoryName="Sejarah" title="🏛️ Artikel Sejarah & Peradaban Lampung" />

      {/* PDF Reference Books per Category */}
      <PdfCategoryWidget categoryName="Sejarah & Peninggalan" title="📚 Buku Referensi & Dokumen Sejarah Lampung PDF" />
    </div>
  );
};

export default SejarahTimelineView;

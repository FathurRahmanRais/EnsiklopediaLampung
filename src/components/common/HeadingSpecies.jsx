import React from 'react';
import ComponentImages from '@/components/ui/ComponentImages';
import { FileText } from 'lucide-react';

const HeadingSpecies = (props, id) => {
  const { 
    usia_terpanjang, tinggi, tentang_penemu, teknik_berburu, predator, periode, 
    penemu, panjang, nama, mangsa, makanan, lokasi_fosil, kecepatan_lari, 
    hidup, habitat, fosil_ditemukan_di, deskripsi, ciri_khusus, berat, foto_dinosaurus, foto_penemu 
  } = props.id;
  
  return (
   <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%', marginBottom: '20px' }}>
     {/* Academic Journal Title Header - Light Theme */}
     <div style={{
       backgroundColor: '#ffffff',
       border: '1px solid #e2e8f0',
       borderLeft: '5px solid #d97706',
       borderRadius: '12px',
       padding: '24px',
       display: 'flex',
       flexDirection: 'column',
       gap: '12px',
       boxShadow: '0 4px 16px rgba(0,0,0,0.04)'
     }}>
       <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
         <span style={{ fontSize: '11.5px', fontWeight: '800', color: '#047857', letterSpacing: '0.8px', textTransform: 'uppercase', backgroundColor: '#ecfdf5', padding: '4px 10px', borderRadius: '6px' }}>
           ENSIKLOPEDIA LAMPUNG &bull; KHAZANAH LITERASI REGIONAL
         </span>
         <span style={{ fontSize: '11.5px', color: '#92400e', backgroundColor: '#fffbeb', padding: '4px 12px', borderRadius: '12px', border: '1px solid #fde68a', fontWeight: '700' }}>
           Kategori: {periode}
         </span>
       </div>

       <h1 style={{ fontSize: '24px', fontWeight: '800', color: '#0f172a', margin: 0, fontFamily: 'Georgia, serif', lineHeight: '1.4' }}>
         {nama}
       </h1>

       <div style={{ fontSize: '13px', color: '#475569' }}>
         Penulis / Peneliti: <strong style={{ color: '#b45309' }}>{penemu}</strong> &bull; Penerbit: <strong style={{ color: '#9f1239' }}>{lokasi_fosil} ({hidup})</strong>
       </div>
     </div>

     {/* Abstract & Academic Keywords Box - Light Theme */}
     <div style={{
       backgroundColor: '#ffffff',
       border: '1px solid #e2e8f0',
       borderRadius: '12px',
       padding: '20px',
       display: 'flex',
       flexDirection: 'column',
       gap: '12px',
       boxShadow: '0 4px 16px rgba(0,0,0,0.04)'
     }}>
       <h3 style={{ fontSize: '14px', fontWeight: '800', color: '#d97706', letterSpacing: '0.5px', margin: 0, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '8px' }}>
         <FileText size={18} />
         Abstrak & Ringkasan Buku
       </h3>
       <p style={{ fontSize: '14px', color: '#334155', lineHeight: '1.75', textAlign: 'justify', margin: 0, fontStyle: 'italic' }}>
         "{deskripsi}"
       </p>
       <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', paddingTop: '10px', borderTop: '1px dashed #e2e8f0', marginTop: '6px' }}>
         <span style={{ fontSize: '12px', fontWeight: '700', color: '#64748b' }}>Kata Kunci:</span>
         <span style={{ fontSize: '11.5px', color: '#047857', backgroundColor: '#ecfdf5', padding: '3px 10px', borderRadius: '6px', fontWeight: '600' }}>{periode}</span>
         <span style={{ fontSize: '11.5px', color: '#9f1239', backgroundColor: '#fff1f2', padding: '3px 10px', borderRadius: '6px', fontWeight: '600' }}>Sang Bumi Ruwa Jurai</span>
         <span style={{ fontSize: '11.5px', color: '#b45309', backgroundColor: '#fffbeb', padding: '3px 10px', borderRadius: '6px', fontWeight: '600' }}>Literatur Lampung</span>
       </div>
     </div>
   </div>
  );
};

export default HeadingSpecies;
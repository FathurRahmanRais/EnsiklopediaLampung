import React from "react";
import SigerIcon from '@/components/common/SigerIcon';
import aksaraLampungHeaderImg from '@/assets/image/aksara_lampung_header.png';
import logoUnila from '@/assets/image/logo_unila.png';
import logoProvinsiLampung from '@/assets/image/logo_provinsi_lampung.png';
import logoAdmiSyarif from '@/assets/image/logo_admi_syarif.png';
import {
  Shield,
  BookOpen,
  MapPin,
  Landmark,
  Compass,
  FileText,
  Award,
  Globe
} from 'lucide-react';
import useVisitorCounter from '@/features/hooks/useVisitorCounter';

const Navbar = () => {
  const currentYear = new Date().getFullYear();
  const { totalVisitors, todayCount, activeNow, countries, totalCountries } = useVisitorCounter();

  return (
    <footer style={{
      width: '100%',
      backgroundColor: '#181512',
      color: '#d6d3d1',
      borderTop: '1px solid #38342e',
      position: 'relative',
      zIndex: 10
    }}>
      {/* Top Gold Hairline */}
      <div style={{
        height: '2px',
        background: 'linear-gradient(90deg, #c88d27 0%, #9a6712 50%, #842029 100%)'
      }} />

      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '48px 24px 32px 24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '36px'
      }}>
        {/* Top Grid: Brand & Institutional Attributions */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '32px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          paddingBottom: '32px'
        }}>
          {/* Col 1: Brand & Cultural Mission */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                backgroundColor: 'rgba(200, 141, 39, 0.15)',
                padding: '8px 12px',
                borderRadius: '8px',
                border: '1px solid rgba(200, 141, 39, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <SigerIcon width={36} height={22} color="#c88d27" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <h3 style={{
                  fontSize: '19px',
                  fontWeight: '800',
                  color: '#ffffff',
                  margin: 0,
                  fontFamily: "'Playfair Display', Georgia, serif"
                }}>
                  Ensiklopedia Lampung
                </h3>
                <img
                  src={aksaraLampungHeaderImg}
                  alt="Aksara Lampung"
                  style={{
                    height: '28px',
                    width: 'auto',
                    marginTop: '3px',
                    objectFit: 'contain',
                    filter: 'invert(1) opacity(0.95)'
                  }}
                />
              </div>
            </div>

            <p style={{ fontSize: '13px', color: '#a8a29e', lineHeight: 1.65, margin: 0 }}>
              Pustaka pengetahuan digital dan arsip dokumentasi ilmiah kebudayaan Lampung.
              Menghimpun rekonstruksi sejarah, nilai-nilai adat Pepadun & Saibatin,
              direktori 15 kabupaten/kota, serta repositori dokumen ilmiah Sang Bumi Ruwa Jurai.
            </p>

            <div style={{
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              padding: '10px 14px',
              borderRadius: '6px'
            }}>
              <span style={{ fontSize: '11px', fontWeight: '700', color: '#c88d27', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Falsafah Piil Pesenggiri
              </span>
              <p style={{ fontSize: '11.5px', color: '#d6d3d1', margin: '2px 0 0 0', fontStyle: 'italic' }}>
                Juluk Adok &bull; Nemui Nyimah &bull; Nengah Nyappur &bull; Sakai Sambayan
              </p>
            </div>
          </div>

          {/* Col 2: Institutional Collaboration */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <span style={{
              fontSize: '11px',
              fontWeight: '700',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#c88d27'
            }}>
              Kolaborasi & Afiliasi Akademik
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <div style={{
                backgroundColor: '#ffffff',
                padding: '6px 12px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <img src={logoUnila} alt="UNILA" style={{ height: '32px', width: 'auto' }} />
              </div>
              <div style={{
                backgroundColor: '#ffffff',
                padding: '6px 10px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <img src={logoProvinsiLampung} alt="Pemprov Lampung" style={{ height: '32px', width: 'auto' }} />
              </div>
              <div style={{
                backgroundColor: '#ffffff',
                padding: '4px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <img src={logoAdmiSyarif} alt="Institut Admi Syarif" style={{ height: '32px', width: '32px', borderRadius: '50%' }} />
              </div>
            </div>
            <p style={{ fontSize: '12px', color: '#a8a29e', lineHeight: 1.6, margin: 0 }}>
              Dikembangkan atas dedikasi inisiator Prof. Admi Syarif, Ph.D. bersama
              para peneliti kebudayaan Universitas Lampung dan Majelis Penyimbang Adat Lampung (MPAL).
            </p>
          </div>

          {/* Col 3: Research Archival Categories */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <span style={{
              fontSize: '11px',
              fontWeight: '700',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#c88d27'
            }}>
              Khazanah Digital
            </span>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '12px' }}>
              <span style={{ color: '#a8a29e', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Landmark size={13} style={{ color: '#c88d27' }} /> Sejarah Peradaban
              </span>
              <span style={{ color: '#a8a29e', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <MapPin size={13} style={{ color: '#c88d27' }} /> 15 Kabupaten/Kota
              </span>
              <span style={{ color: '#a8a29e', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Award size={13} style={{ color: '#c88d27' }} /> Seni & Kain Tapis
              </span>
              <span style={{ color: '#a8a29e', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Compass size={13} style={{ color: '#c88d27' }} /> Wisata & Bahari
              </span>
              <span style={{ color: '#a8a29e', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <BookOpen size={13} style={{ color: '#c88d27' }} /> Pustaka Dokumen PDF
              </span>
              <span style={{ color: '#a8a29e', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <FileText size={13} style={{ color: '#c88d27' }} /> Bahasa & Sastra
              </span>
            </div>
          </div>
        </div>

        {/* Global Visitor Statistics Bar */}
        <div style={{
          backgroundColor: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid rgba(200, 141, 39, 0.25)',
          borderRadius: '12px',
          padding: '16px 22px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '8px',
              backgroundColor: 'rgba(200, 141, 39, 0.15)',
              border: '1px solid rgba(200, 141, 39, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#c88d27',
              flexShrink: 0
            }}>
              <Globe size={22} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <span style={{ fontSize: '11px', fontWeight: '800', color: '#c88d27', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Counter Pengunjung Global Sesuai Negara (Visitor Counter)
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', fontSize: '12.5px', color: '#f5f5f4' }}>
                <span>Total: <strong>{new Intl.NumberFormat('id-ID').format(totalVisitors)}</strong> Pengunjung</span>
                <span style={{ color: '#78716c' }}>&bull;</span>
                <span>Hari Ini: <strong style={{ color: '#fde047' }}>{todayCount > 0 ? `+${todayCount}` : '0'}</strong></span>
                <span style={{ color: '#78716c' }}>&bull;</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#4ade80', fontWeight: '700' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#22c55e', display: 'inline-block', boxShadow: '0 0 6px #22c55e' }} />
                  {activeNow} Online
                </span>
              </div>
            </div>
          </div>

          {/* Exact Flag Counter Mini Widget Box */}
          <div style={{
            backgroundColor: '#ffffff',
            border: '1px solid #bfbfbf',
            borderRadius: '4px',
            padding: '8px 14px',
            boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
            display: 'inline-flex',
            flexDirection: 'column',
            gap: '6px',
            fontFamily: 'Arial, Helvetica, sans-serif'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
              <span style={{ fontSize: '14px', fontWeight: '800', color: '#000000', lineHeight: 1 }}>
                Visitors
              </span>
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('global-visitor-counter');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: '#9a6712',
                  fontSize: '10.5px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  padding: 0
                }}
              >
                Selengkapnya &uarr;
              </button>
            </div>

            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {countries.slice(0, 5).map(c => (
                  <div key={c.code} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <img
                      src={`https://flagcdn.com/w40/${c.code.toLowerCase()}.png`}
                      alt={c.name}
                      style={{ width: '18px', height: '12px', objectFit: 'cover', border: '1px solid #bfbfbf', display: 'block' }}
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                    <span style={{ fontSize: '12px', fontWeight: '600', color: '#111111' }}>
                      {c.count.toLocaleString('en-US')}
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {countries.slice(5, 10).map(c => (
                  <div key={c.code} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <img
                      src={`https://flagcdn.com/w40/${c.code.toLowerCase()}.png`}
                      alt={c.name}
                      style={{ width: '18px', height: '12px', objectFit: 'cover', border: '1px solid #bfbfbf', display: 'block' }}
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                    <span style={{ fontSize: '12px', fontWeight: '600', color: '#111111' }}>
                      {c.count.toLocaleString('en-US')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Archival Notice */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
          fontSize: '12px',
          color: '#78716c'
        }}>
          <div>
            &copy; {currentYear} Ensiklopedia Lampung &bull; Preservasi Khazanah Budaya Sang Bumi Ruwa Jurai.
          </div>
          <div style={{
            fontSize: '11px',
            color: '#c88d27',
            letterSpacing: '0.04em'
          }}>
            Provinsi Lampung &bull; Republik Indonesia
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Navbar;
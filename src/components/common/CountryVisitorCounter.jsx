import React, { useState } from 'react';
import useVisitorCounter from '@/features/hooks/useVisitorCounter';
import SigerIcon from '@/components/common/SigerIcon';
import {
  Globe,
  Users,
  Activity,
  Calendar,
  Eye,
  ChevronDown,
  ChevronUp,
  MapPin,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

const FlagItem = ({ country }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '7px',
        minWidth: '78px'
      }}
      title={`${country.name}: ${country.count.toLocaleString('en-US')} pengunjung`}
    >
      {!imgError ? (
        <img
          src={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png`}
          alt={country.name}
          style={{
            width: '21px',
            height: '14px',
            objectFit: 'cover',
            border: '1px solid #bfbfbf',
            boxShadow: '0 1px 2px rgba(0,0,0,0.12)',
            display: 'inline-block'
          }}
          onError={() => setImgError(true)}
        />
      ) : (
        <span style={{ fontSize: '15px', lineHeight: 1 }}>{country.flag}</span>
      )}

      <span
        style={{
          fontFamily: 'Arial, Helvetica, sans-serif',
          fontSize: '13.5px',
          fontWeight: '500',
          color: '#111111',
          letterSpacing: '0.2px'
        }}
      >
        {country.count.toLocaleString('en-US')}
      </span>
    </div>
  );
};

const CountryVisitorCounter = ({ variant = 'full' }) => {
  const {
    totalVisitors,
    todayCount,
    totalPageViews,
    totalCountries,
    activeNow,
    currentVisitor,
    countries
  } = useVisitorCounter();

  const [showAll, setShowAll] = useState(false);

  // Divide countries into columns for Flag Counter style
  // First 10 countries split into 2 columns (5 each) as shown in the screenshot
  const top10 = countries.slice(0, 10);
  const col1 = top10.slice(0, 5);
  const col2 = top10.slice(5, 10);

  // Remaining countries for expanded mode
  const remaining = countries.slice(10);
  const remCol1 = remaining.slice(0, Math.ceil(remaining.length / 2));
  const remCol2 = remaining.slice(Math.ceil(remaining.length / 2));

  return (
    <div
      id="global-visitor-counter"
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #e8e2d5',
        borderRadius: '16px',
        padding: '28px 32px',
        boxShadow: '0 2px 10px rgba(24, 21, 18, 0.04)',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      {/* Header Info */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '14px',
        borderBottom: '1px solid #f0ebe1',
        paddingBottom: '16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '10px',
            backgroundColor: '#fdf6e7',
            border: '1px solid #ebd9b5',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#9a6712',
            flexShrink: 0
          }}>
            <Globe size={22} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{
                fontSize: '10.5px',
                fontWeight: '800',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#9a6712',
                backgroundColor: '#fdf6e7',
                padding: '2px 8px',
                borderRadius: '4px',
                border: '1px solid #ebd9b5'
              }}>
                Statistik Akses
              </span>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '11px',
                fontWeight: '700',
                color: '#15803d',
                backgroundColor: '#f0fdf4',
                padding: '2px 8px',
                borderRadius: '12px',
                border: '1px solid #bbf7d0'
              }}>
                <span style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: '#22c55e',
                  display: 'inline-block',
                  boxShadow: '0 0 6px #22c55e'
                }} />
                Live Online: {activeNow} Pengguna
              </div>
            </div>
            <h3 style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: '20px',
              fontWeight: '800',
              color: '#181512',
              margin: 0
            }}>
              Statistik Pengunjung Web (Visitor Counter)
            </h3>
          </div>
        </div>

        {/* Current Location Badge */}
        <div style={{
          backgroundColor: '#faf8f5',
          border: '1px solid #e8e2d5',
          borderRadius: '8px',
          padding: '6px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '12px',
          color: '#443f38'
        }}>
          <span style={{ fontSize: '18px', lineHeight: 1 }}>{currentVisitor.flag}</span>
          <span>Akses Terdeteksi: <strong>{currentVisitor.countryName}</strong></span>
        </div>
      </div>

      {/* Center Display: Flag Counter Widget + Metrics Cards */}
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        flexWrap: 'wrap',
        gap: '28px'
      }}>
        {/* ================= EXACT FLAG COUNTER WIDGET ================= */}
        <div
          style={{
            display: 'inline-flex',
            flexDirection: 'column',
            backgroundColor: '#ffffff',
            border: '1px solid #bfbfbf',
            borderRadius: '4px',
            padding: '10px 16px 12px 16px',
            boxShadow: '0 1px 4px rgba(0, 0, 0, 0.08)',
            fontFamily: 'Arial, Helvetica, sans-serif',
            minWidth: '200px'
          }}
        >
          {/* Exact "Visitors" Header */}
          <div style={{
            fontSize: '19px',
            fontWeight: '800',
            color: '#000000',
            marginBottom: '8px',
            lineHeight: '1.2',
            letterSpacing: '-0.3px',
            fontFamily: 'Arial, Helvetica, sans-serif'
          }}>
            Visitors
          </div>

          {/* 2-Column Grid of Flags and Counts */}
          <div style={{
            display: 'flex',
            gap: '22px',
            alignItems: 'flex-start'
          }}>
            {/* Column 1 (Left 5 items: ID, US, SG, GB, DE) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {col1.map(item => (
                <FlagItem key={item.code} country={item} />
              ))}
            </div>

            {/* Column 2 (Right 5 items: CA, KH, AU, CN, BR) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {col2.map(item => (
                <FlagItem key={item.code} country={item} />
              ))}
            </div>
          </div>

          {/* Additional rows if expanded */}
          {showAll && remaining.length > 0 && (
            <div style={{
              display: 'flex',
              gap: '22px',
              alignItems: 'flex-start',
              marginTop: '6px',
              paddingTop: '6px',
              borderTop: '1px dashed #e0e0e0'
            }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {remCol1.map(item => (
                  <FlagItem key={item.code} country={item} />
                ))}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {remCol2.map(item => (
                  <FlagItem key={item.code} country={item} />
                ))}
              </div>
            </div>
          )}

          {/* Subtle toggle button */}
          {remaining.length > 0 && (
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              style={{
                marginTop: '10px',
                padding: '3px 8px',
                backgroundColor: '#f8f8f8',
                border: '1px solid #d0d0d0',
                borderRadius: '3px',
                color: '#555555',
                fontSize: '11px',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '4px'
              }}
            >
              {showAll ? (
                <>
                  <ChevronUp size={12} /> Tutup
                </>
              ) : (
                <>
                  <ChevronDown size={12} /> +{remaining.length} Negara Lainnya
                </>
              )}
            </button>
          )}
        </div>

        {/* ================= COMPLEMENTARY SUMMARY CARDS ================= */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '14px',
          flex: 1,
          minWidth: '280px'
        }}>
          {/* Total Visitors Card */}
          <div style={{
            backgroundColor: '#faf8f5',
            border: '1px solid #ebd9b5',
            borderRadius: '12px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#9a6712' }}>
              <span style={{ fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Total Pengunjung
              </span>
              <Users size={16} />
            </div>
            <div style={{ fontSize: '24px', fontWeight: '900', color: '#181512', fontFamily: "'Playfair Display', Georgia, serif" }}>
              {totalVisitors.toLocaleString('en-US')}
            </div>
            <span style={{ fontSize: '11px', color: '#78716c' }}>
              Total akumulasi kunjungan
            </span>
          </div>

          {/* Today Visitors Card */}
          <div style={{
            backgroundColor: '#faf8f5',
            border: '1px solid #e8e2d5',
            borderRadius: '12px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#b45309' }}>
              <span style={{ fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Hari Ini
              </span>
              <Calendar size={16} />
            </div>
            <div style={{ fontSize: '24px', fontWeight: '900', color: '#181512', fontFamily: "'Playfair Display', Georgia, serif" }}>
              {todayCount > 0 ? `+${todayCount.toLocaleString('en-US')}` : '0'}
            </div>
            <span style={{ fontSize: '11px', color: '#78716c' }}>
              Kunjungan harian aktif
            </span>
          </div>

          {/* Total Countries Reached */}
          <div style={{
            backgroundColor: '#faf8f5',
            border: '1px solid #e8e2d5',
            borderRadius: '12px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#1d4ed8' }}>
              <span style={{ fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Negara Terjangkau
              </span>
              <Globe size={16} />
            </div>
            <div style={{ fontSize: '24px', fontWeight: '900', color: '#181512', fontFamily: "'Playfair Display', Georgia, serif" }}>
              {totalCountries} <span style={{ fontSize: '13px', fontWeight: '600', color: '#686257' }}>Negara</span>
            </div>
            <span style={{ fontSize: '11px', color: '#78716c' }}>
              Mancanegara & regional
            </span>
          </div>

          {/* Pageviews Card */}
          <div style={{
            backgroundColor: '#faf8f5',
            border: '1px solid #e8e2d5',
            borderRadius: '12px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#842029' }}>
              <span style={{ fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Total Tayangan
              </span>
              <Eye size={16} />
            </div>
            <div style={{ fontSize: '24px', fontWeight: '900', color: '#181512', fontFamily: "'Playfair Display', Georgia, serif" }}>
              {totalPageViews.toLocaleString('en-US')}
            </div>
            <span style={{ fontSize: '11px', color: '#78716c' }}>
              Bacaan & interaksi artikel
            </span>
          </div>
        </div>
      </div>

      {/* Footer info note */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '8px',
        fontSize: '11px',
        color: '#8c827a',
        borderTop: '1px solid #f0ebe1',
        paddingTop: '12px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <ShieldCheck size={14} style={{ color: '#15803d' }} />
          <span>Widget Counter Pengunjung Otomatis IP Geolocation &bull; Ensiklopedia Lampung Digital</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <SigerIcon width={16} height={10} color="#9a6712" />
          <span>Sang Bumi Ruwa Jurai</span>
        </div>
      </div>
    </div>
  );
};

export default CountryVisitorCounter;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ButtonWithIcon from '@/components/common/ButtonWithIcon';
import WrappedButton from '@/components/widget/WrappedButton';
import SigerIcon from '@/components/common/SigerIcon';
import useAdminAuth from '@/features/hooks/useAdminAuth';
import AdminLoginModal from '@/components/common/AdminLoginModal';
import aksaraLampungHeaderImg from '@/assets/image/aksara_lampung_header.png';
import { LogOut, UserCheck } from 'lucide-react';

const Header = (props) => {
  const { button, title, useBack } = props;
  const navigate = useNavigate();
  const { isAdmin, logout } = useAdminAuth();
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <style>{`
        .site-header-container {
          padding: 16px 32px;
        }
        @media (max-width: 768px) {
          .site-header-container {
            padding: 12px 16px !important;
          }
          .title-heading {
            font-size: 28px !important;
            letter-spacing: 0.02em !important;
          }
          .aksara-header-img {
            height: 38px !important;
            max-width: 320px !important;
          }
        }
        @media (max-width: 480px) {
          .site-header-container {
            padding: 10px 12px !important;
          }
          .title-heading {
            font-size: 23px !important;
            letter-spacing: 0.01em !important;
          }
          .aksara-header-img {
            height: 32px !important;
            max-width: 260px !important;
          }
        }
      `}</style>
      <header className="site-header-container" style={{
        background: 'linear-gradient(180deg, #ffffff 0%, #fffdf8 55%, #fef8ee 100%)',
        borderBottom: '2px solid #f3e5c8',
        boxShadow: '0 4px 20px rgba(200, 141, 39, 0.08), 0 1px 3px rgba(0, 0, 0, 0.03)',
        width: '100%',
        position: 'sticky',
        top: 0,
        left: 0,
        zIndex: 100,
        overflow: 'hidden'
      }}>
        {/* Top Lampung Tapis Pattern Ornament Strip */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '6px',
          overflow: 'hidden',
          zIndex: 2
        }}>
          <svg width="100%" height="6">
            <defs>
              <pattern id="headerTapisBand" width="24" height="6" patternUnits="userSpaceOnUse">
                <path d="M 0,6 L 6,0 L 12,6 L 18,0 L 24,6" fill="none" stroke="#d97706" strokeWidth="1.5" />
                <polygon points="6,0 9,3 6,6 3,3" fill="#f59e0b" />
                <polygon points="18,0 21,3 18,6 15,3" fill="#b45309" />
              </pattern>
            </defs>
            <rect width="100%" height="6" fill="url(#headerTapisBand)" />
          </svg>
        </div>

        {/* Left Side Lampung Cultural Watermark Ornament */}
        <svg
          width="180"
          height="70"
          viewBox="0 0 180 70"
          fill="none"
          style={{
            position: 'absolute',
            left: '-10px',
            top: '50%',
            transform: 'translateY(-50%)',
            opacity: 0.14,
            pointerEvents: 'none',
            zIndex: 1
          }}
        >
          <path d="M 10,60 Q 25,25 45,20 Q 55,45 65,15 Q 75,40 85,5 Q 95,40 105,15 Q 115,45 125,20 Q 145,25 160,60 Q 85,75 10,60 Z" fill="#d97706" stroke="#b45309" strokeWidth="2" />
          <polygon points="85,5 93,25 85,45 77,25" fill="#f59e0b" />
          <polygon points="45,20 53,40 45,60 37,40" fill="#b45309" />
          <polygon points="125,20 133,40 125,60 117,40" fill="#b45309" />
        </svg>

        {/* Right Side Lampung Cultural Watermark Ornament */}
        <svg
          width="180"
          height="70"
          viewBox="0 0 180 70"
          fill="none"
          style={{
            position: 'absolute',
            right: '-10px',
            top: '50%',
            transform: 'translateY(-50%) scaleX(-1)',
            opacity: 0.14,
            pointerEvents: 'none',
            zIndex: 1
          }}
        >
          <path d="M 10,60 Q 25,25 45,20 Q 55,45 65,15 Q 75,40 85,5 Q 95,40 105,15 Q 115,45 125,20 Q 145,25 160,60 Q 85,75 10,60 Z" fill="#d97706" stroke="#b45309" strokeWidth="2" />
          <polygon points="85,5 93,25 85,45 77,25" fill="#f59e0b" />
          <polygon points="45,20 53,40 45,60 37,40" fill="#b45309" />
          <polygon points="125,20 133,40 125,60 117,40" fill="#b45309" />
        </svg>

        <div style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          position: 'relative',
          zIndex: 3
        }}>
          <div className="wrapper" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {useBack ? (
              <ButtonWithIcon icon={useBack} name="" onClick={(() => navigate(-1))} />
            ) : (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#fffbeb',
                padding: '8px 14px',
                borderRadius: '14px',
                border: '1.5px solid #fde68a',
                boxShadow: '0 2px 8px rgba(245, 158, 11, 0.15)'
              }}>
                <SigerIcon width={64} height={38} />
              </div>
            )}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center'
            }}>
              <h1 className="title-heading" style={{
                fontSize: '34px',
                fontWeight: '800',
                margin: 0,
                letterSpacing: '0.04em',
                fontFamily: "'Montserrat', sans-serif",
                background: 'linear-gradient(135deg, #181512 0%, #4a2206 48%, #9a6712 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                lineHeight: 1.18,
                whiteSpace: 'nowrap',
                filter: 'drop-shadow(0 1px 2px rgba(200, 141, 39, 0.15))'
              }}>
                {title}
              </h1>
              <img
                src={aksaraLampungHeaderImg}
                alt="Aksara Lampung"
                className="aksara-header-img"
                style={{
                  height: '48px',
                  width: 'auto',
                  maxWidth: '420px',
                  marginTop: '4px',
                  marginBottom: '2px',
                  objectFit: 'contain',
                  filter: 'contrast(1.08) drop-shadow(0 1px 2px rgba(0, 0, 0, 0.08))'
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {isAdmin ? (
              <button
                onClick={logout}
                style={{
                  backgroundColor: '#fef2f2',
                  color: '#dc2626',
                  border: '1.5px solid #fecaca',
                  padding: '8px 16px',
                  borderRadius: '10px',
                  fontSize: '13px',
                  fontWeight: '800',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  boxShadow: '0 2px 6px rgba(220, 38, 38, 0.1)'
                }}
              >
                <LogOut size={16} />
                Keluar Admin
              </button>
            ) : (
              <button
                onClick={() => setShowModal(true)}
                style={{
                  backgroundColor: '#eff6ff',
                  color: '#1d4ed8',
                  border: '1.5px solid #bfdbfe',
                  padding: '9px 18px',
                  borderRadius: '10px',
                  fontSize: '13.5px',
                  fontWeight: '800',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 3px 10px rgba(29, 78, 216, 0.15)'
                }}
              >
                <UserCheck size={18} />
                Login Admin
              </button>
            )}

            {button && <WrappedButton array={button} />}
          </div>
        </div>
      </header>

      <AdminLoginModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </>
  );
};

export default Header;
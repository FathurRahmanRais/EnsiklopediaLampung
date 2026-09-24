import mainIcon from '@/assets/buku.png';
import { useNavigate } from 'react-router-dom';
import React, { useState, useEffect } from 'react';

const LoadingPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
   document.title = 'Ensiklopedia Lampung';
   const timer = setTimeout(() => {
    setLoading(false);
    navigate('/ensiklopedia-lampung/pages/1');
   }, 2500);
   
   return () => clearTimeout(timer);
  }, [navigate]);
  
  return (
   <div className="loading-spinner">
    <div className="wrapper-column" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <img src={mainIcon} width="48" height="48" style={{ borderRadius: '10px', objectFit: 'cover' }} alt="icon-main"/>
      <p className="title small" style={{ marginTop: '12px', fontSize: '15px', fontWeight: '700', letterSpacing: '0.5px' }}>ENSIKLOPEDIA LAMPUNG</p>
      <p className="description tiny" style={{ width: '300px', textAlign: 'center', fontWeight: '400', fontSize: '12px', lineHeight: '1.5', color: '#94a3b8'}}>
        Katalog & Portal Literatur Khazanah Sang Bumi Ruwa Jurai
      </p>
     </div>
      <div className="loading-spinner-inner" style={{ marginTop: '16px' }}>
        <div className="loading-spinner-circle"></div>
        <div className="loading-spinner-circle"></div>
        <div className="loading-spinner-circle"></div>
        <div className="loading-spinner-circle"></div>
        <div className="loading-spinner-circle"></div>
      </div>
   </div>
  )
}

export default LoadingPage;
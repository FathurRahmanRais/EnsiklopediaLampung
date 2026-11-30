import AOS from 'aos';
import 'aos/dist/aos.css';
import '@/styles/App.scss';
import '@/styles/Pseudo.scss';
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from '@/pages/main/LandingPage';
import PagesList from '@/pages/dinosaurus/PagesList';
import DetailPages from '@/pages/dinosaurus/DetailPages';
import NotFound from '@/pages/main/NotFound';
import LampungBackgroundOrnament from '@/components/common/LampungBackgroundOrnament';
import AIExpediaChatbot from '@/components/widget/AIExpediaChatbot';

function App() {
  useEffect(() => {
    document.title = 'Ensiklopedia Lampung';
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/service-worker.js', { scope: '/' })
          .then((registration) => {
            console.log('Service Worker registered with scope: ', registration.scope);
          })
          .catch((error) => {
            console.log('Service Worker registration failed: ', error);
          });
      });
    }
    AOS.init({ duration: '1200', once: true });
  }, []);

  return (
    <div style={{ position: 'relative', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
      {/* Authentic Lampung Siger & Tapis Background Ornament Layer */}
      <LampungBackgroundOrnament />

      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/ensiklopedia-lampung" element={<LandingPage />} />
          <Route path="/ensiklopedia-lampung/pages/1" element={<LandingPage />} />
          <Route path="/ensiklopedia-lampung/pages/:pageNumber" element={<PagesList />} />
          <Route path="/ensiklopedia-lampung/details/:species" element={<DetailPages />} />
          <Route path="/home" element={<Navigate to="/ensiklopedia-lampung" replace />} />
          <Route path="/buku" element={<Navigate to="/ensiklopedia-lampung" replace />} />
          <Route path="/home/dinosaurus/pages/:pageNumber" element={<PagesList />} />
          <Route path="/buku/pages/:pageNumber" element={<PagesList />} />
          <Route path="/home/dinosaurus/details/:species" element={<DetailPages />} />
          <Route path="/buku/details/:species" element={<DetailPages />} />
          <Route path="*" element={<Navigate to="/ensiklopedia-lampung" replace />} />
        </Routes>

        {/* Global Cultural AI Chatbot Widget (Muli AI - RAG & Gemini LLM) */}
        <AIExpediaChatbot />
      </Router>
    </div>
  );
}

export default App;

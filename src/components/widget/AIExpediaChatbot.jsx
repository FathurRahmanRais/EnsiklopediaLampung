import React, { useState, useEffect, useRef } from 'react';
import SigerIcon from '@/components/common/SigerIcon';
import useAdminAuth from '@/features/hooks/useAdminAuth';
import {
  sendChatMessage,
  getApiKey,
  setApiKey,
  removeApiKey,
  getSelectedModel,
  setSelectedModel,
  testGeminiApiKey
} from '@/services/aiChatService';
import { ensureKnowledgeSynced, getKnowledgeStats } from '@/services/aiKnowledgeService';
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Settings,
  Trash2,
  Copy,
  Check,
  ExternalLink,
  BookOpen,
  ChevronDown,
  Info,
  Key,
  ShieldCheck,
  RefreshCw,
  Compass,
  CornerDownLeft
} from 'lucide-react';

// Quick suggestions reflecting all uploaded website & digital library content
const QUICK_PROMPTS = [
  { icon: '📚', label: 'Daftar Buku Perpustakaan Digital', prompt: 'Buku PDF apa saja yang sudah diupload di Perpustakaan Digital?' },
  { icon: '🍰', label: 'Buku Kudapan & Minuman Khas', prompt: 'Apa saja daftar buku tentang kudapan, kue, dan minuman khas Lampung?' },
  { icon: '👑', label: 'Filosofi Piil Pesenggiri', prompt: 'Jelaskan apa itu filosofi Piil Pesenggiri dan 4 pilar nilainya!' },
  { icon: '🍲', label: 'Tradisi Makan Seruit', prompt: 'Ceritakan tentang tradisi makan Seruit khas Lampung dan kebersamaannya.' },
  { icon: '🎓', label: 'Pendidikan, UNILA, ITERA & IPM', prompt: 'Jelaskan perkembangan pendidikan tinggi di Lampung (UNILA, ITERA, OAIL) dan buku IPM Lampung 2025.' },
  { icon: '📜', label: 'Aksara Had Lampung & Pantun', prompt: 'Bagaimana struktur 20 Kelabai Surat dan Benah Surat dalam Aksara Lampung?' }
];

// Lightweight, safe markdown formatter for chat bubbles
const renderFormattedMessage = (text) => {
  if (!text) return null;

  // Split into paragraphs / lines
  const lines = text.split('\n');
  const elements = [];

  lines.forEach((line, lineIdx) => {
    const trimmed = line.trim();

    if (!trimmed) {
      elements.push(<div key={`sp-${lineIdx}`} style={{ height: '8px' }} />);
      return;
    }

    // Headers
    if (trimmed.startsWith('### ')) {
      elements.push(
        <h4 key={`h4-${lineIdx}`} style={{ margin: '8px 0 4px', fontSize: '14px', fontWeight: '700', color: '#9a6712' }}>
          {trimmed.replace('### ', '')}
        </h4>
      );
      return;
    }
    if (trimmed.startsWith('## ')) {
      elements.push(
        <h3 key={`h3-${lineIdx}`} style={{ margin: '10px 0 6px', fontSize: '15px', fontWeight: '700', color: '#842029' }}>
          {trimmed.replace('## ', '')}
        </h3>
      );
      return;
    }

    // Bullet points
    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      const content = trimmed.substring(2);
      elements.push(
        <div key={`li-${lineIdx}`} style={{ display: 'flex', gap: '6px', margin: '3px 0', alignItems: 'flex-start' }}>
          <span style={{ color: '#c88d27', fontWeight: 'bold' }}>•</span>
          <span style={{ flex: 1 }}>{parseInlineFormatting(content)}</span>
        </div>
      );
      return;
    }

    // Numbered list
    const numMatch = trimmed.match(/^(\d+)\.\s+(.*)/);
    if (numMatch) {
      elements.push(
        <div key={`num-${lineIdx}`} style={{ display: 'flex', gap: '6px', margin: '3px 0', alignItems: 'flex-start' }}>
          <span style={{ color: '#9a6712', fontWeight: '700', fontSize: '12px' }}>{numMatch[1]}.</span>
          <span style={{ flex: 1 }}>{parseInlineFormatting(numMatch[2])}</span>
        </div>
      );
      return;
    }

    // Regular paragraph
    elements.push(
      <p key={`p-${lineIdx}`} style={{ margin: '3px 0', lineHeight: 1.55 }}>
        {parseInlineFormatting(line)}
      </p>
    );
  });

  return elements;
};

// Parse bold **text** and italic *text*
const parseInlineFormatting = (str) => {
  if (!str) return '';
  const parts = [];
  // Match bold **...**
  const regex = /(\*\*.*?\*\*|\*.*?\*)/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(str)) !== null) {
    if (match.index > lastIndex) {
      parts.push(str.substring(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={`b-${match.index}`} style={{ fontWeight: '700', color: '#181512' }}>
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(
        <em key={`i-${match.index}`} style={{ fontStyle: 'italic', color: '#4a443c' }}>
          {token.slice(1, -1)}
        </em>
      );
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < str.length) {
    parts.push(str.substring(lastIndex));
  }

  return parts.length > 0 ? parts : str;
};

const AIExpediaChatbot = () => {
  const { isAdmin } = useAdminAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Auto-close settings if user is not admin
  useEffect(() => {
    if (!isAdmin) {
      setIsSettingsOpen(false);
    }
  }, [isAdmin]);
  const [showTooltip, setShowTooltip] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Tabik Pun! 🙏\n\nSelamat datang di **Ensiklopedia Lampung Digital**. Saya **Muli AI**, pemandu virtual cerdas yang terhubung langsung dengan seluruh isi website (**Perpustakaan Digital PDF**, **Artikel Pengetahuan**, **Kontributor**, dan seluruh khazanah budaya Lampung).\n\nTanyakan apa saja — mulai dari daftar buku yang sudah diupload, kudapan & kuliner khas, adat istiadat, tokoh, pendidikan, wisata, hingga aksara & pantun Lampung!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sources: []
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  // Settings State
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [modelSelect, setModelSelect] = useState(getSelectedModel());
  const [hasApiKey, setHasApiKey] = useState(false);
  const [testStatus, setTestStatus] = useState(null); // { loading, success, message }
  const [knowledgeStats, setKnowledgeStats] = useState(() => getKnowledgeStats());
  const [isSyncingKnowledge, setIsSyncingKnowledge] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const refreshLiveKnowledge = async (force = false) => {
    setIsSyncingKnowledge(true);
    try {
      const stats = await ensureKnowledgeSynced(force);
      setKnowledgeStats(stats);
    } finally {
      setIsSyncingKnowledge(false);
    }
  };

  // Load API key state & sync live web/DB knowledge on mount and on content updates
  useEffect(() => {
    const key = getApiKey();
    setHasApiKey(Boolean(key));
    setApiKeyInput(key || '');
    setModelSelect(getSelectedModel());

    refreshLiveKnowledge(false);

    const handleWebContentChanged = () => {
      refreshLiveKnowledge(true);
    };
    window.addEventListener('pdf_books_changed', handleWebContentChanged);
    window.addEventListener('ensiklopedia_articles_changed', handleWebContentChanged);
    window.addEventListener('contributor_articles_changed', handleWebContentChanged);

    // Show initial greeting tooltip after a short delay if not dismissed before
    const seen = localStorage.getItem('muli_tooltip_seen');
    let timer = null;
    if (!seen) {
      timer = setTimeout(() => {
        setShowTooltip(true);
      }, 2500);
    }
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('pdf_books_changed', handleWebContentChanged);
      window.removeEventListener('ensiklopedia_articles_changed', handleWebContentChanged);
      window.removeEventListener('contributor_articles_changed', handleWebContentChanged);
    };
  }, []);

  // Re-sync live knowledge whenever chat dialog is opened
  useEffect(() => {
    if (isOpen) {
      refreshLiveKnowledge(false);
    }
  }, [isOpen]);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      const timer = setTimeout(() => inputRef.current?.focus(), 150);
      return () => clearTimeout(timer);
    }
  }, [isOpen, messages, isLoading]);

  const handleDismissTooltip = () => {
    setShowTooltip(false);
    localStorage.setItem('muli_tooltip_seen', 'true');
  };

  const handleSendMessage = async (textToSend) => {
    const query = (textToSend || inputText).trim();
    if (!query || isLoading) return;

    const userMessageId = `user-${Date.now()}`;
    const userMsg = {
      id: userMessageId,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      // Execute through RAG + Gemini Service
      const result = await sendChatMessage({
        message: query,
        history: messages,
        model: modelSelect
      });

      if (result.knowledgeStats) {
        setKnowledgeStats(result.knowledgeStats);
      }

      const botMessageId = `bot-${Date.now()}`;
      setMessages(prev => [
        ...prev,
        {
          id: botMessageId,
          sender: 'bot',
          text: result.text,
          sources: result.sources || [],
          mode: result.mode,
          modelUsed: result.modelUsed,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err) {
      console.error('Failed to get bot reply:', err);
      setMessages(prev => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          sender: 'bot',
          text: `Tabik Pun! 🙏 Mohon maaf, terjadi kendala saat memproses jawaban: ${err.message || 'Silakan coba beberapa saat lagi.'}`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          sources: []
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyMessage = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClearHistory = () => {
    if (window.confirm('Bersihkan riwayat percakapan?')) {
      setMessages([
        {
          id: 'welcome-renewed',
          sender: 'bot',
          text: 'Tabik Pun! 🙏 Riwayat percakapan telah dibersihkan. Apa yang ingin Anda diskusikan tentang budaya Lampung sekarang?',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          sources: []
        }
      ]);
    }
  };

  const handleSaveSettings = () => {
    if (apiKeyInput.trim()) {
      setApiKey(apiKeyInput.trim());
      setHasApiKey(true);
    } else {
      removeApiKey();
      setHasApiKey(false);
    }
    setSelectedModel(modelSelect);
    setIsSettingsOpen(false);
  };

  const handleTestKey = async () => {
    if (!apiKeyInput.trim()) {
      setTestStatus({ success: false, message: 'Silakan isi Google Gemini API Key terlebih dahulu.' });
      return;
    }
    setTestStatus({ loading: true, message: 'Menguji koneksi ke Google Gemini API...' });
    const res = await testGeminiApiKey(apiKeyInput.trim(), modelSelect);
    setTestStatus({ loading: false, success: res.success, message: res.message });
  };

  return (
    <>
      <style>{`
        @keyframes muliPulseGlow {
          0% { box-shadow: 0 0 0 0 rgba(200, 141, 39, 0.45); }
          70% { box-shadow: 0 0 0 14px rgba(200, 141, 39, 0); }
          100% { box-shadow: 0 0 0 0 rgba(200, 141, 39, 0); }
        }
        @keyframes muliFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }
        @keyframes muliFadeIn {
          from { opacity: 0; transform: scale(0.95) translateY(12px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .muli-fab-btn {
          animation: muliPulseGlow 2.8s infinite;
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .muli-fab-btn:hover {
          transform: scale(1.06) translateY(-2px);
          box-shadow: 0 12px 28px rgba(180, 83, 9, 0.38) !important;
        }
        .muli-panel {
          animation: muliFadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .muli-chip {
          transition: all 0.18s ease;
        }
        .muli-chip:hover {
          background-color: #fef3c7 !important;
          border-color: #c88d27 !important;
          transform: translateY(-1px);
        }
        .muli-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .muli-scrollbar::-webkit-scrollbar-track {
          background: #f8fafc;
        }
        .muli-scrollbar::-webkit-scrollbar-thumb {
          background: #e2e8f0;
          border-radius: 999px;
        }
        .muli-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #cbd5e1;
        }
      `}</style>

      {/* FLOATING ACTION BUTTON (FAB) & GREETING TOOLTIP */}
      <div
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: '12px',
          fontFamily: "'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif"
        }}
      >
        {/* Introductory Greeting Speech Bubble */}
        {showTooltip && !isOpen && (
          <div
            style={{
              backgroundColor: '#ffffff',
              border: '1.5px solid #fde68a',
              borderRadius: '16px',
              padding: '12px 14px',
              boxShadow: '0 10px 25px -5px rgba(24, 21, 18, 0.15)',
              maxWidth: '280px',
              position: 'relative',
              animation: 'muliFloat 3.5s ease-in-out infinite',
              cursor: 'pointer'
            }}
            onClick={() => {
              setIsOpen(true);
              handleDismissTooltip();
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
              <span style={{ fontSize: '18px' }}>👑</span>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontSize: '12.5px', fontWeight: '700', color: '#181512' }}>
                  Tabik Pun! 🙏
                </p>
                <p style={{ margin: '3px 0 0', fontSize: '11.5px', color: '#686257', lineHeight: 1.4 }}>
                  Tanya apa saja tentang budaya Lampung ke <strong>Muli AI</strong>!
                </p>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDismissTooltip();
                }}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#94a3b8',
                  cursor: 'pointer',
                  padding: '2px'
                }}
                title="Tutup"
              >
                <X size={14} />
              </button>
            </div>
            {/* Arrow pointing down */}
            <div
              style={{
                position: 'absolute',
                bottom: '-7px',
                right: '26px',
                width: '12px',
                height: '12px',
                backgroundColor: '#ffffff',
                borderRight: '1.5px solid #fde68a',
                borderBottom: '1.5px solid #fde68a',
                transform: 'rotate(45deg)'
              }}
            />
          </div>
        )}

        {/* Trigger Button */}
        {!isOpen && (
          <button
            className="muli-fab-btn"
            onClick={() => {
              setIsOpen(true);
              setShowTooltip(false);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 20px',
              borderRadius: '9999px',
              border: '2px solid #fef3c7',
              background: 'linear-gradient(135deg, #b45309 0%, #d97706 60%, #c88d27 100%)',
              color: '#ffffff',
              cursor: 'pointer',
              boxShadow: '0 8px 24px rgba(180, 83, 9, 0.32)',
              outline: 'none'
            }}
            title="Buka Chatbot AI Budaya Lampung"
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <SigerIcon width={22} height={16} />
            </div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ fontSize: '13.5px', fontWeight: '700', letterSpacing: '0.01em' }}>
                  Tanya Muli AI
                </span>
                <Sparkles size={13} style={{ color: '#fef08a' }} />
              </div>
              <div style={{ fontSize: '10px', opacity: 0.9, fontWeight: '500' }}>
                {hasApiKey ? '✨ Gemini AI Aktif' : '📚 RAG Pustaka Budaya'}
              </div>
            </div>
          </button>
        )}
      </div>

      {/* CHATBOT WINDOW DIALOG */}
      {isOpen && (
        <div
          className="muli-panel"
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            width: '420px',
            maxWidth: 'calc(100vw - 32px)',
            height: '620px',
            maxHeight: 'calc(100vh - 48px)',
            backgroundColor: '#ffffff',
            borderRadius: '20px',
            boxShadow: '0 24px 50px -10px rgba(24, 21, 18, 0.3), 0 0 0 1.5px #fde68a',
            zIndex: 10000,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            fontFamily: "'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif"
          }}
        >
          {/* HEADER */}
          <div
            style={{
              padding: '14px 18px',
              background: 'linear-gradient(135deg, #181512 0%, #26221d 60%, #3f1e1e 100%)',
              color: '#ffffff',
              borderBottom: '2px solid #c88d27',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              position: 'relative'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #b45309 0%, #c88d27 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '1.5px solid #fef3c7',
                  boxShadow: '0 2px 8px rgba(200, 141, 39, 0.4)'
                }}
              >
                <SigerIcon width={24} height={18} />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <h3 style={{ margin: 0, fontSize: '15px', fontWeight: '800', color: '#fef3c7', letterSpacing: '0.02em' }}>
                    Muli AI
                  </h3>
                  <span
                    style={{
                      fontSize: '9.5px',
                      fontWeight: '700',
                      padding: '2px 6px',
                      borderRadius: '999px',
                      backgroundColor: hasApiKey ? 'rgba(34, 197, 94, 0.2)' : 'rgba(234, 179, 8, 0.2)',
                      color: hasApiKey ? '#86efac' : '#fde047',
                      border: `1px solid ${hasApiKey ? '#22c55e' : '#eab308'}`
                    }}
                  >
                    {hasApiKey ? 'Gemini RAG' : 'RAG Lokal'}
                  </span>
                </div>
                <p style={{ margin: 0, fontSize: '11px', color: '#d5cfc5' }}>
                  {knowledgeStats.syncedFromDb
                    ? `Tersinkron Live • ${knowledgeStats.books} Buku PDF • ${knowledgeStats.articles} Artikel`
                    : `Pemandu Web • ${knowledgeStats.totalEntries} Entri Pustaka`}
                </p>
              </div>
            </div>

            {/* Header Controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <button
                onClick={() => refreshLiveKnowledge(true)}
                disabled={isSyncingKnowledge}
                style={{
                  background: 'transparent',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '7px',
                  color: '#e8e2d5',
                  cursor: isSyncingKnowledge ? 'wait' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  opacity: isSyncingKnowledge ? 0.6 : 1
                }}
                title="Sinkronkan ulang seluruh isi web & database terbaru"
              >
                <RefreshCw size={15} />
              </button>
              {isAdmin && (
                <button
                  onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                  style={{
                    background: isSettingsOpen ? 'rgba(200, 141, 39, 0.3)' : 'transparent',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '7px',
                    color: isSettingsOpen ? '#fde047' : '#e8e2d5',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center'
                  }}
                  title="Pengaturan AI & API Key"
                >
                  <Settings size={17} />
                </button>
              )}
              <button
                onClick={handleClearHistory}
                style={{
                  background: 'transparent',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '7px',
                  color: '#e8e2d5',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center'
                }}
                title="Hapus Riwayat Chat"
              >
                <Trash2 size={16} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '7px',
                  color: '#e8e2d5',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center'
                }}
                title="Tutup Chat"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* SETTINGS DRAWER / MODAL */}
          {isAdmin && isSettingsOpen && (
            <div
              style={{
                backgroundColor: '#faf8f5',
                borderBottom: '2px solid #e8e2d5',
                padding: '16px',
                fontSize: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                animation: 'muliFadeIn 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: '700', color: '#181512', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Key size={14} style={{ color: '#c88d27' }} />
                  Konfigurasi Google Gemini LLM
                </span>
                <span style={{ fontSize: '10.5px', color: '#686257' }}>Gratis & Cepat</span>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '4px', fontWeight: '600', color: '#4a443c' }}>
                  Google Gemini API Key:
                </label>
                <input
                  type="password"
                  value={apiKeyInput}
                  onChange={(e) => setApiKeyInput(e.target.value)}
                  placeholder="Tempel AIzaSy... (atau kosongkan untuk Mode Lokal)"
                  style={{
                    width: '100%',
                    boxSizing: 'border-box',
                    padding: '8px 10px',
                    borderRadius: '8px',
                    border: '1.5px solid #cbd5e1',
                    fontSize: '12px',
                    outline: 'none',
                    backgroundColor: '#ffffff'
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '4px', fontWeight: '600', color: '#4a443c' }}>
                    Model AI:
                  </label>
                  <select
                    value={modelSelect}
                    onChange={(e) => setModelSelect(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '7px 8px',
                      borderRadius: '8px',
                      border: '1.5px solid #cbd5e1',
                      fontSize: '11.5px',
                      backgroundColor: '#ffffff'
                    }}
                  >
                    <option value="gemini-1.5-flash">Gemini 1.5 Flash (Cepat & Hemat)</option>
                    <option value="gemini-2.0-flash">Gemini 2.0 Flash (Terkini)</option>
                    <option value="gemini-2.5-flash">Gemini 2.5 Flash</option>
                  </select>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                  <button
                    onClick={handleTestKey}
                    disabled={testStatus?.loading}
                    style={{
                      padding: '7px 12px',
                      borderRadius: '8px',
                      border: '1px solid #c88d27',
                      backgroundColor: '#fef3c7',
                      color: '#9a6712',
                      fontWeight: '600',
                      cursor: 'pointer',
                      fontSize: '11px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    <RefreshCw size={12} className={testStatus?.loading ? 'spin' : ''} />
                    Uji Koneksi
                  </button>
                </div>
              </div>

              {testStatus && (
                <div
                  style={{
                    padding: '6px 10px',
                    borderRadius: '6px',
                    fontSize: '11px',
                    backgroundColor: testStatus.success ? '#dcfce7' : '#fee2e2',
                    color: testStatus.success ? '#15803d' : '#b91c1c',
                    border: `1px solid ${testStatus.success ? '#86efac' : '#fca5a5'}`
                  }}
                >
                  {testStatus.message}
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2px' }}>
                <a
                  href="https://aistudio.google.com/app/apikey"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: '#c88d27',
                    textDecoration: 'none',
                    fontWeight: '600',
                    fontSize: '11px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  Dapatkan API Key Gratis di Google AI Studio
                  <ExternalLink size={11} />
                </a>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    onClick={() => {
                      setApiKeyInput('');
                      removeApiKey();
                      setHasApiKey(false);
                      setTestStatus({ success: true, message: 'Kunci dihapus. Beralih ke RAG Lokal.' });
                    }}
                    style={{
                      padding: '5px 10px',
                      borderRadius: '6px',
                      border: '1px solid #cbd5e1',
                      background: '#ffffff',
                      color: '#64748b',
                      fontSize: '11px',
                      cursor: 'pointer'
                    }}
                  >
                    Reset
                  </button>
                  <button
                    onClick={handleSaveSettings}
                    style={{
                      padding: '5px 12px',
                      borderRadius: '6px',
                      border: 'none',
                      background: 'linear-gradient(135deg, #b45309 0%, #c88d27 100%)',
                      color: '#ffffff',
                      fontSize: '11px',
                      fontWeight: '700',
                      cursor: 'pointer'
                    }}
                  >
                    Simpan
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* MESSAGES SCROLL AREA */}
          <div
            className="muli-scrollbar"
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              backgroundColor: '#faf8f5'
            }}
          >
            {/* Quick Prompts Carousel/Grid */}
            {messages.length <= 1 && (
              <div style={{ marginBottom: '6px' }}>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: '700',
                    color: '#9a6712',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    marginBottom: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}
                >
                  <Compass size={13} />
                  Saran Topik Diskusi Budaya:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {QUICK_PROMPTS.map((item, idx) => (
                    <button
                      key={idx}
                      className="muli-chip"
                      onClick={() => handleSendMessage(item.prompt)}
                      style={{
                        padding: '8px 12px',
                        borderRadius: '10px',
                        border: '1px solid #e8e2d5',
                        backgroundColor: '#ffffff',
                        color: '#181512',
                        fontSize: '12px',
                        fontWeight: '600',
                        textAlign: 'left',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.03)'
                      }}
                    >
                      <span style={{ fontSize: '15px' }}>{item.icon}</span>
                      <span style={{ flex: 1 }}>{item.label}</span>
                      <span style={{ color: '#c88d27', fontSize: '11px' }}>➔</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Message Feed */}
            {messages.map((msg) => {
              const isBot = msg.sender === 'bot';

              return (
                <div
                  key={msg.id}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: isBot ? 'flex-start' : 'flex-end',
                    maxWidth: '100%'
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      gap: '8px',
                      maxWidth: isBot ? '95%' : '85%',
                      flexDirection: isBot ? 'row' : 'row-reverse'
                    }}
                  >
                    {/* Bot Avatar */}
                    {isBot && (
                      <div
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '8px',
                          background: 'linear-gradient(135deg, #b45309 0%, #c88d27 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          marginTop: '2px',
                          boxShadow: '0 2px 5px rgba(200, 141, 39, 0.3)'
                        }}
                      >
                        <SigerIcon width={16} height={12} />
                      </div>
                    )}

                    {/* Chat Bubble */}
                    <div
                      style={{
                        padding: '12px 14px',
                        borderRadius: isBot ? '16px 16px 16px 4px' : '16px 16px 4px 16px',
                        backgroundColor: isBot ? '#ffffff' : '#c88d27',
                        color: isBot ? '#181512' : '#ffffff',
                        border: isBot ? '1px solid #e8e2d5' : 'none',
                        boxShadow: isBot
                          ? '0 2px 8px rgba(24, 21, 18, 0.05)'
                          : '0 4px 12px rgba(200, 141, 39, 0.3)',
                        fontSize: '12.8px',
                        lineHeight: 1.55,
                        wordBreak: 'break-word',
                        position: 'relative'
                      }}
                    >
                      {isBot ? renderFormattedMessage(msg.text) : msg.text}

                      {/* RAG Citations & References */}
                      {isBot && msg.sources && msg.sources.length > 0 && (
                        <div
                          style={{
                            marginTop: '10px',
                            paddingTop: '8px',
                            borderTop: '1px solid #f0ebe1'
                          }}
                        >
                          <div
                            style={{
                              fontSize: '10px',
                              fontWeight: '700',
                              color: '#9a6712',
                              textTransform: 'uppercase',
                              letterSpacing: '0.04em',
                              marginBottom: '5px',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '4px'
                            }}
                          >
                            <BookOpen size={11} />
                            Rujukan Pustaka Ensiklopedia (RAG):
                          </div>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                            {msg.sources.map((src, sIdx) => (
                              <button
                                key={sIdx}
                                onClick={() => handleSendMessage(`Ceritakan lebih lanjut tentang ${src.title}`)}
                                style={{
                                  padding: '3px 8px',
                                  borderRadius: '6px',
                                  backgroundColor: '#fef3c7',
                                  border: '1px solid #fde68a',
                                  color: '#9a6712',
                                  fontSize: '10.5px',
                                  fontWeight: '600',
                                  cursor: 'pointer',
                                  transition: 'all 0.15s ease'
                                }}
                                title="Klik untuk mendalami topik ini"
                              >
                                {src.sourceType === 'book' ? '📖 ' : src.sourceType === 'article' ? '📝 ' : src.sourceType === 'contributor' ? '✍️ ' : '📚 '}
                                {src.title}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Bot Bubble Bottom Info (Model tag + Copy button) */}
                      {isBot && (
                        <div
                          style={{
                            marginTop: '6px',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            fontSize: '9.5px',
                            color: '#94a3b8'
                          }}
                        >
                          <span>{msg.modelUsed || (hasApiKey ? 'Gemini AI' : 'RAG Lokal')}</span>
                          <button
                            onClick={() => handleCopyMessage(msg.id, msg.text)}
                            style={{
                              background: 'transparent',
                              border: 'none',
                              color: '#94a3b8',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '3px',
                              padding: '2px 4px',
                              borderRadius: '4px'
                            }}
                            title="Salin jawaban"
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check size={11} style={{ color: '#16a34a' }} />
                                <span style={{ color: '#16a34a' }}>Tersalin</span>
                              </>
                            ) : (
                              <>
                                <Copy size={11} />
                                <span>Salin</span>
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <span
                    style={{
                      fontSize: '10px',
                      color: '#94a3b8',
                      margin: '4px 6px 0',
                      alignSelf: isBot ? 'flex-start' : 'flex-end'
                    }}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              );
            })}

            {/* Loading Indicator */}
            {isLoading && (
              <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #b45309 0%, #c88d27 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <SigerIcon width={16} height={12} />
                </div>
                <div
                  style={{
                    padding: '10px 14px',
                    borderRadius: '16px 16px 16px 4px',
                    backgroundColor: '#ffffff',
                    border: '1px solid #e8e2d5',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <span style={{ fontSize: '11.5px', color: '#686257', fontStyle: 'italic' }}>
                    Muli AI sedang menelusuri pustaka...
                  </span>
                  <div style={{ display: 'flex', gap: '3px' }}>
                    <div style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: '#c88d27', animation: 'muliFloat 1s infinite' }} />
                    <div style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: '#c88d27', animation: 'muliFloat 1s infinite 0.2s' }} />
                    <div style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: '#c88d27', animation: 'muliFloat 1s infinite 0.4s' }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* INPUT BAR */}
          <div
            style={{
              padding: '12px 16px',
              backgroundColor: '#ffffff',
              borderTop: '1px solid #e8e2d5',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
            }}
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#faf8f5',
                border: '1.5px solid #e8e2d5',
                borderRadius: '14px',
                padding: '4px 8px 4px 14px',
                transition: 'border-color 0.15s ease'
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#c88d27';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = '#e8e2d5';
              }}
            >
              <input
                ref={inputRef}
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Tanyakan budaya, tokoh, kuliner, aksara..."
                disabled={isLoading}
                style={{
                  flex: 1,
                  border: 'none',
                  outline: 'none',
                  backgroundColor: 'transparent',
                  fontSize: '13px',
                  color: '#181512',
                  fontFamily: 'inherit',
                  padding: '8px 0'
                }}
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isLoading}
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  border: 'none',
                  background: inputText.trim() && !isLoading
                    ? 'linear-gradient(135deg, #b45309 0%, #c88d27 100%)'
                    : '#e2e8f0',
                  color: inputText.trim() && !isLoading ? '#ffffff' : '#94a3b8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: inputText.trim() && !isLoading ? 'pointer' : 'not-allowed',
                  transition: 'all 0.18s ease',
                  flexShrink: 0
                }}
                title="Kirim pesan"
              >
                <Send size={16} />
              </button>
            </form>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '10.5px',
                color: '#94a3b8',
                padding: '0 4px'
              }}
            >
              <span>
                {knowledgeStats.syncedFromDb
                  ? `Live RAG: ${knowledgeStats.totalEntries} entri (${knowledgeStats.books} buku PDF & ${knowledgeStats.articles} artikel)`
                  : `Muli AI didukung RAG Basis Data (${knowledgeStats.totalEntries} entri)`}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
                <CornerDownLeft size={10} /> Enter untuk kirim
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIExpediaChatbot;

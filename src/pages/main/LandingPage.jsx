import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/navbar';
import SigerIcon from '@/components/common/SigerIcon';
import SearchModal from '@/components/common/SearchModal';
import useAdminAuth from '@/features/hooks/useAdminAuth';
import usePdfBooks from '@/features/hooks/usePdfBooks';
import LampungBackgroundOrnament from '@/components/common/LampungBackgroundOrnament';
import {
  Home,
  MapPin,
  Landmark,
  Map,
  User,
  Palette,
  Utensils,
  Coffee,
  HeartHandshake,
  ShoppingBag,
  Compass,
  GraduationCap,
  MessageSquare,
  Quote,
  Trees,
  BookOpen,
  PenTool,
  Shield,
  ShieldCheck,
  Search,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  FileText,
  Download,
  Award,
  BookMarked
} from 'lucide-react';

// Module Views
import FloraFaunaView from '@/components/modules/FloraFaunaView';
import SejarahTimelineView from '@/components/modules/SejarahTimelineView';
import BahasaKamusView from '@/components/modules/BahasaKamusView';
import TokohView from '@/components/modules/TokohView';
import KulinerView from '@/components/modules/KulinerView';
import KudapanMinumanView from '@/components/modules/KudapanMinumanView';
import PeribahasaPantunGaulView from '@/components/modules/PeribahasaPantunGaulView';
import PerpustakaanView from '@/components/modules/PerpustakaanView';
import AdminDashboardView from '@/components/modules/AdminDashboardView';
import ContributorView from '@/components/modules/ContributorView';
import TentangLampungView from '@/components/modules/TentangLampungView';
import SeniTradisiView from '@/components/modules/SeniTradisiView';
import KelahiranPerkawinanKematianView from '@/components/modules/KelahiranPerkawinanKematianView';
import OlehOlehView from '@/components/modules/OlehOlehView';
import PendidikanSainsView from '@/components/modules/PendidikanSainsView';
import WisataView from '@/components/modules/WisataView';
import WilayahView from '@/components/modules/WilayahView';
import CountryVisitorCounter from '@/components/common/CountryVisitorCounter';

// Asset Illustrations
import logoUnila from '@/assets/image/logo_unila.png';
import logoAdmiSyarif from '@/assets/image/logo_admi_syarif.png';
import logoProvinsiLampung from '@/assets/image/logo_provinsi_lampung.png';
import profAdmiSyarifImg from '@/assets/image/prof_admi_syarif.png';
import aksaraLampungHeaderImg from '@/assets/image/aksara_lampung_header.png';
import tapisCategoryBg from '@/assets/image/tapis_category_bg.png';

const CATEGORIES_LIST = [
  { id: 'beranda', title: 'Beranda', icon: <Home size={15} />, desc: 'Pintu Utama Ensiklopedia' },
  { id: 'tentang', title: 'Tentang Lampung', icon: <MapPin size={15} />, desc: 'Profil, Geografi, Falsafah & Identitas' },
  { id: 'sejarah', title: 'Sejarah Peradaban', icon: <Landmark size={15} />, desc: 'Prasejarah s/d Era Modern' },
  { id: 'wilayah', title: '15 Wilayah Administratif', icon: <Map size={15} />, desc: '13 Kabupaten & 2 Kota Otonom' },
  { id: 'tokoh', title: 'Tokoh & Cendekiawan', icon: <User size={15} />, desc: 'Pahlawan Nasional & Budayawan' },
  { id: 'seni', title: 'Seni & Tradisi', icon: <Palette size={15} />, desc: 'Tari, Musik, Sastra & Kain Tapis' },
  { id: 'kuliner', title: 'Kuliner Tradisional', icon: <Utensils size={15} />, desc: 'Seruit, Taboh, Sekubal & Olahan Khas' },
  { id: 'ekonomi', title: 'Kudapan & Minuman', icon: <Coffee size={15} />, desc: 'Kue Tat, Bebai Makhing & Kopi Robusta' },
  { id: 'alam', title: 'Adat & Siklus Hidup', icon: <HeartHandshake size={15} />, desc: 'Kelahiran, Perkawinan & Kematian' },
  { id: 'warisan', title: 'Oleh-Oleh', icon: <ShoppingBag size={15} />, desc: 'Kriya Tapis, Kopi & Produk Khas' },
  { id: 'wisata', title: 'Wisata & Geowisata', icon: <Compass size={15} />, desc: 'Pahawang, Kiluan, Gigi Hiu & Bahari' },
  { id: 'pendidikan', title: 'Pendidikan & Sains', icon: <GraduationCap size={15} />, desc: 'UNILA, ITERA & Observatorium Astronomi' },
  { id: 'bahasa', title: 'Bahasa & Sastra', icon: <MessageSquare size={15} />, desc: 'Dialek Api, Nyow & Kamus Digital' },
  { id: 'data', title: 'Peribahasa & Pantun', icon: <Quote size={15} />, desc: 'Segata, Pepaccur & Ungkapan Adat' },
  { id: 'peta', title: 'Flora & Fauna', icon: <Trees size={15} />, desc: 'Gajah Way Kambas, Badak & Anggrek Liar' },
  { id: 'perpustakaan', title: 'Perpustakaan Digital', icon: <BookOpen size={15} />, desc: 'Buku Ilmiah, Jurnal & Dokumen PDF' },
  { id: 'kontributor', title: 'Portal Kontribusi', icon: <PenTool size={15} />, desc: 'Pengajuan Artikel & Naskah Publik' }
];

const CURATED_EXHIBITS = [
  {
    id: 'tapis',
    categoryId: 'seni',
    categoryLabel: 'Kriya & Tekstil Adat',
    title: 'Seni Sulam Kain Tapis Lampung',
    subtitle: 'Mahakarya sulam benang emas di atas kain tenun katun dengan motif pucuk rebung dan kapal peradaban.',
    image: '/images/tapis_lampung.jpg',
    badge: 'Warisan Budaya Takbenda'
  },
  {
    id: 'sigeh',
    categoryId: 'seni',
    categoryLabel: 'Seni Pertunjukan',
    title: 'Tari Sigeh Penguten & Keagungan Siger',
    subtitle: 'Tarian agung penyambutan tamu kehormatan yang memadukan keindahan gerak adat Saibatin dan Pepadun.',
    image: '/images/tari_sigeh_penguten.png',
    badge: 'Tari Tradisional'
  },
  {
    id: 'seruit',
    categoryId: 'kuliner',
    categoryLabel: 'Gastronomi Tradisional',
    title: 'Seruit: Tradisi Santap Bersama',
    subtitle: 'Paduan ikan bakar sungai, sambal terasi, tempoyak durian fermentasi, dan lalapan segar khas pedalaman.',
    image: '/images/seruit_lampung.jpg',
    badge: 'Kuliner Khas'
  },
  {
    id: 'waykambas',
    categoryId: 'peta',
    categoryLabel: 'Konservasi Hayati',
    title: 'Taman Nasional Way Kambas',
    subtitle: 'Benteng konservasi gajah sumatera, badak sumatera, dan ekosistem hutan hujan dataran rendah tertua.',
    image: '/images/way_kambas_elephant.jpg',
    badge: 'Suaka Alam Nasional'
  },
  {
    id: 'kiluan',
    categoryId: 'wisata',
    categoryLabel: 'Bahari & Geowisata',
    title: 'Teluk Kiluan & Tebing Gigi Hiu',
    subtitle: 'Gugusan pulau karang eksotis di pesisir barat daya yang menjadi jalur migrasi lumba-lumba paruh panjang.',
    image: '/images/teluk_kiluan.png',
    badge: 'Geowisata Unggulan'
  },
  {
    id: 'wilayah',
    categoryId: 'wilayah',
    categoryLabel: 'Geografi & Pemerintahan',
    title: 'Direktori 15 Kabupaten & Kota',
    subtitle: 'Dokumentasi otonomi daerah, batas geografi, komoditas unggulan, dan statistik 15 kabupaten/kota.',
    image: '/images/bandar_lampung_city_1786982645922.png',
    badge: 'Data Administratif'
  }
];

const HISTORICAL_FIGURES = [
  {
    id: 1,
    name: "Radin Inten II",
    role: "Pahlawan Nasional Indonesia",
    period: "1834 - 1856",
    desc: "Pemimpin perlawanan bersenjata rakyat Lampung di Kalianda melawan penjajahan kolonial Belanda.",
    icon: <Shield size={18} />
  },
  {
    id: 2,
    name: "Prof. Admi Syarif, Ph.D.",
    role: "Guru Besar Universitas Lampung",
    period: "Akademisi & Inisiator",
    desc: "Pakar Kecerdasan Buatan dan pemerhati preservasi kebudayaan digital Sang Bumi Ruwa Jurai.",
    icon: <GraduationCap size={18} />
  },
  {
    id: 3,
    name: "Drs. H. Zawawi Ahmad",
    role: "Budayawan & Penulis Sejarah",
    period: "Tokoh Literasi",
    desc: "Perintis dokumentasi sejarah adat dan karya sastra Lampung dalam berbagai buku referensi.",
    icon: <BookOpen size={18} />
  },
  {
    id: 4,
    name: "Pangeran Suhaimi",
    role: "Sultan Saibatin Paksi Pak Sekala Brak",
    period: "Tokoh Adat Pesisir",
    desc: "Pemimpin adat yang memelihara keutuhan nilai tradisi kepaksian Sekala Brak di Belalau.",
    icon: <Award size={18} />
  },
  {
    id: 5,
    name: "Prof. Margaret Kartomi",
    role: "Peneliti Etnomusikologi",
    period: "Monash University",
    desc: "Akademisi internasional yang mendedikasikan riset mendalam tentang musik Gamolan Pekhing.",
    icon: <Landmark size={18} />
  },
  {
    id: 6,
    name: "Drs. Umar Ahmad, S.P.",
    role: "Tokoh Pembangunan Daerah",
    period: "Inovator Kebudayaan",
    desc: "Inisiator transformasi tata ruang berbasis kearifan lokal 'Ragem Sai Mangi Wawai' di Tubaba.",
    icon: <Compass size={18} />
  }
];

const LandingPage = () => {
  const [activeCategory, setActiveCategory] = useState('beranda');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { isAdmin } = useAdminAuth();
  const { books: pdfBooks } = usePdfBooks();

  const getBookCategoryIcon = (kategori) => {
    if (!kategori) return <BookOpen size={16} />;
    const k = kategori.toLowerCase();
    if (k.includes('sejarah')) return <Landmark size={16} />;
    if (k.includes('bahasa') || k.includes('sastra') || k.includes('aksara')) return <MessageSquare size={16} />;
    if (k.includes('kudapan') || k.includes('minuman')) return <Coffee size={16} />;
    if (k.includes('kuliner')) return <Utensils size={16} />;
    if (k.includes('masyarakat') || k.includes('adat')) return <HeartHandshake size={16} />;
    if (k.includes('tokoh')) return <User size={16} />;
    if (k.includes('wisata')) return <Compass size={16} />;
    if (k.includes('alam') || k.includes('lingkungan')) return <Trees size={16} />;
    if (k.includes('warisan') || k.includes('cagar')) return <Shield size={16} />;
    if (k.includes('wilayah')) return <Map size={16} />;
    if (k.includes('seni') || k.includes('tradisi')) return <Palette size={16} />;
    if (k.includes('pendidikan') || k.includes('sains')) return <GraduationCap size={16} />;
    return <BookOpen size={16} />;
  };

  const handleCategoryClick = (catId) => {
    setActiveCategory(catId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectItemFromSearch = (item) => {
    if (!item) return;
    const t = String(item.type || '').toLowerCase();
    if (t.includes('sejarah')) setActiveCategory('sejarah');
    else if (t.includes('tentang') || t.includes('masyarakat') || t.includes('adat') || t.includes('profil')) setActiveCategory('tentang');
    else if (t.includes('bahasa') || t.includes('sastra') || t.includes('aksara') || t.includes('kamus')) setActiveCategory('bahasa');
    else if (t.includes('tokoh')) setActiveCategory('tokoh');
    else if (t.includes('seni') || t.includes('tradisi')) setActiveCategory('seni');
    else if (t.includes('kudapan') || t.includes('minuman')) setActiveCategory('ekonomi');
    else if (t.includes('kuliner')) setActiveCategory('kuliner');
    else if (t.includes('flora') || t.includes('fauna')) setActiveCategory('peta');
    else if (t.includes('alam') || t.includes('siklus') || t.includes('kelahiran')) setActiveCategory('alam');
    else if (t.includes('warisan') || t.includes('oleh') || t.includes('cagar')) setActiveCategory('warisan');
    else if (t.includes('pendidikan') || t.includes('sains')) setActiveCategory('pendidikan');
    else if (t.includes('dokumen') || t.includes('perpustakaan') || t.includes('pustaka') || t.includes('pdf')) setActiveCategory('perpustakaan');
    else if (t.includes('wisata')) setActiveCategory('wisata');
    else if (t.includes('wilayah')) setActiveCategory('wilayah');
    else if (t.includes('pantun') || t.includes('peribahasa')) setActiveCategory('data');
    else if (t.includes('kontributor') || t.includes('kontribusi')) setActiveCategory('kontributor');
    else setActiveCategory('beranda');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeCategoryObj = CATEGORIES_LIST.find(c => c.id === activeCategory);

  // Global Ctrl+K / Cmd+K listener to toggle search modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (activeCategory === 'beranda') {
      document.title = 'Ensiklopedia Lampung - Khazanah Budaya, Sejarah & Preservasi Digital';
    } else {
      document.title = `${activeCategoryObj?.title || 'Khazanah'} - Ensiklopedia Lampung`;
    }
  }, [activeCategory, activeCategoryObj]);

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#faf8f5',
      color: '#181512',
      fontFamily: "'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      position: 'relative'
    }}>
      {/* Background Ornament: Subtle Micro-Tapis Texture */}
      <LampungBackgroundOrnament />

      <style>{`
        .ensiklopedia-layout-container {
          max-width: 1440px;
          margin: 0 auto;
          padding: 28px 24px 80px 24px;
          display: grid;
          grid-template-columns: 290px 1fr;
          gap: 32px;
          align-items: start;
          position: relative;
          z-index: 2;
        }
        .ensiklopedia-sidebar {
          height: fit-content !important;
          max-height: none !important;
          overflow: visible !important;
        }
        .ensiklopedia-header-inner {
          display: grid !important;
          grid-template-columns: 1fr auto 1fr !important;
          align-items: center !important;
          gap: 20px !important;
        }
        .title-brand-text {
          font-size: 34px !important;
          letter-spacing: 0.04em !important;
        }
        .aksara-brand-img {
          height: 48px !important;
          max-width: 420px !important;
        }
        @media (max-width: 1100px) {
          .ensiklopedia-layout-container {
            grid-template-columns: 260px 1fr !important;
            gap: 20px !important;
            padding: 20px 16px 60px 16px !important;
          }
        }
        @media (max-width: 950px) {
          .title-brand-text {
            font-size: 28px !important;
            letter-spacing: 0.02em !important;
          }
          .aksara-brand-img {
            height: 38px !important;
            max-width: 320px !important;
          }
          .ensiklopedia-header-inner {
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
            gap: 18px !important;
            padding: 20px 16px !important;
          }
          .ensiklopedia-header-logos {
            justify-content: center !important;
            flex-wrap: wrap !important;
          }
          .ensiklopedia-layout-container {
            grid-template-columns: 1fr !important;
            gap: 20px !important;
            padding: 16px 12px 50px 12px !important;
          }
          .ensiklopedia-sidebar {
            position: static !important;
            height: auto !important;
            max-height: none !important;
            overflow-x: auto !important;
            overflow-y: hidden !important;
            display: block !important;
            padding: 12px 14px !important;
            border-radius: 14px !important;
            background-color: #ffffff !important;
            border: 1px solid #e8e2d5 !important;
            box-shadow: 0 2px 10px rgba(24, 21, 18, 0.04) !important;
            -webkit-overflow-scrolling: touch !important;
            scrollbar-width: thin !important;
          }
          .ensiklopedia-sidebar::-webkit-scrollbar {
            height: 4px !important;
          }
          .ensiklopedia-sidebar::-webkit-scrollbar-track {
            background: #f8f6f0 !important;
            border-radius: 4px !important;
          }
          .ensiklopedia-sidebar::-webkit-scrollbar-thumb {
            background-color: #ebd9b5 !important;
            border-radius: 4px !important;
          }
          .ensiklopedia-sidebar-nav {
            display: grid !important;
            grid-template-rows: repeat(4, 36px) !important;
            grid-auto-flow: column !important;
            grid-auto-columns: max-content !important;
            gap: 8px 10px !important;
            width: max-content !important;
            padding: 2px 2px 4px 2px !important;
          }
          .ensiklopedia-sidebar-header,
          .ensiklopedia-sidebar-footer {
            display: none !important;
          }
          .ensiklopedia-sidebar-item {
            flex-shrink: 0 !important;
            width: auto !important;
            height: 36px !important;
            white-space: nowrap !important;
            padding: 0 13px !important;
            border-radius: 18px !important;
            display: inline-flex !important;
            align-items: center !important;
            justifyContent: center !important;
            gap: 8px !important;
            font-size: 12px !important;
            border: 1px solid #ebd9b5 !important;
            background-color: #fdfbf7 !important;
            box-sizing: border-box !important;
          }
          .ensiklopedia-sidebar-item.is-active-item {
            background-color: #181512 !important;
            color: #fdf6e7 !important;
            border-color: #181512 !important;
            box-shadow: 0 2px 8px rgba(24, 21, 18, 0.2) !important;
          }
          .ensiklopedia-sidebar-item.is-active-item span {
            color: #fdf6e7 !important;
          }
          .ensiklopedia-sidebar-item.is-active-item span:first-child {
            color: #f59e0b !important;
          }
          .ensiklopedia-sidebar-item .sidebar-chevron {
            display: none !important;
          }
        }
      `}</style>

      {/* GRAND INSTITUTIONAL HEADER */}
      <header style={{
        background: 'linear-gradient(180deg, #ffffff 0%, #fffdf8 55%, #fef8ee 100%)',
        borderBottom: '2px solid #f3e5c8',
        position: 'relative',
        zIndex: 30,
        boxShadow: '0 4px 20px rgba(200, 141, 39, 0.08), 0 1px 3px rgba(0, 0, 0, 0.03)'
      }}>
        {/* Luminous Top Gold Ribbon */}
        <div style={{
          height: '4px',
          background: 'linear-gradient(90deg, #f59e0b 0%, #fbbf24 25%, #fde047 50%, #fbbf24 75%, #f59e0b 100%)'
        }} />

        <div className="ensiklopedia-header-inner" style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '20px 28px'
        }}>
          {/* Institutional Partners Section (UNILA, Pemprov Lampung & Institut Admi Syarif) */}
          <div className="ensiklopedia-header-logos" style={{ display: 'flex', alignItems: 'center', gap: '16px', justifySelf: 'start' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                backgroundColor: '#ffffff',
                padding: '5px 8px',
                borderRadius: '8px',
                border: '1px solid #fef3c7',
                boxShadow: '0 2px 6px rgba(245, 158, 11, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <img
                  src={logoUnila}
                  alt="Logo Universitas Lampung"
                  style={{ height: '52px', width: 'auto', objectFit: 'contain' }}
                />
              </div>
              <div style={{
                backgroundColor: '#ffffff',
                padding: '5px 8px',
                borderRadius: '8px',
                border: '1px solid #fef3c7',
                boxShadow: '0 2px 6px rgba(245, 158, 11, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <img
                  src={logoProvinsiLampung}
                  alt="Logo Pemerintah Provinsi Lampung"
                  style={{ height: '52px', width: 'auto', objectFit: 'contain' }}
                />
              </div>
              <div style={{
                backgroundColor: '#ffffff',
                padding: '4px',
                borderRadius: '50%',
                border: '1px solid #fef3c7',
                boxShadow: '0 2px 6px rgba(245, 158, 11, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <img
                  src={logoAdmiSyarif}
                  alt="Logo Institut Admi Syarif"
                  style={{ height: '50px', width: '50px', borderRadius: '50%', objectFit: 'cover' }}
                />
              </div>
            </div>
          </div>

          {/* Center Brand / Grand Siger Emblem */}
          <div
            onClick={() => handleCategoryClick('beranda')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              cursor: 'pointer',
              userSelect: 'none',
              justifySelf: 'center'
            }}
          >
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '10px 14px',
              background: 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)',
              borderRadius: '14px',
              border: '1.5px solid #fde68a',
              boxShadow: '0 3px 12px rgba(245, 158, 11, 0.16)'
            }}>
              <SigerIcon width={58} height={36} color="#d97706" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <span
                className="title-brand-text"
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: '34px',
                  fontWeight: '800',
                  letterSpacing: '0.04em',
                  background: 'linear-gradient(135deg, #181512 0%, #4a2206 48%, #9a6712 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  lineHeight: 1.18,
                  display: 'inline-block',
                  whiteSpace: 'nowrap',
                  filter: 'drop-shadow(0 1px 2px rgba(200, 141, 39, 0.15))'
                }}
              >
                Ensiklopedia Lampung
              </span>
              <img
                src={aksaraLampungHeaderImg}
                alt="Aksara Lampung"
                className="aksara-brand-img"
                style={{
                  height: '48px',
                  width: 'auto',
                  maxWidth: '420px',
                  marginTop: '4px',
                  objectFit: 'contain',
                  opacity: 1,
                  filter: 'contrast(1.08) drop-shadow(0 1px 2px rgba(0, 0, 0, 0.08))'
                }}
              />
              <span style={{
                fontSize: '11px',
                fontWeight: '700',
                color: '#9a6712',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                marginTop: '3px'
              }}>
                Khazanah Kebudayaan, Sejarah & Pustaka Digital Lampung
              </span>
            </div>
          </div>

          {/* Right Action Tools: Prominent Search & Admin */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '12px', justifySelf: 'end' }}>
            <button
              onClick={() => setIsSearchOpen(true)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 18px',
                minWidth: '260px',
                backgroundColor: '#ffffff',
                border: '1.5px solid #fde68a',
                boxShadow: '0 2px 8px rgba(245, 158, 11, 0.08)',
                borderRadius: '8px',
                color: '#443f38',
                fontSize: '13.5px',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#ffffff';
                e.currentTarget.style.borderColor = '#f59e0b';
                e.currentTarget.style.boxShadow = '0 3px 12px rgba(245, 158, 11, 0.18)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#ffffff';
                e.currentTarget.style.borderColor = '#fde68a';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(245, 158, 11, 0.08)';
              }}
            >
              <Search size={16} style={{ color: '#d97706' }} />
              <span style={{ flex: 1, textAlign: 'left' }}>Cari entri, tokoh, naskah...</span>
              <kbd style={{
                fontSize: '10.5px',
                backgroundColor: '#fffbeb',
                border: '1px solid #fde68a',
                borderRadius: '4px',
                padding: '2px 6px',
                color: '#b45309',
                fontWeight: '600'
              }}>
                Ctrl+K
              </kbd>
            </button>

            {isAdmin && (
              <button
                onClick={() => handleCategoryClick('admin')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '9px 15px',
                  background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                  border: '1px solid #fbbf24',
                  boxShadow: '0 2px 8px rgba(217, 119, 6, 0.25)',
                  borderRadius: '8px',
                  color: '#ffffff',
                  fontSize: '12.5px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                <ShieldCheck size={15} style={{ color: '#ffffff' }} />
                <span>Admin</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* 2-COLUMN ARCHIVAL LAYOUT CONTAINER */}
      <div className="ensiklopedia-layout-container">

        {/* LEFT ARCHIVAL SIDEBAR (ALL CATEGORIES) */}
        <aside className="ensiklopedia-sidebar" style={{
          backgroundColor: '#ffffff',
          border: '1px solid #e8e2d5',
          borderRadius: '14px',
          padding: '16px 12px',
          boxShadow: '0 2px 10px rgba(24, 21, 18, 0.03)',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          position: 'sticky',
          top: '20px',
          height: 'fit-content'
        }}>
          {/* Sidebar Header */}
          <div className="ensiklopedia-sidebar-header" style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '2px',
            paddingBottom: '10px',
            borderBottom: '1px solid #f0ebe1',
            paddingLeft: '4px'
          }}>
            <span style={{
              fontSize: '10px',
              fontWeight: '800',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#9a6712'
            }}>
              Indeks Khazanah
            </span>
            <h3 style={{
              fontSize: '16px',
              fontWeight: '800',
              color: '#181512',
              margin: 0,
              fontFamily: "'Playfair Display', Georgia, serif"
            }}>
              Daftar Kategori
            </h3>
          </div>

          {/* Categories Navigation Items */}
          <nav className="ensiklopedia-sidebar-nav" style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '2px'
          }}>
            {CATEGORIES_LIST.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`ensiklopedia-sidebar-item ${isActive ? 'is-active-item' : ''}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '7px 11px',
                    borderRadius: '8px',
                    border: 'none',
                    backgroundColor: isActive ? '#181512' : 'transparent',
                    color: isActive ? '#fdf6e7' : '#443f38',
                    fontSize: '13px',
                    fontWeight: isActive ? '700' : '500',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.15s ease',
                    width: '100%'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = '#f4efe6';
                      e.currentTarget.style.color = '#181512';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = '#443f38';
                    }
                  }}
                >
                  <span style={{
                    color: isActive ? '#c88d27' : '#9a6712',
                    display: 'flex',
                    alignItems: 'center',
                    flexShrink: 0
                  }}>
                    {cat.icon}
                  </span>
                  <span style={{
                    flex: 1,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>
                    {cat.title}
                  </span>
                  {isActive && (
                    <ChevronRight size={13} className="sidebar-chevron" style={{ color: '#c88d27', flexShrink: 0 }} />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Sidebar Footer Cultural Card */}
          <div className="ensiklopedia-sidebar-footer" style={{
            marginTop: '6px',
            padding: '10px 12px',
            backgroundColor: '#faf8f5',
            borderRadius: '8px',
            border: '1px solid #f0ebe1',
            display: 'flex',
            flexDirection: 'column',
            gap: '3px'
          }}>
            <span style={{ fontSize: '10.5px', fontWeight: '800', color: '#9a6712', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Sang Bumi Ruwa Jurai
            </span>
            <p style={{ fontSize: '11px', color: '#686257', lineHeight: 1.45, margin: 0 }}>
              Dedikasi dokumentasi literatur, adat istiadat, dan sejarah Provinsi Lampung.
            </p>
          </div>
        </aside>

        {/* RIGHT MAIN CONTENT AREA */}
        <main className="ensiklopedia-main-content" style={{
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: '32px'
        }}>

          {/* ----------------- VIEW 1: BERANDA UTAMA (EDITORIAL MAGAZINE) ----------------- */}
          {activeCategory === 'beranda' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>

              {/* EDITORIAL HERO: KHAZANAH SANG BUMI RUWA JURAI */}
              <section style={{
                backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.90) 0%, rgba(180, 83, 9, 0.88) 100%), url(${tapisCategoryBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                color: '#ffffff',
                borderRadius: '16px',
                border: '1.5px solid #fde68a',
                padding: '36px 44px',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 8px 24px rgba(15, 23, 42, 0.14)'
              }}>
                <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                    <span style={{
                      fontSize: '11px',
                      fontWeight: '800',
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                      color: '#fef08a',
                      backgroundColor: 'rgba(255, 255, 255, 0.15)',
                      padding: '4px 12px',
                      borderRadius: '4px',
                      border: '1px solid rgba(254, 240, 138, 0.4)',
                      backdropFilter: 'blur(4px)'
                    }}>
                      Khazanah & Preservasi Peradaban
                    </span>
                    <span style={{ fontSize: '12px', color: '#fde68a', fontWeight: '600' }}>
                      Sang Bumi Ruwa Jurai
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '980px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                      <div style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.15)',
                        border: '1px solid rgba(254, 240, 138, 0.5)',
                        borderRadius: '10px',
                        padding: '8px 12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backdropFilter: 'blur(4px)',
                        boxShadow: '0 3px 12px rgba(0, 0, 0, 0.2)'
                      }}>
                        <SigerIcon width={36} height={22} color="#fef08a" />
                      </div>
                      <h1 style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                        fontSize: '32px',
                        lineHeight: 1.25,
                        fontWeight: '900',
                        letterSpacing: '-0.01em',
                        color: '#ffffff',
                        margin: 0,
                        textShadow: '0 2px 4px rgba(0,0,0,0.5)'
                      }}>
                        Ensiklopedia Kebudayaan, Sejarah & Pustaka Digital Lampung
                      </h1>
                    </div>

                    <div style={{
                      width: '100%',
                      height: '2px',
                      background: 'linear-gradient(90deg, rgba(254, 240, 138, 0.8) 0%, rgba(217, 119, 6, 0.6) 50%, rgba(254, 240, 138, 0.1) 100%)',
                      borderRadius: '2px',
                      margin: '2px 0 4px 0'
                    }} />

                    {/* Penjelasan Komprehensif Tentang Ensiklopedia */}
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '10px',
                      backgroundColor: 'rgba(15, 23, 42, 0.45)',
                      padding: '18px 22px',
                      borderRadius: '12px',
                      border: '1px solid rgba(254, 240, 138, 0.35)',
                      backdropFilter: 'blur(8px)',
                      boxShadow: '0 4px 18px rgba(0, 0, 0, 0.25)'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{
                          fontSize: '10.5px',
                          fontWeight: '800',
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          color: '#fef08a',
                          backgroundColor: 'rgba(255, 255, 255, 0.12)',
                          padding: '3px 10px',
                          borderRadius: '4px',
                          border: '1px solid rgba(254, 240, 138, 0.3)'
                        }}>
                          Tentang Ensiklopedia
                        </span>
                        <span style={{ fontSize: '12px', color: '#fde68a', fontWeight: '600' }}>
                          Pustaka Pengetahuan Terbuka & Preservasi Budaya
                        </span>
                      </div>

                      <p style={{
                        fontSize: '14.5px',
                        lineHeight: 1.75,
                        color: '#f8fafc',
                        margin: 0,
                        textShadow: '0 1px 2px rgba(0,0,0,0.4)'
                      }}>
                        <strong>Ensiklopedia Lampung</strong> adalah platform literasi digital terbuka <em>(open-access)</em> yang menghimpun rekaman komprehensif kebudayaan, sejarah peradaban, nilai-nilai adat istiadat, kebahasaan, dan potensi 15 kabupaten/kota di Provinsi Lampung. Diinisiasi oleh Guru Besar Universitas Lampung, <strong>Prof. Admi Syarif, Ph.D.</strong>, bersama akademisi lintas bidang dan budayawan, platform ini hadir sebagai jembatan pengetahuan antargenerasi untuk merawat identitas luhur Sang Bumi Ruwa Jurai dari ancaman kepunahan di era disrupsi informasi modern.
                      </p>

                      {/* 3 Pilar Layanan Pengetahuan Ensiklopedia */}
                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                        gap: '10px',
                        marginTop: '6px',
                        paddingTop: '12px',
                        borderTop: '1px solid rgba(254, 240, 138, 0.2)'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                          <Landmark size={15} style={{ color: '#fef08a', flexShrink: 0, marginTop: '2px' }} />
                          <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span style={{ fontSize: '12px', fontWeight: '700', color: '#ffffff' }}>
                              Rekonstruksi Sejarah & Adat
                            </span>
                            <span style={{ fontSize: '11px', color: '#cbd5e1', lineHeight: 1.45 }}>
                              Peradaban Sekala Brak, dualitas Pepadun-Saibatin & kriya Tapis.
                            </span>
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                          <MessageSquare size={15} style={{ color: '#fef08a', flexShrink: 0, marginTop: '2px' }} />
                          <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span style={{ fontSize: '12px', fontWeight: '700', color: '#ffffff' }}>
                              Bahasa & Sastra Digital
                            </span>
                            <span style={{ fontSize: '11px', color: '#cbd5e1', lineHeight: 1.45 }}>
                              Kamus dwidialek (Api & Nyow), pedoman Had Lampung & sastra tutur.
                            </span>
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                          <BookOpen size={15} style={{ color: '#fef08a', flexShrink: 0, marginTop: '2px' }} />
                          <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span style={{ fontSize: '12px', fontWeight: '700', color: '#ffffff' }}>
                              Perpustakaan Dokumen PDF
                            </span>
                            <span style={{ fontSize: '11px', color: '#cbd5e1', lineHeight: 1.45 }}>
                              Repositori buku referensi dan naskah riset ilmiah bebas unduh.
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* The Four Pillars of Piil Pesenggiri */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '14px',
                    marginTop: '8px',
                    paddingTop: '18px',
                    borderTop: '1px solid rgba(254, 240, 138, 0.25)'
                  }}>
                    <div style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(254, 240, 138, 0.3)',
                      boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
                      backdropFilter: 'blur(4px)',
                      borderRadius: '10px',
                      padding: '16px 18px'
                    }}>
                      <span style={{ fontSize: '11px', fontWeight: '800', color: '#fef08a', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                        Pilar Falsafah I
                      </span>
                      <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#ffffff', margin: '4px 0', fontFamily: 'Georgia, serif' }}>
                        Juluk Adok
                      </h4>
                      <p style={{ fontSize: '12.5px', color: '#e2e8f0', lineHeight: 1.55, margin: 0 }}>
                        Integritas moral, gelar kehormatan adat, dan tanggung jawab martabat pribadi.
                      </p>
                    </div>

                    <div style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(254, 240, 138, 0.3)',
                      boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
                      backdropFilter: 'blur(4px)',
                      borderRadius: '10px',
                      padding: '16px 18px'
                    }}>
                      <span style={{ fontSize: '11px', fontWeight: '800', color: '#fef08a', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                        Pilar Falsafah II
                      </span>
                      <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#ffffff', margin: '4px 0', fontFamily: 'Georgia, serif' }}>
                        Nemui Nyimah
                      </h4>
                      <p style={{ fontSize: '12.5px', color: '#e2e8f0', lineHeight: 1.55, margin: 0 }}>
                        Keterbukaan hati, kesopanan luhur, dan kehangatan menyambut tetamu serta sesama.
                      </p>
                    </div>

                    <div style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(254, 240, 138, 0.3)',
                      boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
                      backdropFilter: 'blur(4px)',
                      borderRadius: '10px',
                      padding: '16px 18px'
                    }}>
                      <span style={{ fontSize: '11px', fontWeight: '800', color: '#fef08a', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                        Pilar Falsafah III
                      </span>
                      <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#ffffff', margin: '4px 0', fontFamily: 'Georgia, serif' }}>
                        Nengah Nyappur
                      </h4>
                      <p style={{ fontSize: '12.5px', color: '#e2e8f0', lineHeight: 1.55, margin: 0 }}>
                        Musyawarah mufakat, pergaulan luas yang berwawasan, dan sifat egaliter.
                      </p>
                    </div>

                    <div style={{
                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                      border: '1px solid rgba(254, 240, 138, 0.3)',
                      boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
                      backdropFilter: 'blur(4px)',
                      borderRadius: '10px',
                      padding: '16px 18px'
                    }}>
                      <span style={{ fontSize: '11px', fontWeight: '800', color: '#fef08a', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                        Pilar Falsafah IV
                      </span>
                      <h4 style={{ fontSize: '16px', fontWeight: '700', color: '#ffffff', margin: '4px 0', fontFamily: 'Georgia, serif' }}>
                        Sakai Sambayan
                      </h4>
                      <p style={{ fontSize: '12.5px', color: '#e2e8f0', lineHeight: 1.55, margin: 0 }}>
                        Semangat gotong royong, tolong menolong, dan solidaritas persaudaraan sejati.
                      </p>
                    </div>
                  </div>

                  {/* Quick Action Navigation Buttons */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginTop: '6px' }}>
                    <button
                      onClick={() => handleCategoryClick('sejarah')}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        background: 'linear-gradient(135deg, #d97706 0%, #b45309 100%)',
                        color: '#ffffff',
                        border: '1px solid #fde68a',
                        borderRadius: '8px',
                        padding: '10px 20px',
                        fontSize: '13.5px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        boxShadow: '0 4px 14px rgba(180, 83, 9, 0.40)',
                        transition: 'all 0.15s ease'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.filter = 'brightness(1.12)'}
                      onMouseLeave={(e) => e.currentTarget.style.filter = 'brightness(1)'}
                    >
                      <span>Eksplorasi Sejarah & Adat</span>
                      <ArrowRight size={15} />
                    </button>

                    <button
                      onClick={() => handleCategoryClick('perpustakaan')}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        backgroundColor: 'rgba(255, 255, 255, 0.12)',
                        color: '#ffffff',
                        border: '1px solid rgba(254, 240, 138, 0.4)',
                        borderRadius: '8px',
                        padding: '10px 18px',
                        fontSize: '13.5px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.2)',
                        transition: 'all 0.15s ease',
                        backdropFilter: 'blur(4px)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = '#fef08a';
                        e.currentTarget.style.backgroundColor = 'rgba(254, 240, 138, 0.2)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(254, 240, 138, 0.4)';
                        e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.12)';
                      }}
                    >
                      <BookOpen size={15} style={{ color: '#fef08a' }} />
                      <span>Perpustakaan Buku PDF</span>
                    </button>

                    <button
                      onClick={() => handleCategoryClick('wilayah')}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        backgroundColor: 'rgba(255, 255, 255, 0.12)',
                        color: '#ffffff',
                        border: '1px solid rgba(254, 240, 138, 0.4)',
                        borderRadius: '8px',
                        padding: '10px 18px',
                        fontSize: '13.5px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.2)',
                        transition: 'all 0.15s ease',
                        backdropFilter: 'blur(4px)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = '#fef08a';
                        e.currentTarget.style.backgroundColor = 'rgba(254, 240, 138, 0.2)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(254, 240, 138, 0.4)';
                        e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.12)';
                      }}
                    >
                      <Map size={15} style={{ color: '#fef08a' }} />
                      <span>15 Kabupaten & Kota</span>
                    </button>
                  </div>
                </div>
              </section>

              {/* SECTION 1: CURATED CULTURAL HIGHLIGHTS / KHAZANAH PILIHAN */}
              <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  borderBottom: '2px solid #e8e2d5',
                  paddingBottom: '12px'
                }}>
                  <div>
                    <span style={{
                      fontSize: '11px',
                      fontWeight: '700',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: '#9a6712'
                    }}>
                      Khazanah Warisan Nusantara
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <SigerIcon width={24} height={16} color="#9a6712" />
                      <h2 style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                        fontSize: '26px',
                        fontWeight: '800',
                        color: '#181512',
                        margin: '4px 0 0 0'
                      }}>
                        Sorotan Ragam Kebudayaan & Alam Lampung
                      </h2>
                    </div>
                  </div>
                  <span style={{ fontSize: '13px', color: '#686257' }}>
                    Dokumentasi visual autentik Sang Bumi Ruwa Jurai
                  </span>
                </div>

                {/* Curated Grid of 6 Exhibits */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
                  gap: '24px'
                }}>
                  {CURATED_EXHIBITS.map((item) => (
                    <article
                      key={item.id}
                      onClick={() => handleCategoryClick(item.categoryId)}
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #e8e2d5',
                        borderRadius: '12px',
                        overflow: 'hidden',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        boxShadow: '0 2px 8px rgba(24, 21, 18, 0.04)',
                        transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-3px)';
                        e.currentTarget.style.boxShadow = '0 10px 24px rgba(24, 21, 18, 0.08)';
                        e.currentTarget.style.borderColor = '#c88d27';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 2px 8px rgba(24, 21, 18, 0.04)';
                        e.currentTarget.style.borderColor = '#e8e2d5';
                      }}
                    >
                      <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                        <img
                          src={item.image}
                          alt={item.title}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            transition: 'transform 0.3s ease'
                          }}
                        />
                        <div style={{
                          position: 'absolute',
                          top: '12px',
                          left: '12px',
                          backgroundColor: '#181512',
                          color: '#fdf6e7',
                          fontSize: '11px',
                          fontWeight: '700',
                          padding: '4px 10px',
                          borderRadius: '4px',
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase'
                        }}>
                          {item.badge}
                        </div>
                      </div>

                      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                        <span style={{ fontSize: '11.5px', fontWeight: '700', color: '#9a6712', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                          {item.categoryLabel}
                        </span>
                        <h3 style={{
                          fontFamily: "'Playfair Display', Georgia, serif",
                          fontSize: '19px',
                          fontWeight: '700',
                          color: '#181512',
                          margin: 0,
                          lineHeight: 1.3
                        }}>
                          {item.title}
                        </h3>
                        <p style={{
                          fontSize: '13px',
                          color: '#57534e',
                          lineHeight: 1.6,
                          margin: 0,
                          flex: 1
                        }}>
                          {item.subtitle}
                        </p>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '12.5px',
                          fontWeight: '700',
                          color: '#9a6712',
                          marginTop: '12px',
                          paddingTop: '10px',
                          borderTop: '1px solid #f4efe6'
                        }}>
                          <span>Buka Bab Pengetahuan</span>
                          <ChevronRight size={14} />
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              {/* SECTION 2: DIGITAL LIBRARY REPOSITORY HIGHLIGHT */}
              <section style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e8e2d5',
                borderRadius: '16px',
                padding: '32px',
                boxShadow: '0 2px 10px rgba(24, 21, 18, 0.04)',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px',
                  borderBottom: '1px solid #f4efe6',
                  paddingBottom: '16px'
                }}>
                  <div>
                    <span style={{ fontSize: '11px', fontWeight: '700', color: '#9a6712', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
                      Repositori Naskah & Dokumen
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <SigerIcon width={24} height={16} color="#9a6712" />
                      <h2 style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                        fontSize: '24px',
                        fontWeight: '800',
                        color: '#181512',
                        margin: '4px 0 0 0'
                      }}>
                        Perpustakaan Digital Kebudayaan Lampung
                      </h2>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCategoryClick('perpustakaan')}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '8px 16px',
                      backgroundColor: '#fdf6e7',
                      border: '1px solid #ebd9b5',
                      borderRadius: '6px',
                      color: '#8f5c09',
                      fontSize: '13px',
                      fontWeight: '700',
                      cursor: 'pointer'
                    }}
                  >
                    <span>Katalog Lengkap ({pdfBooks.length} Dokumen)</span>
                    <ArrowRight size={14} />
                  </button>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: '16px'
                }}>
                  {pdfBooks.slice(0, 4).map((book) => (
                    <div
                      key={book.id}
                      onClick={() => handleCategoryClick('perpustakaan')}
                      style={{
                        border: '1px solid #e8e2d5',
                        borderRadius: '10px',
                        padding: '16px',
                        backgroundColor: '#faf8f5',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '12px',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = '#c88d27';
                        e.currentTarget.style.backgroundColor = '#ffffff';
                        e.currentTarget.style.boxShadow = '0 6px 16px rgba(24, 21, 18, 0.06)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = '#e8e2d5';
                        e.currentTarget.style.backgroundColor = '#faf8f5';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                        <div style={{
                          width: '38px',
                          height: '38px',
                          borderRadius: '8px',
                          backgroundColor: '#fdf6e7',
                          border: '1px solid #ebd9b5',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#9a6712',
                          flexShrink: 0
                        }}>
                          {getBookCategoryIcon(book.kategori)}
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                          <span style={{ fontSize: '11px', fontWeight: '700', color: '#9a6712' }}>
                            {book.kategori || 'Literatur'}
                          </span>
                          <h4 style={{
                            fontSize: '13.5px',
                            fontWeight: '700',
                            color: '#181512',
                            margin: '2px 0',
                            lineHeight: 1.35,
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden'
                          }}>
                            {book.judul}
                          </h4>
                          <span style={{ fontSize: '11.5px', color: '#686257' }}>
                            {book.penulis} &bull; {book.tahun}
                          </span>
                        </div>
                      </div>

                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: '11.5px',
                        paddingTop: '8px',
                        borderTop: '1px solid #e8e2d5'
                      }}>
                        <span style={{ color: '#80796d', fontWeight: '600' }}>
                          {book.ukuran || 'PDF'}
                        </span>
                        <span style={{ color: '#842029', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <span>Unduh Dokumen</span>
                          <Download size={12} />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* SECTION 3: TOKOH & CENDEKIAWAN LAMPUNG */}
              <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  borderBottom: '2px solid #e8e2d5',
                  paddingBottom: '12px'
                }}>
                  <div>
                    <span style={{
                      fontSize: '11px',
                      fontWeight: '700',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: '#9a6712'
                    }}>
                      Keteladanan & Jejak Sejarah
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <SigerIcon width={24} height={16} color="#9a6712" />
                      <h2 style={{
                        fontFamily: "'Playfair Display', Georgia, serif",
                        fontSize: '26px',
                        fontWeight: '800',
                        color: '#181512',
                        margin: '4px 0 0 0'
                      }}>
                        Pahlawan, Budayawan & Cendekiawan
                      </h2>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCategoryClick('tokoh')}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      padding: '6px 14px',
                      backgroundColor: 'transparent',
                      border: '1px solid #d8d1c0',
                      borderRadius: '6px',
                      color: '#181512',
                      fontSize: '13px',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    <span>Lihat Seluruh Biografi</span>
                    <ArrowRight size={14} />
                  </button>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                  gap: '16px'
                }}>
                  {HISTORICAL_FIGURES.map((fig) => (
                    <div
                      key={fig.id}
                      onClick={() => handleCategoryClick('tokoh')}
                      style={{
                        backgroundColor: '#ffffff',
                        border: '1px solid #e8e2d5',
                        borderRadius: '10px',
                        padding: '20px',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '16px',
                        cursor: 'pointer',
                        boxShadow: '0 2px 6px rgba(24, 21, 18, 0.03)',
                        transition: 'all 0.15s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = '#c88d27';
                        e.currentTarget.style.boxShadow = '0 6px 16px rgba(24, 21, 18, 0.06)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = '#e8e2d5';
                        e.currentTarget.style.boxShadow = '0 2px 6px rgba(24, 21, 18, 0.03)';
                      }}
                    >
                      <div style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '8px',
                        backgroundColor: '#fdf6e7',
                        border: '1px solid #ebd9b5',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#9a6712',
                        flexShrink: 0
                      }}>
                        {fig.icon}
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', minWidth: 0 }}>
                        <h4 style={{
                          fontFamily: "'Playfair Display', Georgia, serif",
                          fontSize: '16px',
                          fontWeight: '700',
                          color: '#181512',
                          margin: 0
                        }}>
                          {fig.name}
                        </h4>
                        <span style={{ fontSize: '11.5px', fontWeight: '700', color: '#842029' }}>
                          {fig.role}
                        </span>
                        <p style={{ fontSize: '12px', color: '#57534e', lineHeight: 1.5, margin: '4px 0 0 0' }}>
                          {fig.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* SECTION 4: DEWAN PAKAR & ATRIBUSI AKADEMIK (PROF. ADMI SYARIF) */}
              <section style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e8e2d5',
                borderRadius: '16px',
                padding: '36px 40px',
                boxShadow: '0 2px 10px rgba(24, 21, 18, 0.04)',
                display: 'grid',
                gridTemplateColumns: 'minmax(260px, 300px) 1fr',
                gap: '36px',
                alignItems: 'center'
              }}>
                {/* Portrait & Badges */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '14px' }}>
                  <div style={{
                    position: 'relative',
                    width: '150px',
                    height: '150px',
                    borderRadius: '50%',
                    padding: '4px',
                    backgroundColor: '#ffffff',
                    border: '2px solid #c88d27',
                    boxShadow: '0 4px 16px rgba(200, 141, 39, 0.15)'
                  }}>
                    <img
                      src={profAdmiSyarifImg}
                      alt="Prof. Admi Syarif, Ph.D."
                      style={{
                        width: '100%',
                        height: '100%',
                        borderRadius: '50%',
                        objectFit: 'cover'
                      }}
                    />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                    <span style={{
                      fontSize: '10px',
                      fontWeight: '700',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: '#9a6712',
                      backgroundColor: '#fdf6e7',
                      padding: '3px 10px',
                      borderRadius: '4px',
                      border: '1px solid #ebd9b5',
                      alignSelf: 'center'
                    }}>
                      Inisiator & Penulis Utama
                    </span>
                    <h3 style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: '18px',
                      fontWeight: '800',
                      color: '#181512',
                      margin: '6px 0 2px 0'
                    }}>
                      Prof. Admi Syarif, Ph.D.
                    </h3>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: '#686257' }}>
                      Guru Besar Universitas Lampung (UNILA)
                    </span>
                  </div>
                </div>

                {/* Biographical Narrative */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <span style={{
                    fontSize: '11px',
                    fontWeight: '700',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#9a6712'
                  }}>
                    Dewan Pakar & Kepenulisan
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <SigerIcon width={24} height={16} color="#9a6712" />
                    <h3 style={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontSize: '22px',
                      fontWeight: '800',
                      color: '#181512',
                      margin: 0
                    }}>
                      Profil Prof. Admi Syarif, Ph.D.
                    </h3>
                  </div>
                  <p style={{
                    fontSize: '13.5px',
                    lineHeight: 1.7,
                    color: '#443f38',
                    margin: 0
                  }}>
                    Prof. Admi Syarif meraih gelar Ph.D. pada bidang Teknologi Informasi dan Rekayasa Sistem dari Ashikaga
                    Institute of Technology, Jepang pada tahun 2004. Beliau mengabdi sebagai Guru Besar di Universitas
                    Lampung, anggota Dewan Riset Daerah (DRD) Provinsi Lampung, anggota Reviewer Penelitian Nasional (RPN),
                    serta anggota Dewan Pakar Majelis Penyimbang Adat Lampung (MPAL).
                  </p>
                  <p style={{
                    fontSize: '13.5px',
                    lineHeight: 1.7,
                    color: '#443f38',
                    margin: 0
                  }}>
                    Platform Ensiklopedia Lampung Digital ini diinisiasi sebagai komitmen akademis dan kultural untuk
                    memastikan bahwa warisan falsafah, sejarah peradaban, sastra lisan, dan kekayaan tradisi Sang Bumi Ruwa Jurai
                    terarsip secara ilmiah dan dapat diakses dengan mudah oleh generasi penerus bangsa.
                  </p>

                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '8px',
                    marginTop: '4px'
                  }}>
                    <span style={{ fontSize: '11.5px', fontWeight: '600', color: '#443f38', backgroundColor: '#f4efe6', padding: '4px 10px', borderRadius: '4px' }}>
                      Kecerdasan Buatan & Sistem Pakar
                    </span>
                    <span style={{ fontSize: '11.5px', fontWeight: '600', color: '#443f38', backgroundColor: '#f4efe6', padding: '4px 10px', borderRadius: '4px' }}>
                      Majelis Penyimbang Adat Lampung (MPAL)
                    </span>
                    <span style={{ fontSize: '11.5px', fontWeight: '600', color: '#443f38', backgroundColor: '#f4efe6', padding: '4px 10px', borderRadius: '4px' }}>
                      Dewan Riset Daerah (DRD)
                    </span>
                  </div>
                </div>
              </section>

              {/* SECTION 5: STATISTIK PENGUNJUNG GLOBAL MENURUT NEGARA */}
              <CountryVisitorCounter />

            </div>
          ) : (
            /* ----------------- VIEW 2: FULL-WIDTH CATEGORY MODULE VIEW ----------------- */
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>

              {/* Breadcrumb Navigation Bar */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: '#ffffff',
                border: '1px solid #e8e2d5',
                borderRadius: '8px',
                padding: '10px 18px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#686257' }}>
                  <span
                    onClick={() => handleCategoryClick('beranda')}
                    style={{ color: '#9a6712', fontWeight: '600', cursor: 'pointer' }}
                  >
                    Beranda
                  </span>
                  <ChevronRight size={14} />
                  <span style={{ fontWeight: '700', color: '#181512' }}>
                    {activeCategoryObj?.title || 'Kategori'}
                  </span>
                </div>

                <button
                  onClick={() => handleCategoryClick('beranda')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '5px 12px',
                    backgroundColor: '#f4efe6',
                    border: '1px solid #e8e2d5',
                    borderRadius: '6px',
                    color: '#443f38',
                    fontSize: '12px',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  <ArrowLeft size={13} />
                  <span>Kembali ke Beranda</span>
                </button>
              </div>

              {/* Active Category Module Rendering with Full Comfortable Width */}
              <div style={{ width: '100%' }}>
                {activeCategory === 'kontributor' && <ContributorView />}
                {activeCategory === 'sejarah' && <SejarahTimelineView />}
                {(activeCategory === 'tentang' || activeCategory === 'masyarakat') && <TentangLampungView />}
                {activeCategory === 'bahasa' && <BahasaKamusView />}
                {activeCategory === 'tokoh' && <TokohView />}
                {activeCategory === 'seni' && <SeniTradisiView />}
                {activeCategory === 'kuliner' && <KulinerView />}
                {activeCategory === 'wilayah' && <WilayahView />}
                {activeCategory === 'alam' && <KelahiranPerkawinanKematianView />}
                {activeCategory === 'warisan' && <OlehOlehView />}
                {activeCategory === 'wisata' && <WisataView />}
                {activeCategory === 'ekonomi' && <KudapanMinumanView />}
                {activeCategory === 'pendidikan' && <PendidikanSainsView />}
                {activeCategory === 'data' && <PeribahasaPantunGaulView />}
                {activeCategory === 'perpustakaan' && <PerpustakaanView />}
                {activeCategory === 'peta' && <FloraFaunaView />}
                {activeCategory === 'admin' && <AdminDashboardView onNavigatePublic={() => setActiveCategory('beranda')} />}
              </div>

            </div>
          )}

        </main>
      </div>

      {/* INSTITUTIONAL ACADEMIC & ARCHIVAL FOOTER */}
      <Navbar />

      {/* SEARCH MODAL */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectItem={handleSelectItemFromSearch}
      />
    </div>
  );
};

export default LandingPage;
import '@/styles/App.scss';
import { useNavigate, useParams } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import Header from '@/components/layout/header';
import Loaders from '@/components/common/Loading';
import ButtonPagination from '@/components/common/ButtonPagination';
import List from '@/components/layout/list';
import Navbar from '@/components/layout/navbar';
import NotFound from '@/pages/main/NotFound';
import getPaginatedList from '@/features/utils/usePaginationLimit';
import ParticlesComponent from '@/features/particles/ParticlesComponent';
import fetchDinosaurus from '@/features/hooks/fetchDinosaurus';
import SigerIcon from '@/components/common/SigerIcon';
import { Search, Shuffle, BookOpen } from 'lucide-react';

const PagesList = () => {
  const navigate = useNavigate();
  const { pageNumber } = useParams();
  const [error, setError] = useState(null);
  const [dinosaurus, setDinosaurus] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const dinoPerPages = 4;
  const currentPage = Math.max(1, parseInt(pageNumber, 10) || 1);
  
  useEffect(() => {
    document.title = 'Ensiklopedia Lampung';
    fetchDinosaurus(setDinosaurus, setIsLoading, setError, 800);
  }, [currentPage]);

  // Categories list for Lampung Books
  const categories = [
    'Semua', 
    'Sejarah & Perjuangan', 
    'Bahasa & Sastra Daerah', 
    'Folklor & Tradisi Lisan', 
    'Antropologi & Adat Istiadat', 
    'Sains & Geografi',
    'Kudapan Kue dan Minuman Khas Lampung'
  ];

  // Filter books based on search query and category with null-safety
  const filteredBooks = Array.isArray(dinosaurus) ? dinosaurus.filter(book => {
    if (!book) return false;
    const matchesSearch = (book.nama || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (book.penemu || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (book.deskripsi || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (book.fosil_ditemukan_di || '').toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Semua' || (book.periode || '').toLowerCase().includes(selectedCategory.toLowerCase());
    return matchesSearch && matchesCategory;
  }) : [];

  const totalPages = Math.max(1, Math.ceil(filteredBooks.length / dinoPerPages));
  const safePageNumber = pageNumber ? pageNumber : '1';
  const paginatedItems = getPaginatedList(currentPage, safePageNumber, dinoPerPages, filteredBooks);
  const iconButton = ['search-sharp', 'options'];

  const handleRandomBook = () => {
    if (!Array.isArray(dinosaurus) || dinosaurus.length === 0) return;
    const randomIndex = Math.floor(Math.random() * dinosaurus.length);
    const randomBook = dinosaurus[randomIndex];
    if (randomBook && randomBook.nama) {
      const species = randomBook.nama.split(' ').join('').toLocaleLowerCase();
      navigate(`/ensiklopedia-lampung/details/${species}`);
    }
  };

  // Safe fallback if page number exceeds total pages
  if (pageNumber && (isNaN(pageNumber) || (totalPages > 0 && currentPage > totalPages) || parseInt(pageNumber, 10) <= 0)) {
   if (!isLoading && searchQuery === '' && selectedCategory === 'Semua') {
     return ( <NotFound /> );
   }
  }
  
  return (
    <>
     <div className="container" style={{ width: '100%', maxWidth: '1040px', margin: '0 auto', padding: '80px 20px 90px 20px' }}>
      <ParticlesComponent icons="📚" />
      <Header button={iconButton} title="Ensiklopedia Lampung" />

       <style>{`
         .hero-cultural-banner {
           display: flex;
           align-items: center;
           justify-content: space-between;
           gap: 16px;
           padding: 20px 24px;
         }
         @media (max-width: 640px) {
           .hero-cultural-banner {
             flex-direction: column !important;
             text-align: center !important;
             padding: 16px 14px !important;
           }
         }
       `}</style>

       {/* Hero Lampung Cultural Banner */}
       <div className="hero-cultural-banner" style={{
         width: '100%',
         backgroundColor: '#ffffff',
         border: '1px solid #e2e8f0',
         borderTop: '4px solid #f59e0b',
         borderRadius: '12px',
         marginBottom: '20px',
         boxShadow: '0 4px 16px rgba(0, 0, 0, 0.03)',
         position: 'relative',
         overflow: 'hidden'
       }}>
         <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1, zIndex: 2 }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
             <span style={{ fontSize: '11px', fontWeight: '800', color: '#b45309', letterSpacing: '1px', textTransform: 'uppercase', backgroundColor: '#fffbeb', padding: '3px 10px', borderRadius: '4px', border: '1px solid #fde68a' }}>
               KHAZANAH SANG BUMI RUWA JURAI
             </span>
           </div>
           <h2 style={{ fontSize: '20px', fontWeight: '800', color: '#0f172a', margin: 0, fontFamily: 'Georgia, serif' }}>
             Pustaka Sejarah, Kebudayaan & Literatur Lampung
           </h2>
           <p style={{ fontSize: '12.5px', color: '#475569', margin: 0, fontStyle: 'italic' }}>
             "Piil Pesenggiri &bull; Nemui Nyimah &bull; Nengah Nyappur &bull; Sakai Sambayan"
           </p>
         </div>

         {/* Decorative Siger Icon Right */}
         <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, zIndex: 2, backgroundColor: '#fffbeb', padding: '10px 14px', borderRadius: '12px', border: '1px solid #fde68a' }}>
           <SigerIcon width={56} height={46} />
         </div>
       </div>

       {/* Interactive Search & Filter Controls */}
       <div className="search-filter-section" style={{ width: '100%', marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
         <div style={{ display: 'flex', gap: '12px', width: '100%', alignItems: 'center' }}>
           <div style={{ position: 'relative', flex: 1 }}>
             <Search size={18} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#d97706' }} />
             <input 
               type="text"
               className="search-input-field"
               placeholder="Cari buku Lampung, Radin Intan, Krakatau..."
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               style={{
                 width: '100%',
                 padding: '12px 14px 12px 42px',
                 borderRadius: '10px',
                 border: '1px solid #cbd5e1',
                 backgroundColor: '#ffffff',
                 color: '#0f172a',
                 fontSize: '13.5px',
                 outline: 'none',
                 boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)',
                 transition: 'all 0.2s ease'
               }}
             />
           </div>
           <button
             onClick={handleRandomBook}
             className="pill-btn"
             title="Rekomendasi Acak Buku Lampung"
             style={{
               padding: '12px 18px',
               borderRadius: '10px',
               border: '1px solid #d97706',
               backgroundColor: '#fffbeb',
               color: '#92400e',
               fontSize: '13px',
               fontWeight: '700',
               cursor: 'pointer',
               display: 'flex',
               alignItems: 'center',
               gap: '8px',
               whiteSpace: 'nowrap',
               boxShadow: '0 2px 8px rgba(217, 119, 6, 0.15)'
             }}
           >
             <Shuffle size={16} style={{ color: '#d97706' }} />
             Acak Buku
           </button>
         </div>

         {/* Category Filter Pills */}
         <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '6px', scrollbarWidth: 'none' }}>
           {categories.map((cat, idx) => (
             <button
               key={idx}
               className="pill-btn"
               onClick={() => setSelectedCategory(cat)}
               style={{
                 padding: '8px 16px',
                 borderRadius: '24px',
                 fontSize: '12.5px',
                 fontWeight: '600',
                 cursor: 'pointer',
                 whiteSpace: 'nowrap',
                 border: selectedCategory === cat ? '1px solid #d97706' : '1px solid #e2e8f0',
                 backgroundColor: selectedCategory === cat ? '#d97706' : '#ffffff',
                 color: selectedCategory === cat ? '#ffffff' : '#475569',
                 boxShadow: selectedCategory === cat ? '0 4px 12px rgba(217, 119, 6, 0.3)' : '0 2px 4px rgba(0,0,0,0.02)'
               }}
             >
               {cat}
             </button>
           ))}
         </div>
       </div>

       <section style={{ width: '100%' }}>
         {!isLoading ? (
          <>
           {paginatedItems.length > 0 ? (
             paginatedItems.map(({ nama, periode, deskripsi, lokasi_fosil }, index) => (
               <List
                 key={index}
                 dinosaurus={nama}
                 periode={periode}
                 deskripsi={deskripsi}
                 lokasi={lokasi_fosil}
               />
             ))
           ) : (
             <div style={{ textAlign: 'center', padding: '50px 20px', color: '#64748b', backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
               <BookOpen size={54} style={{ color: '#cbd5e1', marginBottom: '12px' }} />
               <p style={{ fontSize: '15px', fontWeight: '600', color: '#334155' }}>Tidak ada buku Lampung yang sesuai dengan pencarian.</p>
               <button 
                 onClick={() => { setSearchQuery(''); setSelectedCategory('Semua'); }}
                 style={{ marginTop: '14px', padding: '8px 18px', borderRadius: '8px', backgroundColor: '#1d4ed8', color: '#ffffff', fontSize: '13px', fontWeight: '600', cursor: 'pointer', border: 'none' }}
               >
                 Reset Filter
               </button>
             </div>
           )}
           
           {paginatedItems.length > 0 && (
             <ButtonPagination
               pageNumber={safePageNumber} 
               currentPage={currentPage} 
               totalPages={totalPages}
             />
           )}
          </>
          ) : (<Loaders type="gif" />) }
       </section>
      <Navbar />
     </div>
    </>
  )
}

export default PagesList;
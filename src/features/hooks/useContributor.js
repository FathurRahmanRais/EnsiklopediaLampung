import { useState, useEffect } from 'react';
import { savePdfFileToDB } from '@/utils/pdfStorage';

const INITIAL_CONTRIBUTIONS = [
  {
    id: 'contrib-1',
    judul: 'Tradisi Nyeser: Ritual Tangkap Ikan Tradisional Pesisir Barat',
    penulis: 'Ahmad Fauzi, S.Pd.',
    institusi: 'Komunitas Etnografi Pesisir Lampung',
    kategori: 'Masyarakat & Adat',
    tanggal: '2026-02-10',
    status: 'Disetujui',
    ringkasan: 'Kajian budaya mengenai tradisi Nyeser, yakni teknik penangkapan impun (anak ikan) secara komunal menggunakan jaring tangguk tradisional di Muara Sungai Pesisir Barat.',
    konten: `### Pendahuluan
Tradisi **Nyeser** merupakan salah satu kearifan lokal masyarakat adat Saibatin Pesisir Barat Lampung yang dilestarikan secara turun-temurun. Ritual ini dilakukan saat musim kemunculan jutaan anak ikan (impun) di sepanjang pantai dan muara sungai.

### Nilai Gotong Royong
Dalam tradisi ini, warga dari berbagai usia berkumpul di muara sungai membawa tangguk bambu (*seser*). Ikan hasil tangkapan dibagikan secara adil kepada seluruh warga desa tanpa memandang status sosial.

### Kesimpulan
Nyeser tidak hanya sekadar mata pencaharian, tetapi merupakan instrumen penguat tali silaturahmi antarwarga suku Lampung Saibatin.`,
    filePdf: '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf',
    namaPdf: 'Jurnal_Nyeser_Pesisir_Barat.pdf',
    ukuranPdf: '2.4 MB',
    referensi: 'Dinas Kebudayaan Pesisir Barat (2023), Laporan Etnografi Bahari Lampung.'
  },
  {
    id: 'contrib-2',
    judul: 'Dokumentasi Ragam Motif Kain Tapis Saibatin Pesisir',
    penulis: 'Hj. Rosdiana, M.Sn.',
    institusi: 'Sanggar Seni Tapis Sang Bumi',
    kategori: 'Seni & Tradisi',
    tanggal: '2026-02-14',
    status: 'Disetujui',
    ringkasan: 'Inventarisasi motif geometris dan flora sulam benang emas pada Kain Tapis khas masyarakat adat Saibatin Krui.',
    konten: `### Ragam Motif Tapis Saibatin
Kain Tapis Saibatin terkenal dengan penggunaan ragam motif bergaris tegas, ragam hias *Pucuk Rebung*, dan hiasan *Bintang Belah*. Berbeda dengan Tapis Pepadun yang kaya figur manusia atau perahu, Tapis Saibatin lebih didominasi elemen flora dan simbol keagungan alam samudra.

### Teknik Penyulaman
Setiap helai Tapis disulam menggunakan benang emas murni (*benang sulam emas*) di atas kain tenun katun berpewarna alami dari akar kayu mengkudu.`,
    filePdf: '/pdf/Seni_Musik_dan_Tari_Lampung.pdf',
    namaPdf: 'Ragam_Motif_Tapis_Saibatin.pdf',
    ukuranPdf: '3.1 MB',
    referensi: 'Rosdiana (2024), Estetika Sulam Benang Emas Lampung.'
  }
];

export const useContributor = () => {
  const getInitialContributions = () => {
    try {
      const stored = localStorage.getItem('contributor_articles');
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Failed to parse contributor articles:', e);
    }
    return INITIAL_CONTRIBUTIONS;
  };

  const [articles, setArticles] = useState(getInitialContributions);

  useEffect(() => {
    const handleStorageChange = () => {
      setArticles(getInitialContributions());
    };

    window.addEventListener('contributor_articles_changed', handleStorageChange);
    return () => window.removeEventListener('contributor_articles_changed', handleStorageChange);
  }, []);

  const saveArticles = (newList) => {
    try {
      localStorage.setItem('contributor_articles', JSON.stringify(newList));
    } catch (e) {
      console.warn('localStorage quota hit for contributor articles:', e);
    }
    setArticles(newList);
    window.dispatchEvent(new Event('contributor_articles_changed'));
  };

  const submitContribution = async (newArticle, pdfFileObject = null) => {
    const articleId = `contrib-${Date.now()}`;
    let pdfPath = newArticle.filePdf || '';

    // If PDF file is attached, save to IndexedDB
    if (pdfFileObject) {
      await savePdfFileToDB(articleId, pdfFileObject);
      pdfPath = `indexeddb://${articleId}`;
    }

    const createdEntry = {
      ...newArticle,
      id: articleId,
      tanggal: new Date().toISOString().split('T')[0],
      status: 'Disetujui', // Auto-approved for community contribution demo
      filePdf: pdfPath
    };

    const updatedList = [createdEntry, ...articles];
    saveArticles(updatedList);
    return createdEntry;
  };

  const updateContribution = async (id, updatedFields, pdfFileObject = null) => {
    let pdfPath = updatedFields.filePdf;

    if (pdfFileObject) {
      await savePdfFileToDB(id, pdfFileObject);
      pdfPath = `indexeddb://${id}`;
    }

    const updatedList = articles.map(a => {
      if (a.id === id) {
        return {
          ...a,
          ...updatedFields,
          filePdf: pdfPath !== undefined ? pdfPath : a.filePdf
        };
      }
      return a;
    });

    saveArticles(updatedList);
  };

  const deleteContribution = (id) => {
    const updatedList = articles.filter(a => a.id !== id);
    saveArticles(updatedList);
  };

  const updateContributionStatus = (id, newStatus) => {
    const updatedList = articles.map(a => a.id === id ? { ...a, status: newStatus } : a);
    saveArticles(updatedList);
  };

  return {
    articles,
    submitContribution,
    updateContribution,
    deleteContribution,
    updateContributionStatus
  };
};

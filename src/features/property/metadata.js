import plants2 from '@/assets/image/plants/plants_2.svg';
import plants3 from '@/assets/image/plants/plants_3.svg';
import plants4 from '@/assets/image/plants/plants_4.svg';
import plants5 from '@/assets/image/plants/plants_5.svg';
import plants6 from '@/assets/image/plants/plants_6.svg';
import bookIcon from '@/assets/buku.png';
import cloudImage from '@/assets/image/plants/cloud.svg';
import sunImage from '@/assets/image/plants/sun.svg';

// Book Covers
import laskar_pelangi from '@/assets/image/buku/laskar_pelangi.svg';
import bumi_manusia from '@/assets/image/buku/bumi_manusia.svg';
import filosofi_teras from '@/assets/image/buku/filosofi_teras.svg';
import laut_bercerita from '@/assets/image/buku/laut_bercerita.svg';
import atomic_habits from '@/assets/image/buku/atomic_habits.svg';

// Authors
import andreahirata from '@/assets/image/penulis/andreahirata.svg';
import pramoedya from '@/assets/image/penulis/pramoedya.svg';
import henrymanampiring from '@/assets/image/penulis/henrymanampiring.svg';
import leilachudori from '@/assets/image/penulis/leilachudori.svg';
import jamesclear from '@/assets/image/penulis/jamesclear.svg';

const properties = {
  navbar: {
   url: [
    '/ensiklopedia-lampung/pages/1',
    '/ensiklopedia-lampung/pages/1',
    '/ensiklopedia-lampung/pages/1',
    '/ensiklopedia-lampung/pages/1',
   ],
   name: [
    'Beranda',
    'Novel',
    'Filsafat',
    'Pengembangan Diri',
   ],
   icon: [],
   count: 4,
   content: '',
  },
  sidebar: {
   url: [
    '/ensiklopedia-lampung/pages/1',
    '/ensiklopedia-lampung/pages/1',
    '/ensiklopedia-lampung/pages/1',
    '/ensiklopedia-lampung/pages/1',
   ],
   name: [
    'Buku Disimpan',
    'Profil Pembaca',
    'Pengaturan',
    'Kirim Ulasan',
    'Tentang Pengembang',
   ],
   icon: [
    'bookmark',
    'person',
    'settings',
    'chatbubbles',
    'people',
    'whatsapp',
   ],
   count: 5,
   content: '',
  },
  pages: {
   pageDetail: {
    button: {
     first: ['book', 'person', 'settings'],
     second: ['book', 'person', 'settings'],
     third: ['book', 'person', 'settings'],
    },
    detail: {
     icons: ['book', 'pricetag', 'time', 'library'],
     title: ['kategori', 'jenis', 'tahun', 'penerbit'],
    },
    image: {
     plants5: {
      image: plants5,
      position: 'right',
       gap: ['-40', '50', '160', '250'],
       bottom: ['-110', '-105', '-112', '-106']
     },
     plants6: {
      image: plants6,
      position: 'left',
       gap: ['-10', '110', '215'],
       top: ['0', '0', '0']
     },
     maps: {
      image: bookIcon,
      position: 'left',
      height: '150',
      width: '150',
      gap: ['0']
     },
     dataDinosaurus: {
      penemu: {
       andreahirata: {
        image: andreahirata,
        position: 'left',
        height: '150',
        width: '150',
        gap: ['45']
       },
       pramoedya: {
        image: pramoedya,
        position: 'left',
        height: '150',
        width: '150',
        gap: ['45']
       },
       henrymanampiring: {
        image: henrymanampiring,
        position: 'left',
        height: '150',
        width: '150',
        gap: ['45']
       },
       leilachudori: {
        image: leilachudori,
        position: 'left',
        height: '150',
        width: '150',
        gap: ['45']
       },
       jamesclear: {
        image: jamesclear,
        position: 'left',
        height: '150',
        width: '150',
        gap: ['45']
       }
      },
      dino: {
       laskar_pelangi: {
        image: laskar_pelangi,
        position: 'left',
        height: '150',
        width: '150',
        gap: ['0']
       },
       bumi_manusia: {
        image: bumi_manusia,
        position: 'left',
        height: '150',
        width: '150',
        gap: ['0']
       },
       filosofi_teras: {
        image: filosofi_teras,
        position: 'left',
        height: '150',
        width: '150',
        gap: ['-15'],
       },
       laut_bercerita: {
        image: laut_bercerita,
        position: 'left',
        height: '150',
        width: '150',
        gap: ['0']
       },
       atomic_habits: {
        image: atomic_habits,
        position: 'left',
        height: '150',
        width: '150',
        gap: ['0']
       }
      }
     }
    },
   },
   pageList: {
    button: {
     first: ['book', 'person', 'settings'],
     second: ['book', 'person', 'settings'],
     third: ['book', 'person', 'settings'],
    },
    images: {
     plants2: {
      image: plants2,
      position: 'right',
      gap: ['-30', '70', '120', '180', '270'],
      top: ['40', '30', '30', '30', '30']
     },
     plants3: {
      image: plants3,
      position: 'left',
      gap: ['-10'],
      top: ['-23']
     },
     plants4: {
      image: plants4,
      position: 'left',
      gap: ['-40', '290'],
      top: ['-15', '100']
     },
     plants5: {
      image: plants5,
      position: 'right',
      gap: ['-40', '50', '160', '250'],
      top: ['230', '240', '220', '220']
     },
     plants6: {
      image: plants6,
      position: 'left',
      gap: ['-10', '110', '215'],
      top: ['10', '10', '10']
     },
    },
   },
   notFound: {
    images: {
     plants2: {
      image: plants2,
      position: 'right',
       gap: ['-30', '70', '120', '180', '270'],
       top: ['-8', '-9', '-8', '-10', '-10']
     },
     plants5: {
      image: plants5,
      position: 'left',
       gap: ['-40', '50', '160', '250'],
       bottom: ['-22', '-18', '-21', '-23']
     },
     plants6: {
      image: plants6,
      position: 'left',
       gap: ['-10', '110', '215'],
       top: ['10', '10', '10']
     },
     dinoSad: {
      image: bookIcon,
      position: 'left',
       gap: ['80'],
       bottom: ['-83']
     }
    },
   },
  },
  componentImage: {
   sun: {
    image: sunImage,
    position: 'right',
    gap: ['50'],
    top: ['20'],
    width: '30',
    height: '30'
   },
   cloud: {
    image: cloudImage,
    gap: ['-20', '120', '260',],
    top: ['5', '-15', '-10'],
    width: '50',
    height: '75'
   }
  },
  loading: {
   loading_dino: {
    image: bookIcon,
    position: 'left',
    width: '75',
    height: '75'
   }
  }
}

export default properties;
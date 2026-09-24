import React, { useState } from 'react';
import PdfCategoryWidget from '@/components/common/PdfCategoryWidget';
import tapisCategoryBg from '@/assets/image/tapis_category_bg.png';
import SigerIcon from '@/components/common/SigerIcon';
import { Baby, Heart, Feather, Scale } from 'lucide-react';

const SIKLUS_HIDUP_DATA = {
  kelahiran: [
    {
      id: 'lhr-1',
      ritual: 'Cakak Pepadun (Pengakuan Kelahiran Adat)',
      kategori: 'Adat Pepadun',
      deskripsi: 'Upacara pengakuan resmi kelahiran bayi dalam keluarga adat Pepadun. Keluarga mengundang penyimbang adat (kepala marga) dan sanak kerabat untuk menyaksikan selamatan kelahiran. Sang bayi dimandikan dengan air kembang tujuh rupa lalu didoakan menggunakan bahasa Lampung kuno.',
      tahapan: ['Memandikan bayi dengan air kembang (nganik bayi)', 'Pembacaan doa keselamatan oleh kepala adat', 'Pemberian nama adat (juluk) pertama oleh penyimbang', 'Kenduri selamat dengan hidangan lemang & sekubal'],
      simbol: 'Bayi dipakaikan kain Tapis muda sebagai tanda kebangsawanan keturunan',
      sumber: 'Hadikusuma, H. (1989). Masyarakat dan Adat Budaya Lampung. Mandar Maju.'
    },
    {
      id: 'lhr-2',
      ritual: 'Nganik / Ngehalom (Selamatan 40 Hari)',
      kategori: 'Adat Saibatin',
      deskripsi: 'Selamatan yang digelar pada hari ketujuh dan keempat puluh kelahiran bayi. Pada hari ke-40, ibu dan bayi dinyatakan suci kembali oleh tetua adat. Diadakan kenduri bersama dan pembacaan syair-syair adat (pepacor) oleh penyimbang saibatin.',
      tahapan: ['Mandi kembang bayi pada hari ke-7', 'Pemberian ASI pertama dengan doa (ngehalom)', 'Kenduri hari ke-40 dengan lauk paukang (ikan & sayur khas)', 'Pemakaian gelang emas sebagai jimat pertama'],
      simbol: 'Kelapa kuning dihias janur sebagai simbol keselamatan dan kemurnian',
      sumber: 'Prasetyo, E. (2015). Tradisi Kelahiran Suku Lampung. Lembaga Adat Provinsi Lampung.'
    },
    {
      id: 'lhr-3',
      ritual: 'Pemberian Juluk (Nama Adat Pertama)',
      kategori: 'Kedua Dialek / Universal',
      deskripsi: 'Setiap anak Lampung diberi dua nama: nama Islam/biasa dan nama adat (juluk). Juluk diberikan oleh penyimbang atau tetua keluarga dalam sebuah majelis adat kecil. Juluk mencerminkan harapan leluhur dan kedudukan sosial keluarga dalam hirarki adat.',
      tahapan: ['Musyawarah penyimbang memilih nama adat', 'Pembacaan silsilah keluarga (seteran)', 'Pengumuman juluk di hadapan majelis adat', 'Pemberian pakaian adat simbolis kepada bayi'],
      simbol: 'Nama adat yang dipilih mencerminkan sifat mulia: Wiyar (Bijaksana), Buyung (Harapan), Pandan (Teguh)',
      sumber: 'Majelis Penyimbang Adat Lampung (MPAL). (2020). Panduan Adat Kelahiran & Pemberian Nama.'
    }
  ],
  perkawinan: [
    {
      id: 'pkw-1',
      ritual: 'Begawi Cakak Pepadun (Pesta Adat Perkawinan Pepadun)',
      kategori: 'Adat Pepadun',
      deskripsi: 'Upacara pernikahan terbesar dan paling prestisius dalam adat Lampung Pepadun. Berlangsung selama 5–7 hari berturut-turut, melibatkan ratusan hingga ribuan tamu undangan dari keseluruhan Marga/Suku. Prosesi puncaknya adalah pengantin naik Kursi Pepadun (singgasana adat) sebagai simbol penerimaan dalam keluarga besar adat.',
      tahapan: [
        'Segreh / Cakak Tanggoh (Lamaran Resmi)',
        'Ngantak Bulak Pisang (Iring-iringan Hantaran Adat)',
        'Nyambai (Tari Penyambutan Pengantin Pria)',
        'Cangget (Tarian Muda-Mudi dalam Pesta)',
        'Pengantin Naik Kursi Pepadun (Puncak Upacara)',
        'Pemberian Adok (Gelar Adat Baru) kepada Pengantin'
      ],
      simbol: 'Kursi Pepadun terbuat dari kayu tembesu berhias ukiran motif pucuk rebung & siger',
      sumber: 'Fachruddin, M. (2012). Upacara Adat Perkawinan Lampung Pepadun. Universitas Lampung Press.'
    },
    {
      id: 'pkw-2',
      ritual: 'Helau Sai / Bumbung (Pernikahan Adat Saibatin)',
      kategori: 'Adat Saibatin',
      deskripsi: 'Pernikahan adat pesisir Saibatin yang berlangsung lebih intim dan sarat nuansa Islam. Pengantin perempuan dirias dengan Siger Pesisir bermahkota tujuh lekuk dan memakai pakaian tapis penuh. Dikenal dengan prosesi "helau" (indah) yang dilangsungkan dalam rumah adat panggung tinggi.',
      tahapan: [
        'Meminang (Mutokh / Meminang Resmi)',
        'Tari Melinting sebagai penyambutan tamu agung',
        'Prosesi Akad Nikah dihadiri penyimbang & kepala adat',
        'Siraman Pengantin (Ngeramaken Pengantin)',
        'Tepung Tawar & Makan Bersama (Nyeruit Besar)',
        'Helau Sai: Pengantin Diarak Keliling Kampung'
      ],
      simbol: 'Siger Pesisir emas bermahkota tujuh lekuk melambangkan keanggunan & kesucian pengantin',
      sumber: 'Hadikusuma, H. (1989). Masyarakat dan Adat Budaya Lampung. Mandar Maju.'
    },
    {
      id: 'pkw-3',
      ritual: 'Semanda (Perkawinan Jujur & Semanda)',
      kategori: 'Sistem Perkawinan Lampung',
      deskripsi: 'Adat Lampung mengenal dua sistem perkawinan: Perkawinan Jujur (pengantin wanita masuk keluarga pria dengan pembayaran jujur/bride price) dan Perkawinan Semanda (pengantin pria masuk keluarga wanita, berlaku jika keluarga wanita tidak memiliki ahli waris laki-laki). Semanda merupakan keistimewaan hukum adat Lampung yang melindungi hak waris perempuan.',
      tahapan: [
        'Musyawarah adat dua keluarga besar',
        'Penetapan sistem: Jujur atau Semanda',
        'Pembayaran "Jujur" (uang adat) jika sistem Jujur',
        'Penandatanganan perjanjian adat di hadapan penyimbang',
        'Upacara serah terima pengantin antar keluarga'
      ],
      simbol: 'Kain Tapis Balak menjadi harta kawin wajib sebagai simbol harkat & martabat keluarga',
      sumber: 'Hadikusuma, H. (1979). Hukum Perkawinan Adat. Alumni Bandung.'
    },
    {
      id: 'pkw-4',
      ritual: 'Ngantak Balak (Hantaran / Seserahan Adat)',
      kategori: 'Prosesi Perkawinan Universal',
      deskripsi: 'Prosesi iring-iringan hantaran seserahan pengantin pria kepada keluarga pengantin wanita. Hantaran dibawa oleh rombongan gadis-gadis muda (muli mekhanai) dengan pakaian adat lengkap. Isi hantaran mencakup kain Tapis, perhiasan emas, sirih pinang adat, dan kebutuhan sandang pangan.',
      tahapan: [
        'Rombongan pengantin pria berangkat dari rumah (nyerah)',
        'Penerimaan rombongan di rumah pengantin wanita',
        'Pembacaan isi hantaran secara resmi oleh juru bicara adat',
        'Penyerahan kain Tapis & perhiasan kepada keluarga wanita',
        'Kenduri bersama sebagai tanda penerimaan'
      ],
      simbol: 'Sirih pinang adat (sekapur sirih) menjadi pembuka komunikasi & tanda niat baik',
      sumber: 'Badan Pengembangan Kebudayaan Lampung. (2018). Ensiklopedia Adat Lampung.'
    }
  ],
  kematian: [
    {
      id: 'kmt-1',
      ritual: 'Ngaben / Tahlil & Selamatan Kematian',
      kategori: 'Adat Islam-Lampung',
      deskripsi: 'Upacara kematian masyarakat Lampung berpadu antara ajaran Islam dan adat setempat. Segera setelah wafat, keluarga mengurus jenazah sesuai syariat Islam, namun prosesi selamatan adat berjalan paralel: tahlil malam pertama hingga malam ke-7, selamatan hari ke-40 (empatpuluhan), ke-100 (nyeratus), dan ke-1000 (nyeribu).',
      tahapan: [
        'Nyambut Jenazah (penyambutan & pemakaman segera)',
        'Tahlil & Doa malam 1-7 (Nujuh Hari)',
        'Selamatan Empatpuluhan (hari ke-40)',
        'Nyeratus (selamatan hari ke-100)',
        'Nyeribu (selamatan hari ke-1000)',
        'Ziarah makam pada Hari Raya Idul Fitri'
      ],
      simbol: 'Kain putih penutup jenazah dan beras kuning ditabur di makam sebagai penghormatan terakhir',
      sumber: 'Lembaga Adat Provinsi Lampung. (2019). Panduan Adat Kematian Ulun Lampung.'
    },
    {
      id: 'kmt-2',
      ritual: 'Sedekah Kubur & Ziarah Makam Leluhur',
      kategori: 'Tradisi Penghormatan Leluhur',
      deskripsi: 'Sedekah Kubur merupakan tradisi kunjungan kolektif ke makam leluhur yang dilakukan seluruh keluarga besar, biasanya menjelang Ramadhan atau setelah Hari Raya. Keluarga membersihkan makam, membaca doa bersama, dan menyiramkan air bunga. Di pekon-pekon Lampung Pepadun, pemakaman leluhur (pesirah) dijaga sebagai cagar budaya keluarga.',
      tahapan: [
        'Nyekar (ziarah membawa bunga ke makam)',
        'Pembersihan dan perawatan makam leluhur',
        'Pembacaan Yasin & Tahlil bersama keluarga',
        'Siram air bunga tujuh rupa di atas makam',
        'Kenduri kecil bersama di sekitar makam'
      ],
      simbol: 'Bunga mawar, kenanga, dan melati sebagai simbol doa dan penghormatan untuk arwah leluhur',
      sumber: 'Badan Pengembangan Kebudayaan Lampung. (2018). Ensiklopedia Adat Lampung.'
    },
    {
      id: 'kmt-3',
      ritual: 'Pembagian Warisan Adat (Bagi Waris)',
      kategori: 'Hukum Adat Waris Lampung',
      deskripsi: 'Setelah kematian kepala keluarga, pembagian warisan dilakukan melalui musyawarah adat (musyawarah marga) yang dipimpin oleh penyimbang. Hukum adat Lampung mengenal sistem Mayorat Laki-laki: anak tertua laki-laki mendapat bagian terbesar sebagai pewaris tahta adat, sementara anak perempuan mendapat warisan berupa perhiasan dan Tapis. Sistem Semanda berlaku jika tidak ada ahli waris laki-laki.',
      tahapan: [
        'Musyawarah keluarga besar dipimpin penyimbang adat',
        'Inventarisasi harta peninggalan (tanah, emas, Tapis)',
        'Penetapan ahli waris utama (anak tertua laki-laki)',
        'Pembagian warisan disaksikan seluruh kerabat',
        'Pembuatan surat adat (surat keterangan waris marga)'
      ],
      simbol: 'Kain Tapis Tuho (Tapis Tua) warisan turun-temurun tidak boleh dijual, hanya diwariskan',
      sumber: 'Hadikusuma, H. (1979). Hukum Waris Adat. Alumni Bandung.'
    }
  ]
};

const TAB_CONFIG = [
  { id: 'kelahiran', label: 'Adat Kelahiran', icon: <Baby size={14} />, color: '#0369a1', bg: '#eff6ff', count: SIKLUS_HIDUP_DATA.kelahiran.length },
  { id: 'perkawinan', label: 'Adat Perkawinan', icon: <Heart size={14} />, color: '#be185d', bg: '#fdf2f8', count: SIKLUS_HIDUP_DATA.perkawinan.length },
  { id: 'kematian', label: 'Adat Kematian & Waris', icon: <Feather size={14} />, color: '#374151', bg: '#f9fafb', count: SIKLUS_HIDUP_DATA.kematian.length }
];

const KelahiranPerkawinanKematianView = () => {
  const [activeTab, setActiveTab] = useState('kelahiran');
  const [expandedId, setExpandedId] = useState(null);

  const currentData = SIKLUS_HIDUP_DATA[activeTab];
  const activeConfig = TAB_CONFIG.find(t => t.id === activeTab);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%' }}>
      {/* Header Banner */}
      <div style={{
        backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.90) 0%, rgba(180, 83, 9, 0.88) 100%), url(${tapisCategoryBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderRadius: '16px',
        padding: '28px 32px',
        border: '1.5px solid #fde68a',
        boxShadow: '0 8px 24px rgba(15, 23, 42, 0.14)',
        color: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: '800', color: '#fef08a', textTransform: 'uppercase', letterSpacing: '1px', backgroundColor: 'rgba(255,255,255,0.15)', padding: '4px 12px', borderRadius: '4px', border: '1px solid rgba(254,240,138,0.4)', backdropFilter: 'blur(4px)' }}>
            Ensiklopedia Adat & Siklus Hidup
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            border: '1px solid rgba(254, 240, 138, 0.5)',
            borderRadius: '8px',
            padding: '6px 10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backdropFilter: 'blur(4px)'
          }}>
            <SigerIcon width={32} height={20} color="#fef08a" />
          </div>
          <h2 style={{ fontSize: '24px', fontWeight: '900', color: '#ffffff', margin: 0, fontFamily: "'Playfair Display', Georgia, serif", textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
            Adat Kelahiran, Perkawinan & Kematian Ulun Lampung
          </h2>
        </div>

        <div style={{
          width: '100%',
          height: '2px',
          background: 'linear-gradient(90deg, rgba(254, 240, 138, 0.8) 0%, rgba(217, 119, 6, 0.6) 50%, rgba(254, 240, 138, 0.1) 100%)',
          borderRadius: '2px',
          margin: '2px 0 6px 0'
        }} />

        <p style={{ fontSize: '13.5px', color: '#f1f5f9', margin: 0, lineHeight: 1.6, maxWidth: '900px', textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}>
          Dokumentasi lengkap siklus kehidupan masyarakat adat Lampung berdasarkan rujukan Lembaga Adat Provinsi Lampung (LAPL), Majelis Penyimbang Adat Lampung (MPAL), dan karya akademis Prof. Hilman Hadikusuma. Mencakup adat Pepadun (Abung, Tulangbawang) & Saibatin (Pesisir, Krui, Belalau).
        </p>
      </div>

      {/* Pilar Siklus Hidup Info Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' }}>
        {[
          { icon: <Baby size={24} style={{ color: '#0369a1' }} />, judul: 'Adat Kelahiran', sub: 'Nganik, Juluk & Selamatan 40 Hari', color: '#0369a1' },
          { icon: <Heart size={24} style={{ color: '#be185d' }} />, judul: 'Adat Perkawinan', sub: 'Begawi, Semanda & Ngantak Balak', color: '#be185d' },
          { icon: <Feather size={24} style={{ color: '#374151' }} />, judul: 'Adat Kematian', sub: 'Tahlil, Nyeratus & Sedekah Kubur', color: '#374151' },
          { icon: <Scale size={24} style={{ color: '#b45309' }} />, judul: 'Hukum Waris Adat', sub: 'Mayorat Laki-laki & Sistem Semanda', color: '#b45309' }
        ].map((item, idx) => (
          <div key={idx} style={{
            backgroundColor: '#ffffff',
            borderRadius: '14px',
            padding: '18px',
            border: '1px solid #e2e8f0',
            boxShadow: '0 4px 12px rgba(0,0,0,0.02)',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px'
          }}>
            <div style={{ marginBottom: '4px' }}>{item.icon}</div>
            <div style={{ fontSize: '14px', fontWeight: '800', color: item.color }}>{item.judul}</div>
            <div style={{ fontSize: '11.5px', color: '#64748b', lineHeight: 1.4 }}>{item.sub}</div>
          </div>
        ))}
      </div>

      {/* Tab Navigation */}
      <div style={{ display: 'flex', gap: '8px', borderBottom: '2px solid #e2e8f0', paddingBottom: '10px', overflowX: 'auto' }}>
        {TAB_CONFIG.map(tab => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setExpandedId(null); }}
              style={{
                padding: '10px 18px',
                borderRadius: '10px',
                fontSize: '13px',
                fontWeight: '800',
                cursor: 'pointer',
                border: 'none',
                backgroundColor: isActive ? tab.color : '#f1f5f9',
                color: isActive ? '#ffffff' : '#475569',
                transition: 'all 0.2s ease',
                boxShadow: isActive ? `0 4px 12px rgba(0,0,0,0.2)` : 'none',
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              {tab.icon} {tab.label} ({tab.count})
            </button>
          );
        })}
      </div>

      {/* Content Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {currentData.map(item => {
          const isExpanded = expandedId === item.id;
          return (
            <div
              key={item.id}
              style={{
                backgroundColor: '#ffffff',
                border: isExpanded ? `2px solid ${activeConfig.color}` : '1px solid #e2e8f0',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: isExpanded ? `0 8px 24px rgba(0,0,0,0.08)` : '0 2px 8px rgba(0,0,0,0.02)',
                transition: 'all 0.2s ease'
              }}
            >
              {/* Card Header */}
              <div
                onClick={() => setExpandedId(isExpanded ? null : item.id)}
                style={{
                  padding: '20px',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '12px',
                  backgroundColor: isExpanded ? activeConfig.bg : '#ffffff'
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
                    <span style={{
                      fontSize: '10px', fontWeight: '800', textTransform: 'uppercase',
                      color: activeConfig.color, backgroundColor: activeConfig.bg,
                      padding: '2px 8px', borderRadius: '4px', border: `1px solid ${activeConfig.color}33`
                    }}>
                      {item.kategori}
                    </span>
                  </div>
                  <h3 style={{ fontSize: '17px', fontWeight: '800', color: '#0f172a', margin: 0, fontFamily: 'Georgia, serif' }}>
                    {item.ritual}
                  </h3>
                  {!isExpanded && (
                    <p style={{ fontSize: '12.5px', color: '#64748b', margin: '6px 0 0 0', lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {item.deskripsi}
                    </p>
                  )}
                </div>
                <div style={{
                  minWidth: '28px', height: '28px', borderRadius: '50%',
                  backgroundColor: activeConfig.color, color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '14px', fontWeight: '700', transition: 'transform 0.2s ease',
                  transform: isExpanded ? 'rotate(45deg)' : 'none'
                }}>
                  +
                </div>
              </div>

              {/* Expanded Content */}
              {isExpanded && (
                <div style={{ padding: '0 20px 22px 20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <p style={{ fontSize: '13.5px', color: '#334155', lineHeight: 1.7, margin: 0 }}>
                    {item.deskripsi}
                  </p>

                  {/* Tahapan Prosesi */}
                  <div style={{ backgroundColor: '#f8fafc', borderRadius: '12px', padding: '16px', border: '1px solid #e2e8f0' }}>
                    <div style={{ fontSize: '11px', fontWeight: '800', color: '#0f172a', textTransform: 'uppercase', marginBottom: '10px', letterSpacing: '0.8px' }}>
                      📋 TAHAPAN PROSESI ADAT
                    </div>
                    <ol style={{ margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      {item.tahapan.map((t, i) => (
                        <li key={i} style={{ fontSize: '12.5px', color: '#334155', lineHeight: 1.5 }}>{t}</li>
                      ))}
                    </ol>
                  </div>

                  {/* Simbol & Makna */}
                  <div style={{ backgroundColor: activeConfig.bg, borderRadius: '10px', padding: '14px', border: `1px solid ${activeConfig.color}33`, borderLeft: `4px solid ${activeConfig.color}` }}>
                    <div style={{ fontSize: '11px', fontWeight: '800', color: activeConfig.color, textTransform: 'uppercase', marginBottom: '4px' }}>
                      🔮 SIMBOL & MAKNA BUDAYA
                    </div>
                    <p style={{ fontSize: '13px', color: '#334155', margin: 0, lineHeight: 1.5 }}>{item.simbol}</p>
                  </div>

                  {/* Sumber */}
                  <div style={{ fontSize: '11.5px', color: '#64748b', fontStyle: 'italic', borderTop: '1px solid #f1f5f9', paddingTop: '8px' }}>
                    📖 <strong>Referensi:</strong> {item.sumber}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* PDF Reference Widget */}
      <PdfCategoryWidget categoryName="Adat & Tradisi" title="📚 Buku Referensi Adat Kelahiran, Perkawinan & Kematian Lampung PDF" />
    </div>
  );
};

export default KelahiranPerkawinanKematianView;

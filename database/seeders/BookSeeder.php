<?php

namespace Database\Seeders;

use App\Models\Book;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class BookSeeder extends Seeder
{
    /**
     * Run database seeders with authentic Lampung Books dataset
     */
    public function run(): void
    {
        $books = [
            [
                'nama' => 'Radin Intan II: Pahlawan Nasional dari Lampung',
                'slug' => 'radin-intan-ii-pahlawan-nasional-dari-lampung',
                'periode' => 'Sejarah & Perjuangan',
                'penemu' => 'Drs. Muhammad Iskandar & Tim Sejarah Lampung',
                'lokasi_fosil' => 'Dinas Perpustakaan & Kearsipan Provinsi Lampung',
                'hidup' => '2018',
                'panjang' => '248 Halaman',
                'tinggi' => 'Bahasa Indonesia & Aksara Lampung',
                'berat' => 'ISBN 978-602-5123-01-4',
                'fosil_ditemukan_di' => 'Kalianda, Lampung Selatan',
                'deskripsi' => 'Buku sejarah komprehensif yang mengulas riwayat perjuangan Radin Intan II dalam memimpin rakyat Lampung melawan kedaulatan penjajahan Belanda di tanah Sang Bumi Ruwa Jurai.',
                'ciri_khusus' => [
                    'Memuat peta taktik perang Radin Intan II di Benteng Ketimbang dan Benteng Cukuh Senjulang.',
                    'Dilengkapi naskah kuno arsip kolonial Belanda versi terjemahan bahasa Indonesia.',
                    'Menjelaskan silsilah keturunan kerakyatan dan tata pemerintahan Radin Intan I & II.'
                ],
                'article' => '<h1>Radin Intan II: Pahlawan Nasional dari Lampung</h1><h2>Pendahuluan</h2><p><b>Radin Intan II</b> (1834–1856) adalah Pahlawan Nasional asal Lampung yang memimpin perlawanan rakyat terhadap imperium Belanda di daerah Lampung Selatan. Buku biografi sejarah ini menguraikan kepemimpinan beliau sejak usia muda hingga gugur sebagai syahid dalam mempertahankan kedaulatan tanah air.</p><h2>Perjuangan Benteng Ketimbang & Taktik Perang</h2><p>Di bawah komando Radin Intan II, rakyat Lampung mendirikan benteng-benteng pertahanan tangguh seperti Benteng Ketimbang dan Benteng Cukuh Senjulang. Taktik perang gerilya di hutan Rajabasa terbukti melumpuhkan pasukan ekspedisi militer Belanda.</p><h2>Nilai Historis & Warisan Jiwa Patriot</h2><p>Buku ini tidak hanya menyajikan kronologi pertempuran, namun juga merefleksikan etos keberanian <i>Piil Pesenggiri</i> yang membakar semangat rakyat Lampung untuk menolak segala bentuk ketidakadilan dan penjajahan.</p>'
            ],
            [
                'nama' => 'Aksara & Bahasa Lampung: Panduan KaGaNga',
                'slug' => 'aksara-bahasa-lampung-panduan-kaganga',
                'periode' => 'Bahasa & Sastra Daerah',
                'penemu' => 'Prof. Dr. H. Hadara Nawawi, M.Si.',
                'lokasi_fosil' => 'Penerbit Universitas Lampung (Unila Press)',
                'hidup' => '2020',
                'panjang' => '312 Halaman',
                'tinggi' => 'Bahasa Lampung & Indonesia',
                'berat' => 'ISBN 978-602-5881-22-9',
                'fosil_ditemukan_di' => 'Bandar Lampung, Lampung',
                'deskripsi' => 'Buku panduan akademis mengenai tata bahasa, sistem fonologi, serta tata cara penulisan Surat Lampung (Aksara KaGaNga) beserta anak surat dan sastra lisan kelintang.',
                'ciri_khusus' => [
                    'Panduan menulis 20 Induk Aksara KaGaNga dan 12 Anak Surat secara sistematis.',
                    'Kamus mini istilah bahasa Lampung dialek A (Api) dan dialek O (Nyow).',
                    'Latihan praktis membaca dan menerjemahkan naskah kuno Barkas Kulit Kayu.'
                ],
                'article' => '<h1>Aksara & Bahasa Lampung: Panduan KaGaNga</h1><h2>Pendahuluan</h2><p>Aksara Lampung atau <b>Surat Lampung</b> merupakan salah satu aksara tradisional milik suku Lampung yang berkerabat dekat dengan aksara Pallawa dan Rejang. Buku ini disusun sebagai panduan komprehensif bagi pembelajar untuk menguasai pembacaan dan penulisan aksara KaGaNga.</p><h2>Struktur Aksara & Anak Surat</h2><p>Buku ini memuat 20 Kelabai Surat (Induk Aksara) yang diawali dengan huruf <i>Ka, Ga, Nga, Pa, Ba, Ma...</i> serta 12 Benai Surat (Anak Surat) seperti <i>bichai, tekelubang, keliah, dan rezengh</i> untuk pengubah bunyi vokal dan konsonan mati.</p><h2>Revitalisasi Bahasa & Sastra Lisan</h2><p>Selain aspek tata bahasa formal, buku ini menghadirkan dokumentasi sastra lisan seperti <i>Pepadun, Pisaan, dan Bandung</i> yang kaya akan bait pantun nasihat hidup.</p>'
            ],
            [
                'nama' => 'Cerita Rakyat & Legenda Tanah Lampung',
                'slug' => 'cerita-rakyat-legenda-tanah-lampung',
                'periode' => 'Folklor & Tradisi Lisan',
                'penemu' => 'Siti Rahmah, S.Pd. & Budayawan Lampung',
                'lokasi_fosil' => 'Dinas Pariwisata & Kebudayaan Lampung',
                'hidup' => '2019',
                'panjang' => '186 Halaman',
                'tinggi' => 'Bahasa Indonesia',
                'berat' => 'ISBN 978-602-4450-88-7',
                'fosil_ditemukan_di' => 'Menggala, Tulang Bawang',
                'deskripsi' => 'Kumpulan antologi folklor paling populer di tanah Lampung seperti Asal Usul Gunung Krakatau, Kisah Si Pahit Lidah & Mata Empat, serta Legenda Buaya Putih Sungai Tulang Bawang.',
                'ciri_khusus' => [
                    'Dilengkapi ilustrasi visual menarik adegan ikonik legenda rakyat Lampung.',
                    'Kisah pertarungan kesaktian Si Pahit Lidah dan Mata Empat di Danau Ranau.',
                    'Setiap cerita dilengkapi pesan moral kearifan lokal Piil Pesenggiri.'
                ],
                'article' => '<h1>Cerita Rakyat & Legenda Tanah Lampung</h1><h2>Pendahuluan</h2><p>Tanah Lampung kaya akan warisan tradisi lisan yang diwariskan secara turun-temurun dari generasi ke generasi. Buku ini menghimpun 12 cerita rakyat paling bersejarah dan populer yang berlatar di pesisir hingga pegunungan Lampung.</p><h2>Kisah Utama & Tokoh Ikonik</h2><p>Salah satu legenda paling mahsyur adalah kisah <b>Si Pahit Lidah (Serunting Sakti)</b> dengan kesaktian lidahnya yang mampu mengubah apapun menjadi batu, serta persaingannya dengan pemuda bijak <b>Mata Empat</b>.</p><h2>Pesan Moral & Budaya</h2><p>Melalui narasi dongeng yang menarik, buku ini mengajarkan nilai-nilai kejujuran, kerendahan hati, kerja keras, dan kepedulian terhadap kelestarian alam lingkungan sekitar.</p>'
            ],
            [
                'nama' => 'Adat & Kebudayaan Lampung: Saibatin dan Pepadun',
                'slug' => 'adat-kebudayaan-lampung-saibatin-dan-pepadun',
                'periode' => 'Antropologi & Adat Istiadat',
                'penemu' => 'H. Anshori Djausal, M.T.',
                'lokasi_fosil' => 'Lembaga Adat Lampung Press',
                'hidup' => '2021',
                'panjang' => '405 Halaman',
                'tinggi' => 'Bahasa Indonesia',
                'berat' => 'ISBN 978-623-7112-09-5',
                'fosil_ditemukan_di' => 'Lampung Barat & Lampung Timur',
                'deskripsi' => 'Kajian mendalam etnografi antropologis tentang dua pilar adat masyarakat Lampung: Kerajaan Saibatin (Pesisir) dan Kebudayaan Pepadun (Pedalaman), mencakup upacara Begawi dan mahkota Siger.',
                'ciri_khusus' => [
                    'Studi komparatif komprehensif antara sistem adat Saibatin dan Pepadun.',
                    'Dokumentasi foto filosofi mahkota Siger lekuk sembilan dan lekuk tujuh serta ragam motif Kain Tapis.',
                    'Penjelasan tata cara upacara pemberian gelar adat (Adok / Gelar Begawi).'
                ],
                'article' => '<h1>Adat & Kebudayaan Lampung: Saibatin dan Pepadun</h1><h2>Pendahuluan</h2><p>Masyarakat adat Lampung terbagi dalam dua pilar utama yaitu <b>Masyarakat Adat Saibatin</b> yang mendiami wilayah pesisir dan <b>Masyarakat Adat Pepadun</b> yang berada di wilayah pedalaman. Buku ini membedah kekayaan adat istiadat Sang Bumi Ruwa Jurai secara filosofis dan struktural.</p><h2>Filosofi Piil Pesenggiri & Mahkota Siger</h2><p>Dalam falsafah hidup Lampung, dikenal <i>Piil Pesenggiri</i> yang mencakup <i>Nemui Nyimah</i> (ramah dan terbuka), <i>Nengah Nyappur</i> (suka bergaul), dan <i>Sakai Sambayan</i> (gotong royong). Buku ini juga mengulas simbolisme mahkota kebanggaan wanita Lampung: <b>Siger</b>.</p><h2>Upacara Begawi & Kain Tapis</h2><p>Dijelaskan secara rinci tahapan upacara adat tertinggi <i>Begawi Cakak Pepadun</i> serta keindahan seni tenun emas <b>Kain Tapis Lampung</b> yang bernilai seni tinggi.</p>'
            ],
            [
                'nama' => 'Krakatau: Geologi & Dampak Erupsi di Pesisir Lampung',
                'slug' => 'krakatau-geologi-dampak-erupsi-di-pesisir-lampung',
                'periode' => 'Sains & Geografi',
                'penemu' => 'Dr. Eng. Rahmat Hidayat & Geolog Unila',
                'lokasi_fosil' => 'Lampung Scientific Publishing',
                'hidup' => '2022',
                'panjang' => '275 Halaman',
                'tinggi' => 'Bahasa Indonesia & Inggris',
                'berat' => 'ISBN 978-623-9005-44-1',
                'fosil_ditemukan_di' => 'Selat Sunda, Rajabasa, Lampung Selatan',
                'deskripsi' => 'Buku ilmiah akademis yang mengkaji erupsi dahsyat Gunung Krakatau tahun 1883, proses geologis pembentukan Anak Krakatau, serta dampaknya terhadap geomorfologi pesisir Lampung.',
                'ciri_khusus' => [
                    'Tabel kronologis letusan Krakatau 1883 beserta data catatan sejarah navigasi internasional.',
                    'Peta kontur perubahan geografis kepulauan Selat Sunda dan Teluk Lampung.',
                    'Analisis pemodelan mitigasi bencana tsunami dan sistem peringatan dini pesisir.'
                ],
                'article' => '<h1>Krakatau: Geologi & Dampak Erupsi di Pesisir Lampung</h1><h2>Pendahuluan</h2><p>Erupsi Gunung Krakatau pada 27 Agustus 1883 merupakan salah satu peristiwa vulkanik terbesar dalam sejarah peradaban modern. Buku ini menyajikan analisis geologis komprehensif mengenai dampak erupsi tersebut terhadap pesisir Lampung.</p><h2>Geomorfologi & Pembentukan Anak Krakatau</h2><p>Buku ini menjelaskan bagaimana kaldera pasca-letusan 1883 melahirkan gunung api baru yaitu <b>Anak Krakatau</b> pada tahun 1927, serta dinamika pertumbuhan tingginya yang terus dipantau secara ilmiah.</p><h2>Mitigasi & Edukasi Bencana Pesisir</h2><p>Selain aspek geologi murni, penulis memberikan rekomendasi strategis mengenai tata ruang kawasan pesisir Selat Sunda dan pentingnya edukasi mitigasi tsunami berbasis kearifan lokal masyarakat pesisir Lampung.</p>'
            ]
        ];

        foreach ($books as $b) {
            Book::updateOrCreate(['slug' => $b['slug']], $b);
        }
    }
}

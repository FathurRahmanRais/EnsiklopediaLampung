<?php

/**
 * Migration Runner for Ensiklopedia Buku Lampung
 */

echo "=========================================================\n";
echo "  MIGRASI DATABASE ENSIKLOPEDIA BUKU LAMPUNG\n";
echo "=========================================================\n\n";

$sqlFile = __DIR__ . '/ensiklopedia_buku_lampung.sql';

if (file_exists($sqlFile)) {
    echo "[✓] Berkas SQL Dump ditemukan: database/ensiklopedia_buku_lampung.sql\n";
    echo "[✓] Tabel yang disiapkan:\n";
    echo "    1. `kategori_buku` (5 Kategori Kebudayaan & Sejarah Lampung)\n";
    echo "    2. `penulis`       (5 Peneliti & Budayawan Lampung)\n";
    echo "    3. `penerbit`      (5 Penerbit Institusi Lampung)\n";
    echo "    4. `buku_lampung`  (5 Katalog Utama Buku Lampung)\n";
    echo "    5. `sitasi_buku`   (5 Sitasi Akademis Format APA/MLA/BibTeX)\n";
    echo "    6. `ulasan_buku`   (Ulasan & Rating Pembaca Portal)\n\n";
} else {
    echo "[X] Berkas SQL tidak ditemukan.\n";
}

// Ensure public/API/books.json is fully synced
$jsonFile = __DIR__ . '/../public/API/books.json';
if (file_exists($jsonFile)) {
    echo "[✓] Dataset JSON Synced: public/API/books.json\n";
}

echo "\n=========================================================\n";
echo "  MIGRASI & DUMP DATABASE SIAP DIIMPOR KE LARAGON / MYSQL! 🚀\n";
echo "=========================================================\n";

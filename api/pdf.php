<?php
/**
 * PDF Streaming & Inline Viewer Endpoint for Perpustakaan Digital
 * Ensiklopedia Lampung Digital
 *
 * Usage:
 *   GET /api/pdf.php?id=pdf-19              -> Opens PDF inline in browser tab
 *   GET /api/pdf.php?id=pdf-19&download=1   -> Forces PDF file download & increments download counter
 */

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

function loadEnvConfig() {
    $config = [
        'host' => '127.0.0.1',
        'port' => '3306',
        'database' => 'ensiklopedia_buku_lampung',
        'username' => 'root',
        'password' => '',
    ];

    $envPath = __DIR__ . '/../.env';
    if (file_exists($envPath)) {
        $lines = file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        foreach ($lines as $line) {
            $line = trim($line);
            if ($line === '' || str_starts_with($line, '#')) continue;
            if (str_contains($line, '=')) {
                list($key, $val) = explode('=', $line, 2);
                $key = trim($key);
                $val = trim($val, " \t\n\r\0\x0B\"'");
                if ($key === 'DB_HOST' && $val !== '') $config['host'] = $val;
                if ($key === 'DB_PORT' && $val !== '') $config['port'] = $val;
                if ($key === 'DB_DATABASE' && $val !== '') $config['database'] = $val;
                if ($key === 'DB_USERNAME' && $val !== '') $config['username'] = $val;
                if ($key === 'DB_PASSWORD') $config['password'] = $val;
            }
        }
    }
    return $config;
}

function getBooksPdo() {
    $cfg = loadEnvConfig();
    $candidateDbs = array_unique([$cfg['database'], 'ensiklopedia_buku_lampung', 'ensiklopedia_lampung']);
    $options = [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ];

    foreach ($candidateDbs as $name) {
        if (empty($name)) continue;
        try {
            $dsn = "mysql:host={$cfg['host']};port={$cfg['port']};dbname={$name};charset=utf8mb4";
            $pdo = new PDO($dsn, $cfg['username'], $cfg['password'], $options);
            $chk = $pdo->query("SHOW TABLES LIKE 'buku_referensi_pdf'")->fetchAll();
            if (!empty($chk)) {
                return $pdo;
            }
        } catch (Exception $e) {
            // Try next candidate
        }
    }
    return null;
}

function sanitizeDownloadFilename($judul) {
    $clean = preg_replace('/[^a-zA-Z0-9\s_-]/', '', (string)$judul);
    $clean = preg_replace('/\s+/', '_', trim($clean));
    if ($clean === '') $clean = 'Dokumen_Ensiklopedia_Lampung';
    return substr($clean, 0, 100) . '.pdf';
}

function resolveSafeServerPdfPath($filePdf) {
    if (!is_string($filePdf) || $filePdf === '') return null;
    if (!str_starts_with($filePdf, '/pdf/')) return null;

    $pdfRoot = realpath(__DIR__ . '/../public/pdf');
    if ($pdfRoot === false) return null;

    $candidate = __DIR__ . '/../public/' . ltrim($filePdf, '/');
    $realCandidate = realpath($candidate);
    if ($realCandidate === false || !is_file($realCandidate)) return null;

    // Ensure resolved file is strictly within public/pdf/
    if (!str_starts_with(strtolower($realCandidate), strtolower($pdfRoot))) {
        return null;
    }

    return $realCandidate;
}

function pdfEscapeText($str) {
    // Transliterate UTF-8 to safe ASCII/Latin-1 for standard Helvetica Type1 PDF font
    $str = str_replace(
        ['–', '—', '“', '”', '‘', '’', '•', '…', "\r\n", "\r"],
        ['-', '-', '"', '"', "'", "'", '-', '...', "\n", "\n"],
        (string)$str
    );
    $str = preg_replace('/[^\x20-\x7E\n]/', '', $str);
    return str_replace(['\\', '(', ')'], ['\\\\', '\\(', '\\)'], $str);
}

function wrapPdfLines($text, $maxChars = 78) {
    $paragraphs = explode("\n", str_replace(["\r\n", "\r"], "\n", (string)$text));
    $lines = [];
    foreach ($paragraphs as $p) {
        $p = trim($p);
        if ($p === '') {
            $lines[] = '';
            continue;
        }
        $wrapped = wordwrap($p, $maxChars, "\n", true);
        foreach (explode("\n", $wrapped) as $wl) {
            $lines[] = $wl;
        }
    }
    return $lines;
}

/**
 * Generates a clean, valid PDF 1.4 document with book metadata & summary when the
 * physical PDF file has not yet been uploaded to public/pdf/.
 */
function buildFallbackSummaryPdf($book) {
    $judul = trim((string)($book['judul'] ?? 'Dokumen Referensi Ensiklopedia Lampung'));
    $penulis = trim((string)($book['penulis'] ?? 'Tim Administrasi Ensiklopedia'));
    $penerbit = trim((string)($book['penerbit'] ?? 'Pustaka Ensiklopedia Lampung Press'));
    $tahun = trim((string)($book['tahun'] ?? date('Y')));
    $kategori = trim((string)($book['kategori'] ?? 'Perpustakaan Digital'));
    $ukuran = trim((string)($book['ukuran'] ?? '-'));
    $ringkasan = trim((string)($book['ringkasan'] ?? 'Ringkasan dokumen belum tersedia.'));
    $id = trim((string)($book['id'] ?? '-'));

    $ops = [];
    // Top amber banner background
    $ops[] = "0.706 0.325 0.035 rg 0 730 612 62 re f";
    // Header text in white
    $ops[] = "BT /F2 14 Tf 1 1 1 rg 48 764 Td (" . pdfEscapeText("ENSIKLOPEDIA LAMPUNG DIGITAL - PERPUSTAKAAN DIGITAL") . ") Tj ET";
    $ops[] = "BT /F1 10 Tf 0.996 0.941 0.541 rg 48 746 Td (" . pdfEscapeText("Dokumen Referensi Pustaka Resmi Sang Bumi Ruwa Jurai") . ") Tj ET";

    $y = 695;

    // Book Title (wrapped, bold)
    $titleLines = wrapPdfLines($judul, 52);
    foreach (array_slice($titleLines, 0, 4) as $tl) {
        $ops[] = "BT /F2 16 Tf 0.06 0.09 0.16 rg 48 {$y} Td (" . pdfEscapeText($tl) . ") Tj ET";
        $y -= 22;
    }

    // Divider line
    $y -= 6;
    $ops[] = "0.85 0.65 0.25 RG 1.2 w 48 {$y} m 564 {$y} l S";
    $y -= 24;

    // Metadata block
    $metaRows = [
        "ID Dokumen      : " . $id,
        "Kategori        : " . $kategori,
        "Penulis         : " . $penulis,
        "Penerbit        : " . $penerbit,
        "Tahun Terbit    : " . $tahun,
        "Ukuran Tercatat : " . $ukuran,
    ];
    foreach ($metaRows as $mr) {
        $ops[] = "BT /F1 11 Tf 0.20 0.25 0.33 rg 48 {$y} Td (" . pdfEscapeText($mr) . ") Tj ET";
        $y -= 18;
    }

    $y -= 12;
    $ops[] = "BT /F2 12 Tf 0.486 0.227 0.929 rg 48 {$y} Td (" . pdfEscapeText("RINGKASAN / ABSTRAK DOKUMEN") . ") Tj ET";
    $y -= 20;

    $summaryLines = wrapPdfLines($ringkasan, 80);
    foreach (array_slice($summaryLines, 0, 18) as $sl) {
        if ($y < 140) break;
        if ($sl !== '') {
            $ops[] = "BT /F1 10.5 Tf 0.15 0.20 0.28 rg 48 {$y} Td (" . pdfEscapeText($sl) . ") Tj ET";
        }
        $y -= 15;
    }

    // Informational box at bottom for admin/readers
    $ops[] = "0.996 0.953 0.780 rg 48 64 516 58 re f";
    $ops[] = "0.851 0.467 0.024 RG 0.8 w 48 64 516 58 re S";
    $ops[] = "BT /F2 9.5 Tf 0.573 0.251 0.055 rg 60 104 Td (" . pdfEscapeText("Catatan Penyimpanan Berkas PDF:") . ") Tj ET";
    $ops[] = "BT /F1 8.8 Tf 0.45 0.22 0.06 rg 60 90 Td (" . pdfEscapeText("Berkas naskah PDF penuh untuk buku ini belum tersimpan di folder server (public/pdf/).") . ") Tj ET";
    $ops[] = "BT /F1 8.8 Tf 0.45 0.22 0.06 rg 60 76 Td (" . pdfEscapeText("Admin dapat membuka menu Edit pada buku ini dan mengunggah ulang file .pdf asli agar dapat dibaca penuh.") . ") Tj ET";

    $stream = implode("\n", $ops) . "\n";
    $streamLen = strlen($stream);

    $objects = [
        1 => "<< /Type /Catalog /Pages 2 0 R >>",
        2 => "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        3 => "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
        4 => "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
        5 => "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
        6 => "<< /Length {$streamLen} >>\nstream\n{$stream}endstream",
    ];

    $pdf = "%PDF-1.4\n";
    $offsets = [0];
    foreach ($objects as $num => $body) {
        $offsets[$num] = strlen($pdf);
        $pdf .= "{$num} 0 obj\n{$body}\nendobj\n";
    }

    $xrefOffset = strlen($pdf);
    $pdf .= "xref\n0 " . (count($objects) + 1) . "\n";
    $pdf .= "0000000000 65535 f \n";
    for ($i = 1; $i <= count($objects); $i++) {
        $pdf .= sprintf("%010d 00000 n \n", $offsets[$i]);
    }
    $pdf .= "trailer\n<< /Size " . (count($objects) + 1) . " /Root 1 0 R >>\nstartxref\n{$xrefOffset}\n%%EOF\n";

    return $pdf;
}

$bookId = isset($_GET['id']) ? trim((string)$_GET['id']) : '';
$directFile = isset($_GET['file']) ? trim((string)$_GET['file']) : '';
$forceDownload = !empty($_GET['download']) && $_GET['download'] !== '0';

$book = null;
$pdo = getBooksPdo();

if ($pdo && $bookId !== '') {
    try {
        $stmt = $pdo->prepare("SELECT * FROM buku_referensi_pdf WHERE id = ? LIMIT 1");
        $stmt->execute([$bookId]);
        $book = $stmt->fetch();
    } catch (Exception $e) {
        $book = null;
    }
}

$filePathToCheck = $book ? ($book['file_pdf'] ?? '') : $directFile;
$realDiskFile = resolveSafeServerPdfPath($filePathToCheck);

$downloadFileName = sanitizeDownloadFilename($book ? $book['judul'] : pathinfo($directFile, PATHINFO_FILENAME));
$disposition = $forceDownload ? 'attachment' : 'inline';

if ($realDiskFile !== null) {
    // Increment download counter when explicitly downloaded
    if ($forceDownload && $pdo && $book) {
        try {
            $inc = $pdo->prepare("UPDATE buku_referensi_pdf SET jumlah_unduh = COALESCE(jumlah_unduh, 0) + 1 WHERE id = ?");
            $inc->execute([$book['id']]);
        } catch (Exception $e) {
            // Non-blocking
        }
    }

    header('Content-Type: application/pdf');
    header("Content-Disposition: {$disposition}; filename=\"{$downloadFileName}\"");
    header('Content-Length: ' . filesize($realDiskFile));
    header('Accept-Ranges: bytes');
    header('Cache-Control: public, max-age=300');
    header('X-PDF-Source: server-file');
    readfile($realDiskFile);
    exit;
}

// Physical PDF file is missing on server disk -> serve a clean valid PDF document with book metadata
if ($book) {
    $fallbackPdf = buildFallbackSummaryPdf($book);
    header('Content-Type: application/pdf');
    header("Content-Disposition: {$disposition}; filename=\"{$downloadFileName}\"");
    header('Content-Length: ' . strlen($fallbackPdf));
    header('Cache-Control: no-store');
    header('X-PDF-Source: generated-summary');
    echo $fallbackPdf;
    exit;
}

http_response_code(404);
header('Content-Type: application/json; charset=UTF-8');
echo json_encode([
    'success' => false,
    'message' => 'Dokumen PDF tidak ditemukan.'
]);

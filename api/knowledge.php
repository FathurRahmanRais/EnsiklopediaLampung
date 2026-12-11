<?php
/**
 * Unified Live Knowledge Feed API for Muli AI Chatbot (RAG)
 * Aggregates all uploaded & managed website content from MySQL:
 * - buku_referensi_pdf (Perpustakaan Digital + extracted text from uploaded PDFs on disk)
 * - artikel_pengetahuan (Managed Knowledge Articles)
 * - artikel_kontributor (Approved Contributor Articles)
 * - kamus_bahasa_aksara (Lampung Dictionary)
 */

header('Content-Type: application/json; charset=UTF-8');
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

function getAllDbConnections() {
    $cfg = loadEnvConfig();
    $candidateDbs = array_unique([$cfg['database'], 'ensiklopedia_buku_lampung', 'ensiklopedia_lampung']);
    $options = [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ];

    $connections = [];
    foreach ($candidateDbs as $name) {
        if (empty($name)) continue;
        try {
            $dsn = "mysql:host={$cfg['host']};port={$cfg['port']};dbname={$name};charset=utf8mb4";
            $connections[$name] = new PDO($dsn, $cfg['username'], $cfg['password'], $options);
        } catch (Exception $e) {
            // Skip unavailable DB
        }
    }
    return $connections;
}

function findConnectionWithTable($connections, $tableName) {
    foreach ($connections as $name => $pdo) {
        try {
            $chk = $pdo->query("SHOW TABLES LIKE " . $pdo->quote($tableName))->fetchAll();
            if (!empty($chk)) {
                return [$name, $pdo];
            }
        } catch (Exception $e) {
            // Continue
        }
    }
    return [null, null];
}

/**
 * Lightweight pure-PHP text snippet extractor for uploaded PDF files in public/pdf/.
 * Extracts readable ASCII/UTF-8 text strings from PDF streams (capped at $maxChars) so
 * chatbot RAG can reference actual uploaded PDF content when available.
 */
function extractPdfTextSnippet($filePdf, $maxChars = 2500) {
    if (!is_string($filePdf) || !str_starts_with($filePdf, '/pdf/')) {
        return '';
    }
    $fullPath = __DIR__ . '/../public/' . ltrim($filePdf, '/');
    if (!file_exists($fullPath) || !is_file($fullPath)) {
        return '';
    }

    // Avoid reading huge multi-hundred-MB files into memory
    $fileSize = filesize($fullPath);
    if ($fileSize === false || $fileSize === 0 || $fileSize > 25 * 1024 * 1024) {
        return '';
    }

    $raw = @file_get_contents($fullPath);
    if ($raw === false || !str_starts_with($raw, '%PDF')) {
        return '';
    }

    $collected = [];
    $totalLen = 0;

    // Inspect PDF stream objects
    if (preg_match_all('/stream\r?\n(.*?)\r?\nendstream/s', $raw, $matches)) {
        foreach ($matches[1] as $stream) {
            $decoded = @gzuncompress($stream);
            if ($decoded === false) {
                $decoded = @gzinflate($stream);
            }
            $data = ($decoded !== false) ? $decoded : $stream;

            // Extract text inside PDF BT ... ET blocks or literal (...) strings
            if (preg_match_all('/\(([^()\\\\]*(?:\\\\.[^()\\\\]*)*)\)\s*Tj|\[(.*?)\]\s*TJ/s', $data, $textMatches, PREG_SET_ORDER)) {
                foreach ($textMatches as $m) {
                    $chunk = '';
                    if (!empty($m[1])) {
                        $chunk = $m[1];
                    } elseif (!empty($m[2])) {
                        if (preg_match_all('/\(([^()\\\\]*(?:\\\\.[^()\\\\]*)*)\)/s', $m[2], $arrMatches)) {
                            $chunk = implode('', $arrMatches[1]);
                        }
                    }
                    if ($chunk !== '') {
                        $chunk = str_replace(['\\(', '\\)', '\\\\', '\\n', '\\r', '\\t'], ['(', ')', '\\', ' ', ' ', ' '], $chunk);
                        // Keep printable text
                        $chunk = preg_replace('/[^\P{C}\n\t ]+/u', '', $chunk);
                        $chunk = trim(preg_replace('/\s+/', ' ', $chunk));
                        if (strlen($chunk) >= 2 && preg_match('/[a-zA-Z0-9]/', $chunk)) {
                            $collected[] = $chunk;
                            $totalLen += strlen($chunk) + 1;
                            if ($totalLen >= $maxChars) {
                                break 2;
                            }
                        }
                    }
                }
            }
        }
    }

    if (empty($collected)) {
        return '';
    }

    $text = trim(preg_replace('/\s+/', ' ', implode(' ', $collected)));
    if (strlen($text) > $maxChars) {
        $text = substr($text, 0, $maxChars);
    }
    return $text;
}

function cleanHtmlToPlainText($html) {
    if (!is_string($html) || $html === '') return '';
    $text = preg_replace('/<\/(p|div|h1|h2|h3|h4|li|br)>/i', "\n", $html);
    $text = strip_tags($text);
    $text = html_entity_decode($text, ENT_QUOTES | ENT_HTML5, 'UTF-8');
    $text = preg_replace("/[ \t]+/", ' ', $text);
    $text = preg_replace("/\n{3,}/", "\n\n", $text);
    return trim($text);
}

try {
    $connections = getAllDbConnections();
    if (empty($connections)) {
        throw new Exception('Tidak dapat terhubung ke server MySQL.');
    }

    $books = [];
    $articles = [];
    $contributors = [];
    $kamus = [];
    $sourcesDb = [];

    // 1. Load buku_referensi_pdf
    list($booksDb, $booksPdo) = findConnectionWithTable($connections, 'buku_referensi_pdf');
    if ($booksPdo) {
        $sourcesDb['books'] = $booksDb;
        $rows = $booksPdo->query("SELECT * FROM buku_referensi_pdf")->fetchAll();
        usort($rows, function ($a, $b) {
            preg_match('/\d+/', (string)$a['id'], $mA);
            preg_match('/\d+/', (string)$b['id'], $mB);
            $numA = !empty($mA) ? (int)$mA[0] : 0;
            $numB = !empty($mB) ? (int)$mB[0] : 0;
            if ($numA !== $numB) return $numB - $numA;
            return strcmp((string)$b['id'], (string)$a['id']);
        });

        foreach ($rows as $row) {
            $filePdf = (string)($row['file_pdf'] ?? '');
            $existsOnServer = ($filePdf !== '' && str_starts_with($filePdf, '/pdf/') && is_file(__DIR__ . '/../public/' . ltrim($filePdf, '/')));
            $pdfExcerpt = $existsOnServer ? extractPdfTextSnippet($filePdf, 2200) : '';

            $books[] = [
                'id' => (string)$row['id'],
                'judul' => trim((string)$row['judul']),
                'penulis' => trim((string)($row['penulis'] ?? 'Tim Administrasi Ensiklopedia')),
                'tahun' => (int)($row['tahun'] ?? 2024),
                'kategori' => trim((string)($row['kategori'] ?? 'Sejarah & Peninggalan')),
                'penerbit' => trim((string)($row['penerbit'] ?? 'Pustaka Ensiklopedia Lampung Press')),
                'ukuran' => trim((string)($row['ukuran'] ?? '')),
                'filePdf' => $filePdf,
                'fileExistsOnServer' => $existsOnServer,
                'ringkasan' => trim((string)($row['ringkasan'] ?? '')),
                'extractedText' => $pdfExcerpt,
                'updatedAt' => $row['updated_at'] ?? $row['created_at'] ?? null,
            ];
        }
    }

    // 2. Load artikel_pengetahuan (published)
    list($articlesDb, $articlesPdo) = findConnectionWithTable($connections, 'artikel_pengetahuan');
    if ($articlesPdo) {
        $sourcesDb['articles'] = $articlesDb;
        $stmt = $articlesPdo->query("SELECT * FROM artikel_pengetahuan WHERE status IS NULL OR status = 'Dipublikasi' OR status = '' ORDER BY updated_at DESC, id DESC");
        foreach ($stmt->fetchAll() as $row) {
            $judul = trim((string)(!empty($row['judul']) ? $row['judul'] : ($row['judul_buku'] ?? '')));
            if ($judul === '') continue;
            $ringkasan = cleanHtmlToPlainText(!empty($row['ringkasan']) ? $row['ringkasan'] : ($row['abstrak'] ?? ''));
            $konten = cleanHtmlToPlainText(!empty($row['konten']) ? $row['konten'] : ($row['isi_naskah'] ?? ''));

            $articles[] = [
                'id' => (string)$row['id'],
                'judul' => $judul,
                'kategori' => trim((string)($row['kategori'] ?? 'Sejarah')),
                'wilayah' => trim((string)(!empty($row['wilayah']) ? $row['wilayah'] : ($row['wilayah_lampung'] ?? 'Provinsi Lampung'))),
                'penulis' => trim((string)($row['penulis'] ?? 'Admin Redaksi Ensiklopedia')),
                'tanggal' => trim((string)($row['tanggal'] ?? '')),
                'ringkasan' => $ringkasan,
                'konten' => $konten,
                'referensi' => trim((string)($row['referensi'] ?? '')),
            ];
        }
    }

    // 3. Load artikel_kontributor (approved)
    list($contribDb, $contribPdo) = findConnectionWithTable($connections, 'artikel_kontributor');
    if ($contribPdo) {
        $sourcesDb['contributors'] = $contribDb;
        $stmt = $contribPdo->query("SELECT * FROM artikel_kontributor WHERE status IS NULL OR status = 'Disetujui' ORDER BY id DESC");
        foreach ($stmt->fetchAll() as $row) {
            $contributors[] = [
                'id' => 'db-contrib-' . $row['id'],
                'judul' => trim((string)$row['judul']),
                'penulis' => trim((string)($row['penulis'] ?? 'Kontributor Lampung')),
                'institusi' => trim((string)($row['institusi'] ?? '')),
                'kategori' => trim((string)($row['kategori'] ?? 'Masyarakat & Adat')),
                'ringkasan' => cleanHtmlToPlainText($row['ringkasan'] ?? ''),
                'konten' => cleanHtmlToPlainText($row['konten'] ?? ''),
                'referensi' => trim((string)($row['referensi'] ?? '')),
                'filePdf' => trim((string)($row['file_pdf'] ?? '')),
            ];
        }
    }

    // 4. Load kamus_bahasa_aksara
    list($kamusDb, $kamusPdo) = findConnectionWithTable($connections, 'kamus_bahasa_aksara');
    if ($kamusPdo) {
        $sourcesDb['kamus'] = $kamusDb;
        $stmt = $kamusPdo->query("SELECT * FROM kamus_bahasa_aksara ORDER BY id ASC");
        foreach ($stmt->fetchAll() as $row) {
            $kamus[] = [
                'id' => 'db-kamus-' . $row['id'],
                'ind' => trim((string)$row['indonesia']),
                'lmpA' => trim((string)$row['lampung_api']),
                'lmpO' => trim((string)$row['lampung_nyow']),
                'aksara' => trim((string)$row['aksara_kaganga']),
                'contoh' => trim((string)($row['contoh_kalimat'] ?? '')),
            ];
        }
    }

    echo json_encode([
        'success' => true,
        'databases' => $sourcesDb,
        'stats' => [
            'books' => count($books),
            'articles' => count($articles),
            'contributors' => count($contributors),
            'kamus' => count($kamus),
        ],
        'books' => $books,
        'articles' => $articles,
        'contributors' => $contributors,
        'kamus' => $kamus,
    ], JSON_UNESCAPED_UNICODE);
    exit;
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Gagal memuat indeks pengetahuan: ' . $e->getMessage(),
    ]);
    exit;
}

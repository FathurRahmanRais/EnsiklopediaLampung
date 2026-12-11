<?php
/**
 * REST API Controller for Perpustakaan Digital (buku_referensi_pdf)
 * Ensiklopedia Lampung Digital
 */

header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// 1. Parse .env configuration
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

// 2. Establish Primary & Mirror Database Connections so ensiklopedia_buku_lampung and ensiklopedia_lampung stay in sync
function getDbConnections() {
    $cfg = loadEnvConfig();
    $candidateDbs = array_unique([$cfg['database'], 'ensiklopedia_buku_lampung', 'ensiklopedia_lampung']);
    $options = [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ];

    $connections = [];
    $lastException = null;

    foreach ($candidateDbs as $name) {
        if (empty($name)) continue;
        try {
            $dsn = "mysql:host={$cfg['host']};port={$cfg['port']};dbname={$name};charset=utf8mb4";
            $pdo = new PDO($dsn, $cfg['username'], $cfg['password'], $options);
            $chk = $pdo->query("SHOW TABLES LIKE 'buku_referensi_pdf'")->fetchAll();
            if (!empty($chk)) {
                $connections[$name] = $pdo;
            }
        } catch (Exception $e) {
            $lastException = $e;
        }
    }

    if (empty($connections)) {
        if ($lastException) {
            throw $lastException;
        }
        throw new Exception("Tabel buku_referensi_pdf tidak ditemukan di database target.");
    }

    return $connections;
}

try {
    $dbConnections = getDbConnections();
    $dbNames = array_keys($dbConnections);
    $primaryDbName = $dbNames[0];
    $pdo = $dbConnections[$primaryDbName];
    $mirrorConnections = array_slice($dbConnections, 1, null, true);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Koneksi database gagal: ' . $e->getMessage()
    ]);
    exit;
}

// Helper to run mirror SQL writes across secondary databases (best-effort)
function mirrorExecute($mirrorConnections, $sql, $params) {
    foreach ($mirrorConnections as $mirrorPdo) {
        try {
            $stmt = $mirrorPdo->prepare($sql);
            $stmt->execute($params);
        } catch (Exception $e) {
            // Best-effort sync; primary database remains authoritative
        }
    }
}

// Helper to translate PHP upload error codes
function getUploadErrorMessage($errorCode) {
    switch ($errorCode) {
        case UPLOAD_ERR_INI_SIZE:
        case UPLOAD_ERR_FORM_SIZE:
            return 'Ukuran file PDF melebihi batas maksimum upload server.';
        case UPLOAD_ERR_PARTIAL:
            return 'File PDF hanya terunggah sebagian. Silakan coba lagi.';
        case UPLOAD_ERR_NO_TMP_DIR:
            return 'Folder sementara (tmp) server tidak ditemukan.';
        case UPLOAD_ERR_CANT_WRITE:
            return 'Server gagal menulis file PDF ke disk.';
        case UPLOAD_ERR_EXTENSION:
            return 'Upload file PDF dihentikan oleh ekstensi PHP.';
        default:
            return 'Terjadi kesalahan saat mengunggah file PDF (kode: ' . $errorCode . ').';
    }
}

// Helper to format byte size to human readable string
function formatFileSizeString($sizeBytes) {
    $sizeInMB = $sizeBytes / (1024 * 1024);
    if ($sizeInMB >= 1) {
        return number_format($sizeInMB, 1, '.', '') . ' MB';
    }
    return max(1, (int)round($sizeBytes / 1024)) . ' KB';
}

// Helper to save a PDF from uploaded file or base64 Data URL to public/pdf/
function savePdfToPublicDir($judul, $idPrefix, $uploadedFile = null, $dataUrl = null) {
    $pdfDir = __DIR__ . '/../public/pdf';
    if (!is_dir($pdfDir)) {
        if (!mkdir($pdfDir, 0755, true) && !is_dir($pdfDir)) {
            throw new Exception('Gagal membuat direktori penyimpanan public/pdf.');
        }
    }

    $safeTitle = preg_replace('/[^a-zA-Z0-9_-]/', '_', strtolower(trim($judul)));
    $safeTitle = preg_replace('/_+/', '_', trim($safeTitle, '_'));
    if ($safeTitle === '') $safeTitle = 'dokumen_lampung';
    $safeTitle = substr($safeTitle, 0, 80);
    $safePrefix = preg_replace('/[^a-zA-Z0-9_-]/', '', (string)$idPrefix);

    // 1. Handle standard multipart file upload
    if ($uploadedFile && isset($uploadedFile['error']) && $uploadedFile['error'] !== UPLOAD_ERR_NO_FILE) {
        if ($uploadedFile['error'] !== UPLOAD_ERR_OK) {
            throw new Exception(getUploadErrorMessage($uploadedFile['error']));
        }

        $origName = $uploadedFile['name'] ?? '';
        $ext = strtolower(pathinfo($origName, PATHINFO_EXTENSION));
        if ($ext !== '' && $ext !== 'pdf') {
            throw new Exception('Hanya berkas berformat PDF (.pdf) yang diizinkan.');
        }

        $fileName = ($safePrefix ? $safePrefix . '_' : '') . time() . '_' . $safeTitle . '.pdf';
        $destPath = $pdfDir . '/' . $fileName;

        if (!move_uploaded_file($uploadedFile['tmp_name'], $destPath)) {
            // Fallback for non-HTTP / CLI testing
            if (!@rename($uploadedFile['tmp_name'], $destPath) && !@copy($uploadedFile['tmp_name'], $destPath)) {
                throw new Exception('Gagal memindahkan file PDF yang diunggah ke folder public/pdf.');
            }
        }

        $sizeBytes = filesize($destPath);
        return [
            'filePdf' => '/pdf/' . $fileName,
            'ukuran' => formatFileSizeString($sizeBytes),
            'savedToDisk' => true,
        ];
    }

    // 2. Handle Base64 Data URL PDF payload (convert into a real PDF file on disk)
    if (is_string($dataUrl) && str_starts_with($dataUrl, 'data:application/pdf')) {
        $parts = explode(',', $dataUrl, 2);
        if (count($parts) === 2) {
            $binary = base64_decode($parts[1], true);
            if ($binary !== false && strlen($binary) > 0) {
                $fileName = ($safePrefix ? $safePrefix . '_' : '') . time() . '_' . $safeTitle . '.pdf';
                $destPath = $pdfDir . '/' . $fileName;
                if (file_put_contents($destPath, $binary) === false) {
                    throw new Exception('Gagal menyimpan data PDF ke folder public/pdf.');
                }
                return [
                    'filePdf' => '/pdf/' . $fileName,
                    'ukuran' => formatFileSizeString(strlen($binary)),
                    'savedToDisk' => true,
                ];
            }
        }
    }

    return null;
}

// Helper to check if a /pdf/... file physically exists in public/pdf/
function checkPdfExistsOnServer($filePdf) {
    if (!is_string($filePdf) || $filePdf === '') return false;
    if (str_starts_with($filePdf, '/pdf/')) {
        $relPath = ltrim($filePdf, '/');
        $fullPath = __DIR__ . '/../public/' . $relPath;
        return file_exists($fullPath) && is_file($fullPath);
    }
    return false;
}

// Helper to compute next sequential pdf-X ID
function generateNextBookId($pdo) {
    $allIdsStmt = $pdo->query("SELECT id FROM buku_referensi_pdf");
    $existingIds = $allIdsStmt->fetchAll(PDO::FETCH_COLUMN);
    $maxNum = 17;
    foreach ($existingIds as $eId) {
        if (preg_match('/^pdf-(\d+)$/', $eId, $m)) {
            $n = (int)$m[1];
            if ($n > $maxNum && $n < 100000) {
                $maxNum = $n;
            }
        }
    }
    return 'pdf-' . ($maxNum + 1);
}

// Helper to format a database row to camelCase for the frontend
function formatBookRow($row) {
    $timeMs = !empty($row['created_at']) ? strtotime($row['created_at']) * 1000 : time() * 1000;
    $filePdf = (string)($row['file_pdf'] ?? '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf');
    $existsOnServer = checkPdfExistsOnServer($filePdf);

    return [
        'id' => (string)$row['id'],
        'buku_id' => $row['buku_id'] ?? null,
        'kategori_id' => $row['kategori_id'] ?? null,
        'penulis_id' => $row['penulis_id'] ?? null,
        'penerbit_id' => $row['penerbit_id'] ?? null,
        'judul' => trim((string)$row['judul']),
        'penulis' => trim((string)($row['penulis'] ?? 'Tim Administrasi Ensiklopedia')),
        'tahun' => (int)($row['tahun'] ?? 2024),
        'kategori' => trim((string)($row['kategori'] ?? 'Sejarah & Peninggalan')),
        'penerbit' => trim((string)($row['penerbit'] ?? 'Pustaka Ensiklopedia Lampung Press')),
        'ukuran' => trim((string)($row['ukuran'] ?? '3.5 MB')),
        'filePdf' => $filePdf,
        'file_pdf' => $filePdf,
        'fileExistsOnServer' => $existsOnServer,
        'ringkasan' => trim((string)($row['ringkasan'] ?? '')),
        'hasIndexedDB' => (bool)($row['has_indexed_db'] ?? false),
        'jumlahUnduh' => (int)($row['jumlah_unduh'] ?? 0),
        'createdAt' => $timeMs,
        'created_at' => $row['created_at'] ?? null,
        'updated_at' => $row['updated_at'] ?? null,
    ];
}

$method = $_SERVER['REQUEST_METHOD'];

// Handle GET: Retrieve all PDF books (with optional category or search filter)
if ($method === 'GET') {
    try {
        $filterKat = $_GET['kategori'] ?? null;
        $search = $_GET['q'] ?? null;
        $singleId = $_GET['id'] ?? null;

        if ($singleId) {
            $stmt = $pdo->prepare("SELECT * FROM buku_referensi_pdf WHERE id = ? LIMIT 1");
            $stmt->execute([$singleId]);
            $row = $stmt->fetch();
            if (!$row) {
                http_response_code(404);
                echo json_encode(['success' => false, 'message' => 'Buku tidak ditemukan']);
                exit;
            }
            echo json_encode([
                'success' => true,
                'database' => $primaryDbName,
                'data' => formatBookRow($row)
            ]);
            exit;
        }

        $query = "SELECT * FROM buku_referensi_pdf WHERE 1=1";
        $params = [];

        if ($filterKat && $filterKat !== 'Semua') {
            $query .= " AND kategori = ?";
            $params[] = $filterKat;
        }

        if ($search) {
            $query .= " AND (judul LIKE ? OR penulis LIKE ? OR penerbit LIKE ? OR ringkasan LIKE ?)";
            $searchTerm = '%' . $search . '%';
            $params[] = $searchTerm;
            $params[] = $searchTerm;
            $params[] = $searchTerm;
            $params[] = $searchTerm;
        }

        $stmt = $pdo->prepare($query);
        $stmt->execute($params);
        $rows = $stmt->fetchAll();

        // Sort LIFO by numeric ID descending (e.g. pdf-45 > pdf-44 > ... > pdf-1)
        usort($rows, function ($a, $b) {
            preg_match('/\d+/', (string)$a['id'], $mA);
            preg_match('/\d+/', (string)$b['id'], $mB);
            $numA = !empty($mA) ? (int)$mA[0] : 0;
            $numB = !empty($mB) ? (int)$mB[0] : 0;
            if ($numA !== $numB) return $numB - $numA;
            return strcmp((string)$b['id'], (string)$a['id']);
        });

        $formatted = array_map('formatBookRow', $rows);

        echo json_encode([
            'success' => true,
            'database' => $primaryDbName,
            'synced_databases' => $dbNames,
            'total' => count($formatted),
            'data' => $formatted
        ]);
        exit;
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => $e->getMessage()]);
        exit;
    }
}

// Parse request payload for POST, PUT, DELETE
$rawInput = file_get_contents('php://input');
$jsonBody = json_decode($rawInput, true);
$payload = is_array($jsonBody) ? $jsonBody : $_POST;

$overrideMethod = $_SERVER['HTTP_X_HTTP_METHOD_OVERRIDE'] ?? ($payload['_method'] ?? $method);
$action = $_GET['action'] ?? ($payload['action'] ?? null);

// Handle Batch Sync from client (upsert offline books into MySQL)
if ($action === 'sync_batch' && !empty($payload['books']) && is_array($payload['books'])) {
    try {
        $upsertSql = "INSERT INTO buku_referensi_pdf
            (id, judul, penulis, tahun, kategori, penerbit, ukuran, file_pdf, ringkasan, has_indexed_db, jumlah_unduh)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
            ON DUPLICATE KEY UPDATE
            judul = VALUES(judul),
            penulis = VALUES(penulis),
            tahun = VALUES(tahun),
            kategori = VALUES(kategori),
            penerbit = VALUES(penerbit),
            ukuran = VALUES(ukuran),
            file_pdf = IF(VALUES(file_pdf) <> '' AND VALUES(file_pdf) NOT LIKE 'data:%', VALUES(file_pdf), file_pdf),
            ringkasan = VALUES(ringkasan),
            has_indexed_db = VALUES(has_indexed_db)";

        $stmt = $pdo->prepare($upsertSql);
        $synced = 0;

        foreach ($payload['books'] as $b) {
            $judul = trim($b['judul'] ?? '');
            if ($judul === '') continue;

            $id = !empty($b['id']) ? (string)$b['id'] : generateNextBookId($pdo);
            $penulis = trim($b['penulis'] ?? 'Tim Administrasi Ensiklopedia');
            $tahun = (int)($b['tahun'] ?? date('Y'));
            $kategori = trim($b['kategori'] ?? 'Sejarah & Peninggalan');
            $penerbit = trim($b['penerbit'] ?? 'Pustaka Ensiklopedia Lampung Press');
            $ukuran = trim($b['ukuran'] ?? '3.5 MB');
            $ringkasan = trim($b['ringkasan'] ?? '');
            $filePdf = $b['filePdf'] ?? ($b['file_pdf'] ?? '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf');
            $hasIndexedDb = !empty($b['hasIndexedDB']) || !empty($b['has_indexed_db']) ? 1 : 0;

            $savedInfo = savePdfToPublicDir($judul, $id, null, $filePdf);
            if ($savedInfo) {
                $filePdf = $savedInfo['filePdf'];
                $ukuran = $savedInfo['ukuran'];
                $hasIndexedDb = 0;
            } elseif (str_starts_with((string)$filePdf, 'data:')) {
                $filePdf = '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf';
            }

            $params = [$id, $judul, $penulis, $tahun, $kategori, $penerbit, $ukuran, $filePdf, $ringkasan, $hasIndexedDb];
            $stmt->execute($params);
            mirrorExecute($mirrorConnections, $upsertSql, $params);
            $synced++;
        }

        echo json_encode([
            'success' => true,
            'database' => $primaryDbName,
            'message' => "Berhasil menyinkronkan $synced buku ke database MySQL",
            'total_synced' => $synced
        ]);
        exit;
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => $e->getMessage()]);
        exit;
    }
}

// Handle DELETE
if ($overrideMethod === 'DELETE' || $action === 'delete') {
    try {
        $idToDelete = $_GET['id'] ?? ($payload['id'] ?? null);
        if (!$idToDelete) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Parameter ID diperlukan untuk menghapus']);
            exit;
        }

        // Check existing file path before deleting row (only clean up uploaded timestamped files)
        $stmtChk = $pdo->prepare("SELECT file_pdf FROM buku_referensi_pdf WHERE id = ? LIMIT 1");
        $stmtChk->execute([$idToDelete]);
        $existingRow = $stmtChk->fetch();

        $deleteSql = "DELETE FROM buku_referensi_pdf WHERE id = ?";
        $stmt = $pdo->prepare($deleteSql);
        $stmt->execute([$idToDelete]);
        mirrorExecute($mirrorConnections, $deleteSql, [$idToDelete]);

        // Clean up uploaded PDF file if it is unique to this book and not referenced by other rows
        if ($existingRow && !empty($existingRow['file_pdf']) && str_starts_with($existingRow['file_pdf'], '/pdf/')) {
            $oldPath = $existingRow['file_pdf'];
            $refStmt = $pdo->prepare("SELECT COUNT(*) FROM buku_referensi_pdf WHERE file_pdf = ?");
            $refStmt->execute([$oldPath]);
            $refCount = (int)$refStmt->fetchColumn();
            if ($refCount === 0 && preg_match('#^/pdf/(pdf-\d+_|\d+_).+\.pdf$#i', $oldPath)) {
                $fullOldPath = __DIR__ . '/../public' . $oldPath;
                if (file_exists($fullOldPath) && is_file($fullOldPath)) {
                    @unlink($fullOldPath);
                }
            }
        }

        echo json_encode([
            'success' => true,
            'database' => $primaryDbName,
            'message' => 'Buku referensi PDF berhasil dihapus dari database',
            'id' => $idToDelete
        ]);
        exit;
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => $e->getMessage()]);
        exit;
    }
}

// Handle POST / PUT: Create or Update Book
if ($method === 'POST' || $overrideMethod === 'PUT') {
    try {
        $id = !empty($payload['id']) ? trim((string)$payload['id']) : null;
        $isUpdate = ($overrideMethod === 'PUT' || $action === 'update');
        $existingRow = null;

        if ($id) {
            $chk = $pdo->prepare("SELECT * FROM buku_referensi_pdf WHERE id = ? LIMIT 1");
            $chk->execute([$id]);
            $existingRow = $chk->fetch();
            if ($existingRow) {
                $isUpdate = true;
            } elseif ($isUpdate) {
                // Record does not exist in DB yet (e.g. syncing an offline book) -> upsert via INSERT
                $isUpdate = false;
            }
        }

        $judul = trim($payload['judul'] ?? ($existingRow['judul'] ?? ''));
        $penulis = trim($payload['penulis'] ?? ($existingRow['penulis'] ?? 'Tim Administrasi Ensiklopedia'));
        $tahun = (int)($payload['tahun'] ?? ($existingRow['tahun'] ?? date('Y')));
        $kategori = trim($payload['kategori'] ?? ($existingRow['kategori'] ?? 'Sejarah & Peninggalan'));
        $penerbit = trim($payload['penerbit'] ?? ($existingRow['penerbit'] ?? 'Pustaka Ensiklopedia Lampung Press'));
        $ukuran = trim($payload['ukuran'] ?? ($existingRow['ukuran'] ?? '3.5 MB'));
        $ringkasan = trim($payload['ringkasan'] ?? ($existingRow['ringkasan'] ?? ''));
        $hasIndexedDb = isset($payload['hasIndexedDB']) || isset($payload['has_indexed_db'])
            ? (!empty($payload['hasIndexedDB']) || !empty($payload['has_indexed_db']) ? 1 : 0)
            : (int)($existingRow['has_indexed_db'] ?? 0);
        $incomingFilePdf = $payload['filePdf'] ?? ($payload['file_pdf'] ?? null);

        if (empty($judul)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Judul buku wajib diisi']);
            exit;
        }

        // Generate ID before saving file so filename includes deterministic ID prefix
        if (!$isUpdate && empty($id)) {
            $id = generateNextBookId($pdo);
        }

        // Handle PDF File Upload (multipart file or Base64 Data URL)
        $uploadedFile = $_FILES['pdf_file'] ?? ($_FILES['filePdf'] ?? null);
        $savedFileInfo = savePdfToPublicDir($judul, $id, $uploadedFile, $incomingFilePdf);

        if ($savedFileInfo) {
            $filePdf = $savedFileInfo['filePdf'];
            $ukuran = $savedFileInfo['ukuran'];
            $hasIndexedDb = 0; // Real file is stored on server disk, no IndexedDB dependency needed
        } else {
            // No new file uploaded: preserve existing file_pdf on update, or validate incoming path
            if (is_string($incomingFilePdf) && $incomingFilePdf !== '' && !str_starts_with($incomingFilePdf, 'data:')) {
                $filePdf = $incomingFilePdf;
            } elseif ($existingRow && !empty($existingRow['file_pdf'])) {
                $filePdf = $existingRow['file_pdf'];
            } else {
                $filePdf = '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf';
            }
        }

        if ($isUpdate && $id) {
            $updateSql = "UPDATE buku_referensi_pdf SET
                judul = ?,
                penulis = ?,
                tahun = ?,
                kategori = ?,
                penerbit = ?,
                ukuran = ?,
                file_pdf = ?,
                ringkasan = ?,
                has_indexed_db = ?
                WHERE id = ?";
            $params = [
                $judul,
                $penulis,
                $tahun,
                $kategori,
                $penerbit,
                $ukuran,
                $filePdf,
                $ringkasan,
                $hasIndexedDb,
                $id
            ];
            $stmt = $pdo->prepare($updateSql);
            $stmt->execute($params);
            mirrorExecute($mirrorConnections, $updateSql, $params);

            $stmtGet = $pdo->prepare("SELECT * FROM buku_referensi_pdf WHERE id = ?");
            $stmtGet->execute([$id]);
            $updatedRow = $stmtGet->fetch();

            echo json_encode([
                'success' => true,
                'database' => $primaryDbName,
                'message' => 'Buku referensi PDF berhasil diperbarui di database',
                'data' => formatBookRow($updatedRow)
            ]);
            exit;
        } else {
            $insertSql = "INSERT INTO buku_referensi_pdf
                (id, judul, penulis, tahun, kategori, penerbit, ukuran, file_pdf, ringkasan, has_indexed_db, jumlah_unduh)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
                ON DUPLICATE KEY UPDATE
                judul = VALUES(judul),
                penulis = VALUES(penulis),
                tahun = VALUES(tahun),
                kategori = VALUES(kategori),
                penerbit = VALUES(penerbit),
                ukuran = VALUES(ukuran),
                file_pdf = VALUES(file_pdf),
                ringkasan = VALUES(ringkasan),
                has_indexed_db = VALUES(has_indexed_db)";
            $params = [
                $id,
                $judul,
                $penulis,
                $tahun,
                $kategori,
                $penerbit,
                $ukuran,
                $filePdf,
                $ringkasan,
                $hasIndexedDb
            ];
            $stmt = $pdo->prepare($insertSql);
            $stmt->execute($params);
            mirrorExecute($mirrorConnections, $insertSql, $params);

            $stmtGet = $pdo->prepare("SELECT * FROM buku_referensi_pdf WHERE id = ?");
            $stmtGet->execute([$id]);
            $newRow = $stmtGet->fetch();

            echo json_encode([
                'success' => true,
                'database' => $primaryDbName,
                'message' => 'Buku referensi PDF berhasil disimpan ke database MySQL',
                'data' => formatBookRow($newRow)
            ]);
            exit;
        }
    } catch (Exception $e) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => $e->getMessage()]);
        exit;
    }
}

http_response_code(405);
echo json_encode(['success' => false, 'message' => 'Metode HTTP tidak didukung']);

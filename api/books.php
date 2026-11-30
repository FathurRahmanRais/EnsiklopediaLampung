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

// 1. Establish Database Connection from .env or defaults
function getDbConnection() {
    $envPath = __DIR__ . '/../.env';
    $dbHost = '127.0.0.1';
    $dbPort = '3306';
    $dbName = 'ensiklopedia_buku_lampung';
    $dbUser = 'root';
    $dbPass = '';

    if (file_exists($envPath)) {
        $lines = file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        foreach ($lines as $line) {
            $line = trim($line);
            if ($line === '' || str_starts_with($line, '#')) continue;
            if (str_contains($line, '=')) {
                list($key, $val) = explode('=', $line, 2);
                $key = trim($key);
                $val = trim($val, " \t\n\r\0\x0B\"'");
                if ($key === 'DB_HOST') $dbHost = $val;
                if ($key === 'DB_PORT') $dbPort = $val;
                if ($key === 'DB_DATABASE') $dbName = $val;
                if ($key === 'DB_USERNAME') $dbUser = $val;
                if ($key === 'DB_PASSWORD') $dbPass = $val;
            }
        }
    }

    $candidateDbs = array_unique([$dbName, 'ensiklopedia_buku_lampung', 'ensiklopedia_lampung']);
    $options = [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ];

    $lastException = null;
    foreach ($candidateDbs as $name) {
        if (empty($name)) continue;
        try {
            $dsn = "mysql:host={$dbHost};port={$dbPort};dbname={$name};charset=utf8mb4";
            $pdo = new PDO($dsn, $dbUser, $dbPass, $options);
            $chk = $pdo->query("SHOW TABLES LIKE 'buku_referensi_pdf'")->fetchAll();
            if (!empty($chk)) {
                return $pdo;
            }
        } catch (Exception $e) {
            $lastException = $e;
        }
    }

    if ($lastException) {
        throw $lastException;
    }
    throw new Exception("Tabel buku_referensi_pdf tidak ditemukan di database target.");
}

try {
    $pdo = getDbConnection();
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Koneksi database gagal: ' . $e->getMessage()
    ]);
    exit;
}

// Helper to format a database row to camelCase for the frontend
function formatBookRow($row) {
    $timeMs = !empty($row['created_at']) ? strtotime($row['created_at']) * 1000 : time() * 1000;
    return [
        'id' => (string)$row['id'],
        'buku_id' => $row['buku_id'] ?? null,
        'kategori_id' => $row['kategori_id'] ?? null,
        'penulis_id' => $row['penulis_id'] ?? null,
        'penerbit_id' => $row['penerbit_id'] ?? null,
        'judul' => (string)$row['judul'],
        'penulis' => (string)($row['penulis'] ?? 'Tim Administrasi Ensiklopedia'),
        'tahun' => (int)($row['tahun'] ?? 2024),
        'kategori' => (string)($row['kategori'] ?? 'Sejarah & Peninggalan'),
        'penerbit' => (string)($row['penerbit'] ?? 'Pustaka Ensiklopedia Lampung Press'),
        'ukuran' => (string)($row['ukuran'] ?? '3.5 MB'),
        'filePdf' => (string)($row['file_pdf'] ?? '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf'),
        'file_pdf' => (string)($row['file_pdf'] ?? '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf'),
        'ringkasan' => (string)($row['ringkasan'] ?? ''),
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
            echo json_encode(['success' => true, 'data' => formatBookRow($row)]);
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

// Handle DELETE
if ($overrideMethod === 'DELETE' || $action === 'delete') {
    try {
        $idToDelete = $_GET['id'] ?? ($payload['id'] ?? null);
        if (!$idToDelete) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Parameter ID diperlukan untuk menghapus']);
            exit;
        }

        $stmt = $pdo->prepare("DELETE FROM buku_referensi_pdf WHERE id = ?");
        $stmt->execute([$idToDelete]);

        echo json_encode([
            'success' => true,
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
        $id = $payload['id'] ?? null;
        $isUpdate = ($overrideMethod === 'PUT' || $action === 'update');

        // Check if book exists if id provided
        if ($id && !$isUpdate) {
            $chk = $pdo->prepare("SELECT id FROM buku_referensi_pdf WHERE id = ?");
            $chk->execute([$id]);
            if ($chk->fetch()) {
                $isUpdate = true;
            }
        }

        $judul = trim($payload['judul'] ?? '');
        $penulis = trim($payload['penulis'] ?? 'Tim Administrasi Ensiklopedia');
        $tahun = (int)($payload['tahun'] ?? date('Y'));
        $kategori = trim($payload['kategori'] ?? 'Sejarah & Peninggalan');
        $penerbit = trim($payload['penerbit'] ?? 'Pustaka Ensiklopedia Lampung Press');
        $ukuran = trim($payload['ukuran'] ?? '3.5 MB');
        $ringkasan = trim($payload['ringkasan'] ?? '');
        $hasIndexedDb = !empty($payload['hasIndexedDB']) || !empty($payload['has_indexed_db']) ? 1 : 0;
        $filePdf = $payload['filePdf'] ?? ($payload['file_pdf'] ?? null);

        if (empty($judul)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Judul buku wajib diisi']);
            exit;
        }

        // Handle File Upload if provided
        $uploadedFile = $_FILES['pdf_file'] ?? ($_FILES['filePdf'] ?? null);
        if ($uploadedFile && $uploadedFile['error'] === UPLOAD_ERR_OK) {
            $pdfDir = __DIR__ . '/../public/pdf';
            if (!is_dir($pdfDir)) {
                mkdir($pdfDir, 0755, true);
            }
            $safeName = preg_replace('/[^a-zA-Z0-9_-]/', '_', strtolower($judul));
            $fileName = time() . '_' . $safeName . '.pdf';
            $destPath = $pdfDir . '/' . $fileName;
            if (move_uploaded_file($uploadedFile['tmp_name'], $destPath)) {
                $filePdf = '/pdf/' . $fileName;
                $sizeBytes = filesize($destPath);
                $sizeInMB = $sizeBytes / (1024 * 1024);
                $ukuran = $sizeInMB >= 1 ? round($sizeInMB, 1) . ' MB' : round($sizeBytes / 1024) . ' KB';
            }
        }

        if (empty($filePdf)) {
            $filePdf = '/pdf/Sejarah_dan_Kebudayaan_Lampung.pdf';
        }

        if ($isUpdate && $id) {
            // Update existing book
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
            $stmt = $pdo->prepare($updateSql);
            $stmt->execute([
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
            ]);

            $stmtGet = $pdo->prepare("SELECT * FROM buku_referensi_pdf WHERE id = ?");
            $stmtGet->execute([$id]);
            $updatedRow = $stmtGet->fetch();

            echo json_encode([
                'success' => true,
                'message' => 'Buku referensi PDF berhasil diperbarui di database',
                'data' => formatBookRow($updatedRow)
            ]);
            exit;
        } else {
            // Create new book
            if (empty($id)) {
                // Find next sequential ID: scan highest numeric pdf-X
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
                $id = 'pdf-' . ($maxNum + 1);
            }

            $insertSql = "INSERT INTO buku_referensi_pdf
                (id, judul, penulis, tahun, kategori, penerbit, ukuran, file_pdf, ringkasan, has_indexed_db, jumlah_unduh)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)";
            $stmt = $pdo->prepare($insertSql);
            $stmt->execute([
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
            ]);

            $stmtGet = $pdo->prepare("SELECT * FROM buku_referensi_pdf WHERE id = ?");
            $stmtGet->execute([$id]);
            $newRow = $stmtGet->fetch();

            echo json_encode([
                'success' => true,
                'message' => 'Buku referensi PDF berhasil disimpan ke database MySQL',
                'data' => formatBookRow($newRow)
            ]);
            exit;
        }
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => $e->getMessage()]);
        exit;
    }
}

http_response_code(405);
echo json_encode(['success' => false, 'message' => 'Metode HTTP tidak didukung']);

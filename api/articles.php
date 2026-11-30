<?php
/**
 * REST API Controller for Artikel Pengetahuan (artikel_pengetahuan)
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

// Establish Database Connection with auto-fallback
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
            $chk = $pdo->query("SHOW TABLES LIKE 'artikel_pengetahuan'")->fetchAll();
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
    throw new Exception("Tabel artikel_pengetahuan tidak ditemukan di database target.");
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

// Format an artikel_pengetahuan database row for frontend use
function formatArticleRow($row) {
    $timeMs = !empty($row['created_at']) ? strtotime($row['created_at']) * 1000 : time() * 1000;
    $judul = !empty($row['judul']) ? $row['judul'] : ($row['judul_buku'] ?? '');
    $ringkasan = !empty($row['ringkasan']) ? $row['ringkasan'] : ($row['abstrak'] ?? '');
    $konten = !empty($row['konten']) ? $row['konten'] : ($row['isi_naskah'] ?? '');
    $wilayah = !empty($row['wilayah']) ? $row['wilayah'] : ($row['wilayah_lampung'] ?? 'Seluruh Lampung');
    $gambar = !empty($row['gambar']) ? $row['gambar'] : (!empty($row['gambar_sampul']) ? '/images/' . $row['gambar_sampul'] : '/images/siger_lampung.png');

    return [
        'id' => (string)$row['id'],
        'judul' => (string)$judul,
        'slug' => (string)($row['slug'] ?? ''),
        'kategori' => (string)($row['kategori'] ?? 'Sejarah'),
        'wilayah' => (string)$wilayah,
        'penulis' => (string)($row['penulis'] ?? 'Admin Redaksi Ensiklopedia'),
        'tanggal' => (string)($row['tanggal'] ?? '2026-01-01'),
        'status' => (string)($row['status'] ?? 'Dipublikasi'),
        'gambar' => (string)$gambar,
        'ringkasan' => (string)$ringkasan,
        'konten' => (string)$konten,
        'referensi' => (string)($row['referensi'] ?? ''),
        'jumlah_dibaca' => (int)($row['jumlah_dibaca'] ?? 0),
        'createdAt' => $timeMs,
        'created_at' => $row['created_at'] ?? null,
        'updated_at' => $row['updated_at'] ?? null,
    ];
}

$method = $_SERVER['REQUEST_METHOD'];

// Handle GET: Retrieve articles
if ($method === 'GET') {
    try {
        $filterKat = $_GET['kategori'] ?? null;
        $filterStatus = $_GET['status'] ?? null;
        $search = $_GET['q'] ?? null;
        $singleId = $_GET['id'] ?? null;

        if ($singleId) {
            $stmt = $pdo->prepare("SELECT * FROM artikel_pengetahuan WHERE id = ? LIMIT 1");
            $stmt->execute([$singleId]);
            $row = $stmt->fetch();
            if (!$row) {
                http_response_code(404);
                echo json_encode(['success' => false, 'message' => 'Artikel tidak ditemukan']);
                exit;
            }
            echo json_encode(['success' => true, 'data' => formatArticleRow($row)]);
            exit;
        }

        $query = "SELECT * FROM artikel_pengetahuan WHERE 1=1";
        $params = [];

        if ($filterKat && $filterKat !== 'Semua Kategori' && $filterKat !== 'Semua') {
            $query .= " AND kategori = ?";
            $params[] = $filterKat;
        }

        if ($filterStatus && $filterStatus !== 'Semua') {
            $query .= " AND status = ?";
            $params[] = $filterStatus;
        }

        if ($search) {
            $query .= " AND (judul LIKE ? OR ringkasan LIKE ? OR wilayah LIKE ? OR penulis LIKE ? OR konten LIKE ?)";
            $term = '%' . $search . '%';
            $params[] = $term;
            $params[] = $term;
            $params[] = $term;
            $params[] = $term;
            $params[] = $term;
        }

        $query .= " ORDER BY created_at DESC, id DESC";

        $stmt = $pdo->prepare($query);
        $stmt->execute($params);
        $rows = $stmt->fetchAll();

        $formatted = array_map('formatArticleRow', $rows);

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

// Parse request body for POST / PUT / DELETE
$rawInput = file_get_contents('php://input');
$jsonBody = json_decode($rawInput, true);
$payload = is_array($jsonBody) ? $jsonBody : $_POST;

$overrideMethod = $_SERVER['HTTP_X_HTTP_METHOD_OVERRIDE'] ?? ($payload['_method'] ?? $method);
$action = $_GET['action'] ?? ($payload['action'] ?? null);

// Handle Batch Sync from client
if ($action === 'sync_batch' && !empty($payload['articles'])) {
    try {
        $articles = $payload['articles'];
        if (!is_array($articles)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Payload articles harus berupa array']);
            exit;
        }

        $upsertStmt = $pdo->prepare("INSERT INTO artikel_pengetahuan
            (id, judul, slug, kategori, wilayah, penulis, tanggal, status, gambar, ringkasan, konten, referensi)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
            judul = VALUES(judul),
            slug = VALUES(slug),
            kategori = VALUES(kategori),
            wilayah = VALUES(wilayah),
            penulis = VALUES(penulis),
            tanggal = VALUES(tanggal),
            status = VALUES(status),
            gambar = VALUES(gambar),
            ringkasan = VALUES(ringkasan),
            konten = VALUES(konten),
            referensi = VALUES(referensi)
        ");

        $count = 0;
        foreach ($articles as $art) {
            if (empty($art['judul'])) continue;
            $id = !empty($art['id']) ? (string)$art['id'] : 'art-' . time() . '-' . rand(100, 999);
            $slug = !empty($art['slug']) ? (string)$art['slug'] : preg_replace('/[^a-z0-9]+/i', '-', strtolower($art['judul']));
            $kategori = !empty($art['kategori']) ? (string)$art['kategori'] : 'Sejarah';
            $wilayah = !empty($art['wilayah']) ? (string)$art['wilayah'] : 'Seluruh Lampung';
            $penulis = !empty($art['penulis']) ? (string)$art['penulis'] : 'Admin Redaksi Ensiklopedia';
            $tanggal = !empty($art['tanggal']) ? (string)$art['tanggal'] : date('Y-m-d');
            $status = !empty($art['status']) ? (string)$art['status'] : 'Dipublikasi';
            $gambar = !empty($art['gambar']) ? (string)$art['gambar'] : '/images/siger_lampung.png';
            $ringkasan = !empty($art['ringkasan']) ? (string)$art['ringkasan'] : '';
            $konten = !empty($art['konten']) ? (string)$art['konten'] : '';
            $referensi = !empty($art['referensi']) ? (string)$art['referensi'] : '';

            $upsertStmt->execute([
                $id, $art['judul'], $slug, $kategori, $wilayah, $penulis, $tanggal, $status, $gambar, $ringkasan, $konten, $referensi
            ]);
            $count++;
        }

        echo json_encode([
            'success' => true,
            'message' => "Berhasil menyinkronkan $count artikel pengetahuan ke database MySQL",
            'total_synced' => $count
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
            echo json_encode(['success' => false, 'message' => 'Parameter ID diperlukan untuk menghapus artikel']);
            exit;
        }

        $stmt = $pdo->prepare("DELETE FROM artikel_pengetahuan WHERE id = ?");
        $stmt->execute([$idToDelete]);

        echo json_encode([
            'success' => true,
            'message' => 'Artikel pengetahuan berhasil dihapus dari database MySQL',
            'id' => $idToDelete
        ]);
        exit;
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => $e->getMessage()]);
        exit;
    }
}

// Handle POST / PUT: Create or Update Article
if ($method === 'POST' || $overrideMethod === 'PUT') {
    try {
        $id = $payload['id'] ?? null;
        $isUpdate = ($overrideMethod === 'PUT' || $action === 'update');

        if ($id && !$isUpdate) {
            $chk = $pdo->prepare("SELECT id FROM artikel_pengetahuan WHERE id = ?");
            $chk->execute([$id]);
            if ($chk->fetch()) {
                $isUpdate = true;
            }
        }

        $judul = trim($payload['judul'] ?? '');
        if (empty($judul)) {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Judul artikel wajib diisi']);
            exit;
        }

        $slug = trim($payload['slug'] ?? '');
        if (empty($slug)) {
            $slug = preg_replace('/[^a-z0-9]+/i', '-', strtolower($judul));
        }

        $kategori = trim($payload['kategori'] ?? 'Sejarah');
        $wilayah = trim($payload['wilayah'] ?? 'Seluruh Lampung');
        $penulis = trim($payload['penulis'] ?? 'Admin Redaksi Ensiklopedia');
        $tanggal = trim($payload['tanggal'] ?? date('Y-m-d'));
        $status = trim($payload['status'] ?? 'Dipublikasi');
        $ringkasan = trim($payload['ringkasan'] ?? '');
        $konten = trim($payload['konten'] ?? '');
        $referensi = trim($payload['referensi'] ?? '');
        $gambar = $payload['gambar'] ?? null;

        // Handle Image File Upload if provided
        $uploadedFile = $_FILES['gambar_file'] ?? ($_FILES['imageFile'] ?? ($_FILES['gambar'] ?? null));
        if ($uploadedFile && $uploadedFile['error'] === UPLOAD_ERR_OK) {
            $imgDir = __DIR__ . '/../public/images';
            if (!is_dir($imgDir)) {
                mkdir($imgDir, 0755, true);
            }
            $ext = pathinfo($uploadedFile['name'], PATHINFO_EXTENSION);
            if (empty($ext)) $ext = 'png';
            $safeName = preg_replace('/[^a-zA-Z0-9_-]/', '_', strtolower($judul));
            $fileName = time() . '_' . $safeName . '.' . $ext;
            $destPath = $imgDir . '/' . $fileName;
            if (move_uploaded_file($uploadedFile['tmp_name'], $destPath)) {
                $gambar = '/images/' . $fileName;
            }
        }

        if (empty($gambar)) {
            $gambar = '/images/siger_lampung.png';
        }

        if ($isUpdate && $id) {
            // Update existing article
            $updateSql = "UPDATE artikel_pengetahuan SET
                judul = ?,
                judul_buku = ?,
                slug = ?,
                kategori = ?,
                wilayah = ?,
                wilayah_lampung = ?,
                penulis = ?,
                tanggal = ?,
                status = ?,
                gambar = ?,
                ringkasan = ?,
                abstrak = ?,
                konten = ?,
                isi_naskah = ?,
                referensi = ?
                WHERE id = ?";

            $stmt = $pdo->prepare($updateSql);
            $stmt->execute([
                $judul, $judul, $slug, $kategori, $wilayah, $wilayah, $penulis, $tanggal, $status,
                $gambar, $ringkasan, $ringkasan, $konten, $konten, $referensi, $id
            ]);

            $stmtGet = $pdo->prepare("SELECT * FROM artikel_pengetahuan WHERE id = ?");
            $stmtGet->execute([$id]);
            $updatedRow = $stmtGet->fetch();

            echo json_encode([
                'success' => true,
                'message' => 'Artikel pengetahuan berhasil diperbarui di database MySQL',
                'data' => formatArticleRow($updatedRow)
            ]);
            exit;
        } else {
            // Create new article
            if (empty($id)) {
                $id = 'art-' . time();
            }

            $insertSql = "INSERT INTO artikel_pengetahuan
                (id, judul, judul_buku, slug, kategori, wilayah, wilayah_lampung, penulis, tanggal, status, gambar, ringkasan, abstrak, konten, isi_naskah, referensi)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

            $stmt = $pdo->prepare($insertSql);
            $stmt->execute([
                $id, $judul, $judul, $slug, $kategori, $wilayah, $wilayah, $penulis, $tanggal, $status,
                $gambar, $ringkasan, $ringkasan, $konten, $konten, $referensi
            ]);

            $stmtGet = $pdo->prepare("SELECT * FROM artikel_pengetahuan WHERE id = ?");
            $stmtGet->execute([$id]);
            $newRow = $stmtGet->fetch();

            echo json_encode([
                'success' => true,
                'message' => 'Artikel pengetahuan baru berhasil disimpan ke database MySQL',
                'data' => formatArticleRow($newRow)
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

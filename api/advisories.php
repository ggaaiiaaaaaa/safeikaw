<?php
// SafeIkaw REST API: Advisories CRUD Controller
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/response.php';

$pdo = Database::getConnection();
$method = $_SERVER['REQUEST_METHOD'];
$data = getJsonInput();

// 1. READ (GET)
if ($method === 'GET') {
    $id = $_GET['id'] ?? null;
    if ($id) {
        $stmt = $pdo->prepare("SELECT * FROM advisories WHERE id = :id");
        $stmt->execute(['id' => $id]);
        $adv = $stmt->fetch();
        if (!$adv) sendJson(['success' => false, 'error' => 'Advisory not found'], 404);
        sendJson(['success' => true, 'data' => $adv]);
    }

    $stmt = $pdo->query("SELECT * FROM advisories ORDER BY created_at DESC LIMIT 50");
    $advisories = $stmt->fetchAll();
    sendJson([
        'success' => true,
        'count' => count($advisories),
        'data' => $advisories
    ]);
}

// 2. CREATE or UPDATE or DELETE (POST)
if ($method === 'POST') {
    $action = $_POST['action'] ?? ($data['action'] ?? 'create');

    // DELETE
    if ($action === 'delete') {
        $id = $_POST['id'] ?? ($data['id'] ?? null);
        if (!$id) sendJson(['success' => false, 'error' => 'Advisory ID required'], 400);
        $stmt = $pdo->prepare("DELETE FROM advisories WHERE id = :id");
        $stmt->execute(['id' => $id]);
        sendJson(['success' => true, 'message' => "Advisory $id deleted successfully"]);
    }

    // UPDATE
    if ($action === 'update') {
        $id = trim($_POST['id'] ?? ($data['id'] ?? ''));
        $title = trim($_POST['title'] ?? ($data['title'] ?? ''));
        $level = strtoupper(trim($_POST['level'] ?? ($data['level'] ?? 'YELLOW')));
        $barangays = is_array($_POST['barangays'] ?? ($data['barangays'] ?? null)) ? implode(', ', $_POST['barangays'] ?? $data['barangays']) : trim($_POST['barangays'] ?? ($data['barangays'] ?? 'City-wide'));
        $message = trim($_POST['message'] ?? ($data['message'] ?? ''));
        $isActive = isset($_POST['is_active']) ? (int)$_POST['is_active'] : (isset($data['is_active']) ? (int)$data['is_active'] : 1);

        if (!$id || !$title) sendJson(['success' => false, 'error' => 'ID and Title are required'], 400);

        $stmt = $pdo->prepare("UPDATE advisories SET title = :title, level = :level, barangays = :barangays, message = :message, is_active = :active WHERE id = :id");
        $stmt->execute(['title' => $title, 'level' => $level, 'barangays' => $barangays, 'message' => $message, 'active' => $isActive, 'id' => $id]);
        sendJson(['success' => true, 'message' => "Advisory $id updated successfully"]);
    }

    // CREATE
    $title = trim($_POST['title'] ?? ($data['title'] ?? ''));
    $level = strtoupper(trim($_POST['level'] ?? ($data['level'] ?? 'YELLOW')));
    $barangays = is_array($_POST['barangays'] ?? ($data['barangays'] ?? null)) ? implode(', ', $_POST['barangays'] ?? $data['barangays']) : trim($_POST['barangays'] ?? ($data['barangays'] ?? 'City-wide'));
    $message = trim($_POST['message'] ?? ($data['message'] ?? ''));
    $issuedBy = trim($_POST['issued_by'] ?? ($data['issued_by'] ?? 'CDRRMO Zamboanga Operations Center'));

    if (empty($title) || empty($message)) {
        sendJson(['success' => false, 'error' => 'Title and message are required.'], 400);
    }

    if (!in_array($level, ['RED', 'ORANGE', 'YELLOW'])) {
        $level = 'YELLOW';
    }

    $id = 'ALT-' . date('Ymd') . '-' . mt_rand(100, 999);

    $stmt = $pdo->prepare("INSERT INTO advisories (id, level, title, barangays, message, issued_by, created_at, is_active) 
                           VALUES (:id, :level, :title, :barangays, :message, :issued_by, NOW(), 1)");
    $stmt->execute([
        'id' => $id,
        'level' => $level,
        'title' => $title,
        'barangays' => $barangays,
        'message' => $message,
        'issued_by' => $issuedBy
    ]);

    sendJson([
        'success' => true,
        'message' => 'Advisory broadcasted successfully.',
        'advisory_id' => $id
    ], 201);
}

// 3. DELETE (HTTP DELETE)
if ($method === 'DELETE') {
    $id = $_GET['id'] ?? ($data['id'] ?? null);
    if (!$id) sendJson(['success' => false, 'error' => 'Advisory ID required'], 400);
    $stmt = $pdo->prepare("DELETE FROM advisories WHERE id = :id");
    $stmt->execute(['id' => $id]);
    sendJson(['success' => true, 'message' => "Advisory $id deleted successfully"]);
}

sendJson(['success' => false, 'error' => 'Method not allowed.'], 405);

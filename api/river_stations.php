<?php
// SafeIkaw REST API: River Gauging Stations Controller
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/response.php';

$pdo = Database::getConnection();
$method = $_SERVER['REQUEST_METHOD'];
$data = getJsonInput();

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT * FROM river_stations ORDER BY id ASC");
    sendJson([
        'success' => true,
        'data' => $stmt->fetchAll()
    ]);
}

if ($method === 'POST') {
    $action = $_POST['action'] ?? ($data['action'] ?? 'update');
    if ($action === 'update') {
        $id = trim($_POST['id'] ?? ($data['id'] ?? ''));
        $level = (float)($_POST['current_level'] ?? ($data['current_level'] ?? 0));
        $trend = trim($_POST['trend'] ?? ($data['trend'] ?? 'Stable'));

        if (!$id) sendJson(['success' => false, 'error' => 'Station ID required'], 400);

        $stmt = $pdo->prepare("UPDATE river_stations SET current_level = :level, trend = :trend, updated_at = NOW() WHERE id = :id");
        $stmt->execute(['level' => $level, 'trend' => $trend, 'id' => $id]);
        sendJson(['success' => true, 'message' => "River station $id updated."]);
    }
}

sendJson(['success' => false, 'error' => 'Method not allowed'], 405);


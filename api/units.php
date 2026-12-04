<?php
// SafeIkaw REST API: Rescue Units CRUD Controller
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/response.php';

$pdo = Database::getConnection();
$method = $_SERVER['REQUEST_METHOD'];
$data = getJsonInput();

// 1. READ (GET)
if ($method === 'GET') {
    $id = $_GET['id'] ?? null;
    if ($id) {
        $stmt = $pdo->prepare("SELECT * FROM rescue_units WHERE id = :id");
        $stmt->execute(['id' => $id]);
        $unit = $stmt->fetch();
        if (!$unit) sendJson(['success' => false, 'error' => 'Rescue unit not found'], 404);
        sendJson(['success' => true, 'data' => $unit]);
    }

    $stmt = $pdo->query("SELECT * FROM rescue_units ORDER BY id ASC");
    sendJson(['success' => true, 'data' => $stmt->fetchAll()]);
}

// 2. CREATE or UPDATE or DELETE (POST)
if ($method === 'POST') {
    $action = $_POST['action'] ?? ($data['action'] ?? 'create');

    // DELETE
    if ($action === 'delete') {
        $id = $_POST['id'] ?? ($data['id'] ?? null);
        if (!$id) sendJson(['success' => false, 'error' => 'Unit ID required'], 400);
        $stmt = $pdo->prepare("DELETE FROM rescue_units WHERE id = :id");
        $stmt->execute(['id' => $id]);
        sendJson(['success' => true, 'message' => "Unit $id deleted successfully"]);
    }

    // UPDATE
    if ($action === 'update') {
        $id = trim($_POST['id'] ?? ($data['id'] ?? ''));
        $name = trim($_POST['name'] ?? ($data['name'] ?? ''));
        $leader = trim($_POST['leader'] ?? ($data['leader'] ?? ''));
        $vehicle = trim($_POST['vehicle'] ?? ($data['vehicle'] ?? ''));
        $sector = trim($_POST['assigned_sector'] ?? ($data['assigned_sector'] ?? ''));
        $status = trim($_POST['status'] ?? ($data['status'] ?? 'Available'));
        $contact = trim($_POST['contact'] ?? ($data['contact'] ?? ''));
        $lat = (float)($_POST['lat'] ?? ($data['lat'] ?? 6.9250));
        $lng = (float)($_POST['lng'] ?? ($data['lng'] ?? 122.0750));

        if (!$id || !$name) sendJson(['success' => false, 'error' => 'ID and Name are required'], 400);

        $stmt = $pdo->prepare("UPDATE rescue_units SET 
            name = :name, leader = :leader, vehicle = :vehicle, assigned_sector = :sector, 
            status = :status, contact = :contact, lat = :lat, lng = :lng 
            WHERE id = :id");
        $stmt->execute([
            'name' => $name, 'leader' => $leader, 'vehicle' => $vehicle, 'sector' => $sector,
            'status' => $status, 'contact' => $contact, 'lat' => $lat, 'lng' => $lng, 'id' => $id
        ]);
        sendJson(['success' => true, 'message' => "Rescue unit $id updated successfully"]);
    }

    // CREATE
    $id = trim($_POST['id'] ?? ($data['id'] ?? ''));
    if (empty($id)) {
        $id = 'SAR-' . (time() % 10000);
    }
    $name = trim($_POST['name'] ?? ($data['name'] ?? ''));
    $leader = trim($_POST['leader'] ?? ($data['leader'] ?? 'Officer In Charge'));
    $vehicle = trim($_POST['vehicle'] ?? ($data['vehicle'] ?? 'Rescue Patrol Vehicle'));
    $sector = trim($_POST['assigned_sector'] ?? ($data['assigned_sector'] ?? 'Central Base'));
    $status = trim($_POST['status'] ?? ($data['status'] ?? 'Available'));
    $contact = trim($_POST['contact'] ?? ($data['contact'] ?? 'VHF Channel 14'));
    $lat = (float)($_POST['lat'] ?? ($data['lat'] ?? 6.9250));
    $lng = (float)($_POST['lng'] ?? ($data['lng'] ?? 122.0750));

    if (!$name) sendJson(['success' => false, 'error' => 'Unit Name is required'], 400);

    $stmt = $pdo->prepare("INSERT INTO rescue_units (id, name, leader, vehicle, assigned_sector, status, contact, lat, lng) 
                           VALUES (:id, :name, :leader, :vehicle, :sector, :status, :contact, :lat, :lng)");
    $stmt->execute([
        'id' => $id, 'name' => $name, 'leader' => $leader, 'vehicle' => $vehicle, 
        'sector' => $sector, 'status' => $status, 'contact' => $contact, 'lat' => $lat, 'lng' => $lng
    ]);
    sendJson(['success' => true, 'message' => "Rescue unit $id created successfully", 'id' => $id], 201);
}

// 3. DELETE (HTTP DELETE)
if ($method === 'DELETE') {
    $id = $_GET['id'] ?? ($data['id'] ?? null);
    if (!$id) sendJson(['success' => false, 'error' => 'Unit ID required'], 400);
    $stmt = $pdo->prepare("DELETE FROM rescue_units WHERE id = :id");
    $stmt->execute(['id' => $id]);
    sendJson(['success' => true, 'message' => "Unit $id deleted successfully"]);
}

sendJson(['success' => false, 'error' => 'Method not allowed'], 405);


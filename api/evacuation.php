<?php
// SafeIkaw REST API: Evacuation Centers CRUD Controller
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/response.php';

$pdo = Database::getConnection();
$method = $_SERVER['REQUEST_METHOD'];
$data = getJsonInput();

// 1. READ (GET)
if ($method === 'GET') {
    $id = $_GET['id'] ?? null;
    if ($id) {
        $stmt = $pdo->prepare("SELECT * FROM evacuation_centers WHERE id = :id");
        $stmt->execute(['id' => $id]);
        $ec = $stmt->fetch();
        if (!$ec) sendJson(['success' => false, 'error' => 'Evacuation center not found'], 404);
        sendJson(['success' => true, 'data' => $ec]);
    }

    $stmt = $pdo->query("SELECT * FROM evacuation_centers ORDER BY name ASC");
    sendJson(['success' => true, 'data' => $stmt->fetchAll()]);
}

// 2. CREATE or UPDATE or DELETE (POST)
if ($method === 'POST') {
    $action = $_POST['action'] ?? ($data['action'] ?? 'create');

    // DELETE
    if ($action === 'delete') {
        $id = $_POST['id'] ?? ($data['id'] ?? null);
        if (!$id) sendJson(['success' => false, 'error' => 'Center ID required'], 400);
        $stmt = $pdo->prepare("DELETE FROM evacuation_centers WHERE id = :id");
        $stmt->execute(['id' => $id]);
        sendJson(['success' => true, 'message' => "Evacuation center $id deleted successfully"]);
    }

    // UPDATE
    if ($action === 'update') {
        $id = trim($_POST['id'] ?? ($data['id'] ?? ''));
        $name = trim($_POST['name'] ?? ($data['name'] ?? ''));
        $barangay = trim($_POST['barangay'] ?? ($data['barangay'] ?? ''));
        $capacity = (int)($_POST['capacity'] ?? ($data['capacity'] ?? 500));
        $occupancy = (int)($_POST['current_occupancy'] ?? ($data['current_occupancy'] ?? 0));
        $status = trim($_POST['status'] ?? ($data['status'] ?? 'Open'));
        $facilities = trim($_POST['facilities'] ?? ($data['facilities'] ?? ''));
        $lat = (float)($_POST['lat'] ?? ($data['lat'] ?? 6.9200));
        $lng = (float)($_POST['lng'] ?? ($data['lng'] ?? 122.0700));

        if (!$id || !$name) sendJson(['success' => false, 'error' => 'ID and Name are required'], 400);

        $stmt = $pdo->prepare("UPDATE evacuation_centers SET 
            name = :name, barangay = :barangay, capacity = :capacity, 
            current_occupancy = :occupancy, status = :status, facilities = :facilities, 
            lat = :lat, lng = :lng WHERE id = :id");
        $stmt->execute([
            'name' => $name, 'barangay' => $barangay, 'capacity' => $capacity,
            'occupancy' => $occupancy, 'status' => $status, 'facilities' => $facilities,
            'lat' => $lat, 'lng' => $lng, 'id' => $id
        ]);
        sendJson(['success' => true, 'message' => "Evacuation center $id updated successfully"]);
    }

    // CREATE
    $id = trim($_POST['id'] ?? ($data['id'] ?? ''));
    if (empty($id)) {
        $id = 'EC-' . (time() % 10000);
    }
    $name = trim($_POST['name'] ?? ($data['name'] ?? ''));
    $barangay = trim($_POST['barangay'] ?? ($data['barangay'] ?? 'Tumaga'));
    $capacity = (int)($_POST['capacity'] ?? ($data['capacity'] ?? 500));
    $occupancy = (int)($_POST['current_occupancy'] ?? ($data['current_occupancy'] ?? 0));
    $status = trim($_POST['status'] ?? ($data['status'] ?? 'Open'));
    $facilities = trim($_POST['facilities'] ?? ($data['facilities'] ?? 'Potable Water, First Aid'));
    $lat = (float)($_POST['lat'] ?? ($data['lat'] ?? 6.9200));
    $lng = (float)($_POST['lng'] ?? ($data['lng'] ?? 122.0700));

    if (!$name) sendJson(['success' => false, 'error' => 'Center Name is required'], 400);

    $stmt = $pdo->prepare("INSERT INTO evacuation_centers (id, name, barangay, capacity, current_occupancy, status, facilities, lat, lng) 
                           VALUES (:id, :name, :barangay, :capacity, :occupancy, :status, :facilities, :lat, :lng)");
    $stmt->execute([
        'id' => $id, 'name' => $name, 'barangay' => $barangay, 'capacity' => $capacity,
        'occupancy' => $occupancy, 'status' => $status, 'facilities' => $facilities, 'lat' => $lat, 'lng' => $lng
    ]);
    sendJson(['success' => true, 'message' => "Evacuation center $id created successfully", 'id' => $id], 201);
}

// 3. DELETE (HTTP DELETE)
if ($method === 'DELETE') {
    $id = $_GET['id'] ?? ($data['id'] ?? null);
    if (!$id) sendJson(['success' => false, 'error' => 'Center ID required'], 400);
    $stmt = $pdo->prepare("DELETE FROM evacuation_centers WHERE id = :id");
    $stmt->execute(['id' => $id]);
    sendJson(['success' => true, 'message' => "Center $id deleted successfully"]);
}

sendJson(['success' => false, 'error' => 'Method not allowed'], 405);


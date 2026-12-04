<?php
// SafeIkaw REST API: Incidents CRUD Controller
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/response.php';

$pdo = Database::getConnection();
$method = $_SERVER['REQUEST_METHOD'];

// Helper to get raw JSON payload
$data = getJsonInput();

// 1. READ (GET)
if ($method === 'GET') {
    $id = $_GET['id'] ?? null;
    $status = $_GET['status'] ?? null;
    $barangay = $_GET['barangay'] ?? null;
    $search = $_GET['search'] ?? null;
    $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 200;

    if ($id) {
        $stmt = $pdo->prepare("SELECT i.*, r.name AS assigned_unit_name, r.contact AS assigned_unit_contact 
                               FROM incidents i 
                               LEFT JOIN rescue_units r ON i.assigned_unit_id = r.id 
                               WHERE i.id = :id");
        $stmt->execute(['id' => $id]);
        $incident = $stmt->fetch();
        if (!$incident) {
            sendJson(['success' => false, 'error' => 'Incident not found'], 404);
        }
        sendJson(['success' => true, 'data' => $incident]);
    }

    $sql = "SELECT i.*, r.name AS assigned_unit_name, r.contact AS assigned_unit_contact 
            FROM incidents i 
            LEFT JOIN rescue_units r ON i.assigned_unit_id = r.id 
            WHERE 1=1";
    $params = [];

    if ($status && in_array(strtolower($status), ['unverified', 'verified', 'dispatched', 'resolved'])) {
        $sql .= " AND LOWER(i.status) = :status";
        $params['status'] = strtolower($status);
    }

    if ($barangay) {
        $sql .= " AND i.barangay = :barangay";
        $params['barangay'] = $barangay;
    }

    if ($search) {
        $sql .= " AND (i.title LIKE :s OR i.address LIKE :s OR i.reporter_name LIKE :s OR i.id LIKE :s)";
        $params['s'] = "%$search%";
    }

    $sql .= " ORDER BY CASE WHEN i.severity = 'Critical' THEN 1 WHEN i.severity = 'High' THEN 2 ELSE 3 END, i.created_at DESC LIMIT :limit";

    $stmt = $pdo->prepare($sql);
    foreach ($params as $k => $v) {
        $stmt->bindValue(":$k", $v);
    }
    $stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
    $stmt->execute();
    $incidents = $stmt->fetchAll();

    sendJson([
        'success' => true,
        'count' => count($incidents),
        'data' => $incidents
    ]);
}

// 2. CREATE (POST)
if ($method === 'POST') {
    $action = $_POST['action'] ?? ($data['action'] ?? 'create');

    // Handle Delete via POST (for older form compatibility)
    if ($action === 'delete') {
        $delId = $_POST['id'] ?? ($data['id'] ?? null);
        if (!$delId) sendJson(['success' => false, 'error' => 'Incident ID required for deletion'], 400);
        $stmt = $pdo->prepare("DELETE FROM incidents WHERE id = :id");
        $stmt->execute(['id' => $delId]);
        sendJson(['success' => true, 'message' => "Incident $delId deleted successfully"]);
    }

    // Handle Update via POST
    if ($action === 'update') {
        $upId = $_POST['id'] ?? ($data['id'] ?? null);
        if (!$upId) sendJson(['success' => false, 'error' => 'Incident ID required for update'], 400);

        $title = trim($_POST['title'] ?? ($data['title'] ?? ''));
        $category = trim($_POST['category'] ?? ($data['category'] ?? 'Flash Flood'));
        $severity = trim($_POST['severity'] ?? ($data['severity'] ?? 'High'));
        $barangay = trim($_POST['barangay'] ?? ($data['barangay'] ?? 'Tumaga'));
        $address = trim($_POST['address'] ?? ($data['address'] ?? ''));
        $status = trim($_POST['status'] ?? ($data['status'] ?? 'Unverified'));
        $stranded = (int)($_POST['stranded_count'] ?? ($data['stranded_count'] ?? 0));
        $water = trim($_POST['water_level'] ?? ($data['water_level'] ?? 'N/A'));
        $notes = trim($_POST['notes'] ?? ($data['notes'] ?? ''));
        $assignedUnit = trim($_POST['assigned_unit_id'] ?? ($data['assigned_unit_id'] ?? null)) ?: null;

        $stmt = $pdo->prepare("UPDATE incidents SET 
            title = :title, 
            category = :category, 
            severity = :severity, 
            barangay = :barangay, 
            address = :address, 
            status = :status, 
            stranded_count = :stranded, 
            water_level = :water, 
            notes = :notes,
            assigned_unit_id = :unit
            WHERE id = :id");
        $stmt->execute([
            'title' => $title,
            'category' => $category,
            'severity' => $severity,
            'barangay' => $barangay,
            'address' => $address,
            'status' => $status,
            'stranded' => $stranded,
            'water' => $water,
            'notes' => $notes,
            'unit' => $assignedUnit,
            'id' => $upId
        ]);

        sendJson(['success' => true, 'message' => "Incident $upId updated successfully"]);
    }

    // Default CREATE
    $title = '';
    $category = 'Flash Flood';
    $severity = 'High';
    $barangay = 'Tumaga';
    $address = '';
    $lat = 6.9250;
    $lng = 122.0750;
    $reporterName = 'Citizen';
    $reporterPhone = '';
    $strandedCount = 0;
    $waterLevel = 'N/A';
    $notes = '';
    $photoPath = null;

    if (!empty($_POST)) {
        $title = trim($_POST['title'] ?? '');
        $category = trim($_POST['category'] ?? 'Flash Flood');
        $severity = trim($_POST['severity'] ?? 'High');
        $barangay = trim($_POST['barangay'] ?? 'Tumaga');
        $address = trim($_POST['address'] ?? '');
        $lat = !empty($_POST['lat']) ? (float)$_POST['lat'] : (6.9250 + (mt_rand(-300, 300) / 10000));
        $lng = !empty($_POST['lng']) ? (float)$_POST['lng'] : (122.0750 + (mt_rand(-300, 300) / 10000));
        $reporterName = trim($_POST['reporter_name'] ?? 'Citizen');
        $reporterPhone = trim($_POST['reporter_phone'] ?? '');
        $strandedCount = (int)($_POST['stranded_count'] ?? 0);
        $waterLevel = trim($_POST['water_level'] ?? 'N/A');
        $notes = trim($_POST['notes'] ?? '');

        if (isset($_FILES['photo']) && $_FILES['photo']['error'] === UPLOAD_ERR_OK) {
            $uploadDir = __DIR__ . '/../uploads/';
            if (!is_dir($uploadDir)) mkdir($uploadDir, 0755, true);
            $ext = strtolower(pathinfo($_FILES['photo']['name'], PATHINFO_EXTENSION));
            if (in_array($ext, ['jpg', 'jpeg', 'png', 'webp'])) {
                $filename = 'evidence_' . time() . '_' . mt_rand(1000, 9999) . '.' . $ext;
                if (move_uploaded_file($_FILES['photo']['tmp_name'], $uploadDir . $filename)) {
                    $photoPath = 'uploads/' . $filename;
                }
            }
        }
    } else {
        $title = trim($data['title'] ?? '');
        $category = trim($data['category'] ?? 'Flash Flood');
        $severity = trim($data['severity'] ?? 'High');
        $barangay = trim($data['barangay'] ?? 'Tumaga');
        $address = trim($data['address'] ?? '');
        $lat = !empty($data['lat']) ? (float)$data['lat'] : (6.9250 + (mt_rand(-300, 300) / 10000));
        $lng = !empty($data['lng']) ? (float)$data['lng'] : (122.0750 + (mt_rand(-300, 300) / 10000));
        $reporterName = trim($data['reporter_name'] ?? 'Citizen');
        $reporterPhone = trim($data['reporter_phone'] ?? '');
        $strandedCount = (int)($data['stranded_count'] ?? 0);
        $waterLevel = trim($data['water_level'] ?? 'N/A');
        $notes = trim($data['notes'] ?? '');
    }

    if (empty($title) || empty($address)) {
        sendJson(['success' => false, 'error' => 'Title and address are required.'], 400);
    }

    $idPrefix = ($severity === 'Critical' && str_contains($title, 'SOS')) ? 'SOS' : 'INC';
    $id = $idPrefix . '-' . date('Ymd') . '-' . mt_rand(1000, 9999);

    $sql = "INSERT INTO incidents 
            (id, category, severity, title, barangay, address, lat, lng, reporter_name, reporter_phone, stranded_count, water_level, notes, photo_path, status, created_at)
            VALUES
            (:id, :category, :severity, :title, :barangay, :address, :lat, :lng, :reporter_name, :reporter_phone, :stranded_count, :water_level, :notes, :photo_path, 'Unverified', NOW())";

    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        'id' => $id,
        'category' => $category,
        'severity' => $severity,
        'title' => $title,
        'barangay' => $barangay,
        'address' => $address,
        'lat' => $lat,
        'lng' => $lng,
        'reporter_name' => $reporterName ?: 'Anonymous Resident',
        'reporter_phone' => $reporterPhone ?: '0900-000-0000',
        'stranded_count' => $strandedCount,
        'water_level' => $waterLevel,
        'notes' => $notes,
        'photo_path' => $photoPath
    ]);

    sendJson([
        'success' => true,
        'message' => 'Emergency report submitted successfully.',
        'incident_id' => $id
    ], 201);
}

// 3. DELETE (DELETE HTTP Method)
if ($method === 'DELETE') {
    $delId = $_GET['id'] ?? ($data['id'] ?? null);
    if (!$delId) sendJson(['success' => false, 'error' => 'Incident ID required'], 400);
    $stmt = $pdo->prepare("DELETE FROM incidents WHERE id = :id");
    $stmt->execute(['id' => $delId]);
    sendJson(['success' => true, 'message' => "Incident $delId deleted successfully"]);
}

sendJson(['success' => false, 'error' => 'Method not allowed.'], 405);

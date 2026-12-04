<?php
// SafeIkaw REST API: Evacuation Centers & Rescue Units Controller
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/response.php';

$pdo = Database::getConnection();
$resource = $_GET['resource'] ?? 'all';

$result = [];

if ($resource === 'evacuation' || $resource === 'all') {
    $stmtEvac = $pdo->query("SELECT * FROM evacuation_centers ORDER BY name ASC");
    $result['evacuation_centers'] = $stmtEvac->fetchAll();
}

if ($resource === 'units' || $resource === 'all') {
    $stmtUnits = $pdo->query("SELECT * FROM rescue_units ORDER BY id ASC");
    $result['rescue_units'] = $stmtUnits->fetchAll();
}

if ($resource === 'barangays' || $resource === 'all') {
    $stmtBarangays = $pdo->query("SELECT * FROM barangays ORDER BY name ASC");
    $result['barangays'] = $stmtBarangays->fetchAll();
}

sendJson([
    'success' => true,
    'data' => $result
]);


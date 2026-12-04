<?php
// SafeIkaw REST API: Incident Status and Unit Dispatch Controller
require_once __DIR__ . '/../includes/db.php';
require_once __DIR__ . '/../includes/response.php';

$pdo = Database::getConnection();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendJson(['success' => false, 'error' => 'Method not allowed.'], 405);
}

$data = getJsonInput();
$action = $data['action'] ?? '';
$incidentId = trim($data['incident_id'] ?? '');

if (empty($incidentId) || empty($action)) {
    sendJson(['success' => false, 'error' => 'incident_id and action are required.'], 400);
}

// 1. Verify Incident
if ($action === 'verify') {
    $stmt = $pdo->prepare("UPDATE incidents SET status = 'Verified' WHERE id = :id");
    $stmt->execute(['id' => $incidentId]);
    sendJson(['success' => true, 'message' => "Incident $incidentId marked as Verified."]);
}

// 2. Dispatch Unit
if ($action === 'dispatch') {
    $unitId = trim($data['unit_id'] ?? '');
    if (empty($unitId)) {
        sendJson(['success' => false, 'error' => 'unit_id is required for dispatch.'], 400);
    }

    $pdo->beginTransaction();
    try {
        // Fetch incident barangay
        $stmtInc = $pdo->prepare("SELECT barangay FROM incidents WHERE id = :id FOR UPDATE");
        $stmtInc->execute(['id' => $incidentId]);
        $inc = $stmtInc->fetch();
        if (!$inc) {
            $pdo->rollBack();
            sendJson(['success' => false, 'error' => 'Incident not found.'], 404);
        }

        // Update incident
        $stmtUpdateInc = $pdo->prepare("UPDATE incidents SET status = 'Dispatched', assigned_unit_id = :unit_id WHERE id = :id");
        $stmtUpdateInc->execute(['unit_id' => $unitId, 'id' => $incidentId]);

        // Update rescue unit status
        $stmtUnit = $pdo->prepare("UPDATE rescue_units SET status = 'Dispatched', assigned_sector = :sector WHERE id = :unit_id");
        $stmtUnit->execute([
            'sector' => $inc['barangay'] . ' Sector (' . $incidentId . ')',
            'unit_id' => $unitId
        ]);

        $pdo->commit();
        sendJson(['success' => true, 'message' => "Unit $unitId dispatched to incident $incidentId."]);
    } catch (Exception $e) {
        $pdo->rollBack();
        sendJson(['success' => false, 'error' => 'Dispatch failed: ' . $e->getMessage()], 500);
    }
}

// 3. Resolve Incident
if ($action === 'resolve') {
    $pdo->beginTransaction();
    try {
        $stmtFind = $pdo->prepare("SELECT assigned_unit_id FROM incidents WHERE id = :id FOR UPDATE");
        $stmtFind->execute(['id' => $incidentId]);
        $inc = $stmtFind->fetch();

        // Mark incident resolved
        $stmtResolve = $pdo->prepare("UPDATE incidents SET status = 'Resolved' WHERE id = :id");
        $stmtResolve->execute(['id' => $incidentId]);

        // Free up assigned unit if any
        if (!empty($inc['assigned_unit_id'])) {
            $stmtFreeUnit = $pdo->prepare("UPDATE rescue_units SET status = 'Available', assigned_sector = 'Base Station / Standby' WHERE id = :unit_id");
            $stmtFreeUnit->execute(['unit_id' => $inc['assigned_unit_id']]);
        }

        $pdo->commit();
        sendJson(['success' => true, 'message' => "Incident $incidentId resolved. Unit reset to Available."]);
    } catch (Exception $e) {
        $pdo->rollBack();
        sendJson(['success' => false, 'error' => 'Resolve failed: ' . $e->getMessage()], 500);
    }
}

sendJson(['success' => false, 'error' => 'Unknown action.'], 400);


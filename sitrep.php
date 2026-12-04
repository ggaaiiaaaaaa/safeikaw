<?php
// SafeIkaw Situation Report (SitRep) HTML Generator
require_once __DIR__ . '/includes/db.php';

$pdo = Database::getConnection();

// Fetch summary metrics
$stmtInc = $pdo->query("SELECT status, severity, COUNT(*) as cnt FROM incidents GROUP BY status, severity");
$incSummary = $stmtInc->fetchAll();

$totalIncidents = $pdo->query("SELECT COUNT(*) FROM incidents")->fetchColumn();
$criticalIncidents = $pdo->query("SELECT COUNT(*) FROM incidents WHERE severity = 'Critical'")->fetchColumn();
$dispatchedIncidents = $pdo->query("SELECT COUNT(*) FROM incidents WHERE status = 'Dispatched'")->fetchColumn();
$resolvedIncidents = $pdo->query("SELECT COUNT(*) FROM incidents WHERE status = 'Resolved'")->fetchColumn();
$totalStranded = $pdo->query("SELECT SUM(stranded_count) FROM incidents")->fetchColumn() ?: 0;

$totalEvacuees = $pdo->query("SELECT SUM(current_occupancy) FROM evacuation_centers")->fetchColumn() ?: 0;
$totalShelterCapacity = $pdo->query("SELECT SUM(capacity) FROM evacuation_centers")->fetchColumn() ?: 0;

$stmtActiveUnits = $pdo->query("SELECT * FROM rescue_units WHERE status IN ('Dispatched', 'On Scene')");
$deployedUnits = $stmtActiveUnits->fetchAll();

$stmtRivers = $pdo->query("SELECT * FROM river_stations");
$rivers = $stmtRivers->fetchAll();

$stmtRecent = $pdo->query("SELECT * FROM incidents ORDER BY created_at DESC LIMIT 15");
$recentIncidents = $stmtRecent->fetchAll();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>SITREP - CDRRMO Zamboanga Operations Center</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            color: #111;
            margin: 40px auto;
            max-width: 900px;
            font-size: 12px;
            line-height: 1.4;
        }
        .header {
            text-align: center;
            border-bottom: 2px solid #000;
            padding-bottom: 12px;
            margin-bottom: 16px;
        }
        .header h1 { font-size: 16px; margin: 0; text-transform: uppercase; }
        .header h2 { font-size: 13px; margin: 4px 0; font-weight: normal; }
        .header h3 { font-size: 14px; margin: 6px 0; text-transform: uppercase; font-weight: bold; }
        .section-title {
            background-color: #222;
            color: #fff;
            padding: 4px 8px;
            font-size: 11px;
            font-weight: bold;
            text-transform: uppercase;
            margin-top: 16px;
            margin-bottom: 8px;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 12px;
        }
        th, td {
            border: 1px solid #ccc;
            padding: 6px 8px;
            text-align: left;
        }
        th {
            background-color: #f2f2f2;
            font-weight: bold;
            font-size: 11px;
            text-transform: uppercase;
        }
        .text-center { text-align: center; }
        .text-right { text-align: right; }
        .metric-box {
            display: inline-block;
            width: 23%;
            border: 1px solid #aaa;
            padding: 8px;
            margin-right: 1.5%;
            margin-bottom: 10px;
            vertical-align: top;
            box-sizing: border-box;
        }
        .metric-title { font-size: 10px; color: #555; text-transform: uppercase; font-weight: bold; }
        .metric-val { font-size: 18px; font-weight: bold; margin-top: 4px; }
        @media print {
            body { margin: 0; }
            .no-print { display: none; }
        }
    </style>
</head>
<body>

    <div class="no-print" style="margin-bottom: 20px; text-align: right;">
        <button onclick="window.print()" style="padding: 8px 16px; background: #0044cc; color: #fff; border: none; font-weight: bold; cursor: pointer; border-radius: 4px;">
            Print / Save as PDF
        </button>
    </div>

    <div class="header">
        <h1>Republic of the Philippines &bull; City Government of Zamboanga</h1>
        <h2>City Disaster Risk Reduction and Management Office (CDRRMO)</h2>
        <h3>Disaster Operations Situation Report (SitRep)</h3>
        <div>Generated on: <strong><?= date('F j, Y - H:i:s') ?> PST</strong> &bull; Incident Command Post, Pettit Barracks</div>
    </div>

    <div class="section-title">1. Operational Summary Overview</div>
    <div style="margin-top: 8px;">
        <div class="metric-box">
            <div class="metric-title">Total Logged Incidents</div>
            <div class="metric-val"><?= $totalIncidents ?></div>
        </div>
        <div class="metric-box">
            <div class="metric-title">Critical / Trapped</div>
            <div class="metric-val" style="color: #b00;"><?= $criticalIncidents ?></div>
        </div>
        <div class="metric-box">
            <div class="metric-title">Sheltered Evacuees</div>
            <div class="metric-val"><?= number_format($totalEvacuees) ?> / <?= number_format($totalShelterCapacity) ?></div>
        </div>
        <div class="metric-box" style="margin-right: 0;">
            <div class="metric-title">Total Stranded Pax</div>
            <div class="metric-val"><?= number_format($totalStranded) ?></div>
        </div>
    </div>

    <div class="section-title">2. River Basins & Gauging Station Status</div>
    <table>
        <thead>
            <tr>
                <th>Station Name</th>
                <th>Basin</th>
                <th>Current Level</th>
                <th>Alert Level</th>
                <th>Critical Level</th>
                <th>Trend</th>
                <th>Risk Assessment</th>
            </tr>
        </thead>
        <tbody>
            <?php foreach ($rivers as $r): ?>
                <?php 
                    $isCrit = $r['current_level'] >= $r['critical_level'];
                    $isAlert = $r['current_level'] >= $r['alert_level'];
                ?>
                <tr>
                    <td><strong><?= htmlspecialchars($r['name']) ?></strong></td>
                    <td><?= htmlspecialchars($r['river_basin']) ?></td>
                    <td><strong><?= number_format($r['current_level'], 2) ?> m</strong></td>
                    <td><?= number_format($r['alert_level'], 2) ?> m</td>
                    <td><?= number_format($r['critical_level'], 2) ?> m</td>
                    <td><?= htmlspecialchars($r['trend']) ?></td>
                    <td style="font-weight: bold; color: <?= $isCrit ? '#b00' : ($isAlert ? '#b60' : '#080') ?>">
                        <?= $isCrit ? 'CRITICAL (OVERFLOW)' : ($isAlert ? 'ALERT (RISING)' : 'NORMAL') ?>
                    </td>
                </tr>
            <?php endforeach; ?>
        </tbody>
    </table>

    <div class="section-title">3. Deployed Search and Rescue Assets</div>
    <table>
        <thead>
            <tr>
                <th>Team ID</th>
                <th>Unit / Vessel Name</th>
                <th>Officer in Charge</th>
                <th>Vehicle Asset</th>
                <th>Assigned Sector</th>
                <th>Radio Channel</th>
            </tr>
        </thead>
        <tbody>
            <?php if (empty($deployedUnits)): ?>
                <tr><td colspan="6" class="text-center">No units currently dispatched. All standby at base.</td></tr>
            <?php else: ?>
                <?php foreach ($deployedUnits as $u): ?>
                    <tr>
                        <td><strong><?= htmlspecialchars($u['id']) ?></strong></td>
                        <td><?= htmlspecialchars($u['name']) ?></td>
                        <td><?= htmlspecialchars($u['leader']) ?></td>
                        <td><?= htmlspecialchars($u['vehicle']) ?></td>
                        <td><?= htmlspecialchars($u['assigned_sector']) ?></td>
                        <td><?= htmlspecialchars($u['contact']) ?></td>
                    </tr>
                <?php endforeach; ?>
            <?php endif; ?>
        </tbody>
    </table>

    <div class="section-title">4. Recent Incident Reports & Casualty/Stranded Log</div>
    <table>
        <thead>
            <tr>
                <th>Ref ID</th>
                <th>Category</th>
                <th>Severity</th>
                <th>Barangay & Address</th>
                <th>Stranded</th>
                <th>Status</th>
                <th>Time Logged</th>
            </tr>
        </thead>
        <tbody>
            <?php foreach ($recentIncidents as $inc): ?>
                <tr>
                    <td><?= htmlspecialchars($inc['id']) ?></td>
                    <td><?= htmlspecialchars($inc['category']) ?></td>
                    <td style="font-weight: bold; color: <?= $inc['severity'] === 'Critical' ? '#b00' : '#000' ?>"><?= htmlspecialchars($inc['severity']) ?></td>
                    <td><?= htmlspecialchars($inc['barangay']) ?> - <?= htmlspecialchars($inc['address']) ?></td>
                    <td class="text-center"><?= (int)$inc['stranded_count'] > 0 ? (int)$inc['stranded_count'] : '-' ?></td>
                    <td><?= htmlspecialchars($inc['status']) ?></td>
                    <td><?= htmlspecialchars($inc['created_at']) ?></td>
                </tr>
            <?php endforeach; ?>
        </tbody>
    </table>

    <div style="margin-top: 40px; display: flex; justify-content: space-between;">
        <div style="text-align: center; width: 45%;">
            <div>Prepared by:</div>
            <div style="margin-top: 40px; border-bottom: 1px solid #000; font-weight: bold;">DUTY OPERATIONS OFFICER</div>
            <div>CDRRMO Dispatch & Triage Desk</div>
        </div>
        <div style="text-align: center; width: 45%;">
            <div>Certified Official:</div>
            <div style="margin-top: 40px; border-bottom: 1px solid #000; font-weight: bold;">DR. ELMEIR APOLINARIO, Ph.D.</div>
            <div>City Disaster Risk Reduction & Management Officer</div>
        </div>
    </div>

</body>
</html>


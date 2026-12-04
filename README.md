# SafeIkaw: Disaster Telemetry & Rescue Command System
**Architecture, Database, and Operational Documentation**  
*Western Mindanao State University (WMSU) &bull; City Disaster Risk Reduction and Management Office (CDRRMO) Zamboanga City Pilot*

---

## 1. Directory Structure

The project has been organized into a modular, production-ready full-stack architecture:

```
c:\xampp\htdocs\safeikaw\
├── api/                       # RESTful backend API endpoints
│   ├── incidents.php          # GET list, POST new incident reports & photo uploads
│   ├── update_incident.php    # POST dispatch workflows (verify, dispatch, resolve)
│   ├── advisories.php         # GET active advisories, POST emergency broadcasts
│   └── resources.php          # GET evacuation centers, rescue units, barangays
├── assets/
│   ├── css/
│   │   └── app.css            # Clean, high-contrast, government-style CSS
│   └── js/
│       └── api-client.js      # Unified front-end fetch API client
├── database/
│   └── schema.sql             # MySQL schema with tables, indexes, and seed data
├── includes/
│   ├── db.php                 # Centralized PDO MySQL connection singleton
│   └── response.php           # JSON response and request body utilities
├── uploads/                   # Uploaded citizen evidence photos
├── index.html                 # CDRRMO Command & CAD Dispatch Operations Center
├── mobile.html                # Citizen Mobile Web Application (SOS, Report, Feed)
├── index.php                  # XAMPP Apache entry point
└── README.md                  # Project documentation
```

---

## 2. SQL Database Integration (`safeikaw_db`)

The platform connects to MySQL via PHP PDO (`includes/db.php`) using prepared statements:

* **`incidents`**: Stores citizen disaster reports, SOS beacons, severity tags, geolocation, water levels, stranded victim counts, evidence photo paths, and workflow states (`Unverified`, `Verified`, `Dispatched`, `Resolved`).
* **`rescue_units`**: Tracks Search & Rescue (SAR) assets (boats, ambulances, rescue trucks), sector assignments, team leaders, and availability (`Available`, `Dispatched`, `On Scene`, `Standby`).
* **`advisories`**: Official DRRM emergency bulletins with severity ratings (`RED`, `ORANGE`, `YELLOW`), affected barangays, and timestamping.
* **`evacuation_centers`**: Designated Zamboanga City shelters with live capacity, occupancy meters, and on-site facilities.
* **`barangays`**: Directory of Zamboanga City barangays and DRRM committee contacts.

---

## 3. Dedicated Interfaces

### Citizen Mobile Web App (`mobile.html`)
* Styled as a clean, responsive mobile web utility.
* **Home / SOS**: Emergency hotline dialing and 1-tap **Send Emergency SOS Beacon** that logs directly to MySQL with live GPS coordinates.
* **Report**: Structured reporting form with photo upload saving to server storage (`uploads/`).
* **Shelters**: Real-time occupancy status directly from MySQL.
* **Advisories**: Live broadcast advisories issued by the command desk.
* **Status**: Live incident tracker showing review, verification, and dispatched response teams.

### CDRRMO Operations Center (`index.html`)
* Tactical Computer-Aided Dispatch (CAD) console.
* Real-time KPI statistics pulled from the database.
* Leaflet GIS map with color-coded incident, shelter, and SAR unit coordinates.
* Actionable triage workflow table (`Verify`, `Dispatch Unit`, `Resolve`).
* Advisory broadcaster pushing alerts to all citizen devices.

---

## 4. How to Run & Test

1. Ensure Apache and MySQL are running in XAMPP.
2. The database `safeikaw_db` has been imported and initialized.
3. Access the interfaces:
   * **CDRRMO Command Center:** [http://localhost/safeikaw/](http://localhost/safeikaw/)
   * **Citizen Mobile App:** [http://localhost/safeikaw/mobile.html](http://localhost/safeikaw/mobile.html)

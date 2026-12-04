/**
 * SafeIkaw Front-End API Client with Full CRUD Support
 * Connected to PHP PDO & MySQL Backend
 */
const SafeIkawAPI = {
  baseUrl: 'api/',

  // --- INCIDENTS CRUD ---
  async getIncidents(status = null, barangay = null, search = null) {
    const params = new URLSearchParams();
    if (status) params.append('status', status);
    if (barangay) params.append('barangay', barangay);
    if (search) params.append('search', search);
    const res = await fetch(`${this.baseUrl}incidents.php?${params.toString()}`);
    return await res.json();
  },

  async getIncident(id) {
    const res = await fetch(`${this.baseUrl}incidents.php?id=${encodeURIComponent(id)}`);
    return await res.json();
  },

  async createIncident(formDataOrJson) {
    let options = { method: 'POST' };
    if (formDataOrJson instanceof FormData) {
      options.body = formDataOrJson;
    } else {
      options.headers = { 'Content-Type': 'application/json' };
      options.body = JSON.stringify(formDataOrJson);
    }
    const res = await fetch(`${this.baseUrl}incidents.php`, options);
    return await res.json();
  },

  async updateIncidentData(incidentData) {
    const payload = { action: 'update', ...incidentData };
    const res = await fetch(`${this.baseUrl}incidents.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return await res.json();
  },

  async deleteIncident(id) {
    const res = await fetch(`${this.baseUrl}incidents.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'delete', id })
    });
    return await res.json();
  },

  async updateIncidentStatus(action, incidentId, unitId = null) {
    const res = await fetch(`${this.baseUrl}update_incident.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, incident_id: incidentId, unit_id: unitId })
    });
    return await res.json();
  },

  // --- RESCUE UNITS CRUD ---
  async getUnits() {
    const res = await fetch(`${this.baseUrl}units.php`);
    return await res.json();
  },

  async saveUnit(unitData) {
    const res = await fetch(`${this.baseUrl}units.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(unitData)
    });
    return await res.json();
  },

  async deleteUnit(id) {
    const res = await fetch(`${this.baseUrl}units.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'delete', id })
    });
    return await res.json();
  },

  // --- EVACUATION CENTERS CRUD ---
  async getEvacuationCenters() {
    const res = await fetch(`${this.baseUrl}evacuation.php`);
    return await res.json();
  },

  async saveEvacuationCenter(centerData) {
    const res = await fetch(`${this.baseUrl}evacuation.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(centerData)
    });
    return await res.json();
  },

  async deleteEvacuationCenter(id) {
    const res = await fetch(`${this.baseUrl}evacuation.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'delete', id })
    });
    return await res.json();
  },

  // --- ADVISORIES CRUD ---
  async getAdvisories() {
    const res = await fetch(`${this.baseUrl}advisories.php`);
    return await res.json();
  },

  async broadcastAdvisory(advisoryData) {
    const res = await fetch(`${this.baseUrl}advisories.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(advisoryData)
    });
    return await res.json();
  },

  async deleteAdvisory(id) {
    const res = await fetch(`${this.baseUrl}advisories.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'delete', id })
    });
    return await res.json();
  },

  // --- RIVER GAUGING STATIONS ---
  async getRiverStations() {
    const res = await fetch(`${this.baseUrl}river_stations.php`);
    return await res.json();
  },

  // --- GENERAL RESOURCES ---
  async getResources(resource = 'all') {
    const res = await fetch(`${this.baseUrl}resources.php?resource=${resource}`);
    return await res.json();
  }
};

-- SafeIkaw Database Schema
-- Western Mindanao State University x CDRRMO Zamboanga City Pilot

CREATE DATABASE IF NOT EXISTS `safeikaw_db` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `safeikaw_db`;

-- 1. Barangays Table
CREATE TABLE IF NOT EXISTS `barangays` (
    `id` INT AUTO_INCREMENT PRIMARY KEY,
    `name` VARCHAR(100) NOT NULL UNIQUE,
    `district` VARCHAR(50) DEFAULT 'District 1',
    `contact_person` VARCHAR(100) NULL,
    `contact_phone` VARCHAR(30) NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. Evacuation Centers Table
CREATE TABLE IF NOT EXISTS `evacuation_centers` (
    `id` VARCHAR(20) PRIMARY KEY,
    `name` VARCHAR(150) NOT NULL,
    `barangay` VARCHAR(100) NOT NULL,
    `capacity` INT NOT NULL DEFAULT 500,
    `current_occupancy` INT NOT NULL DEFAULT 0,
    `status` ENUM('Open', 'Near Capacity', 'Full', 'Closed') NOT NULL DEFAULT 'Open',
    `lat` DECIMAL(10, 7) NOT NULL,
    `lng` DECIMAL(10, 7) NOT NULL,
    `facilities` TEXT NULL,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. Rescue Units Table
CREATE TABLE IF NOT EXISTS `rescue_units` (
    `id` VARCHAR(20) PRIMARY KEY,
    `name` VARCHAR(150) NOT NULL,
    `leader` VARCHAR(100) NOT NULL,
    `vehicle` VARCHAR(100) NOT NULL,
    `assigned_sector` VARCHAR(150) NOT NULL,
    `status` ENUM('Available', 'Dispatched', 'On Scene', 'Standby') NOT NULL DEFAULT 'Available',
    `contact` VARCHAR(100) NOT NULL,
    `lat` DECIMAL(10, 7) NOT NULL,
    `lng` DECIMAL(10, 7) NOT NULL,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. Public DRRM Advisories Table
CREATE TABLE IF NOT EXISTS `advisories` (
    `id` VARCHAR(30) PRIMARY KEY,
    `level` ENUM('RED', 'ORANGE', 'YELLOW') NOT NULL DEFAULT 'YELLOW',
    `title` VARCHAR(200) NOT NULL,
    `barangays` TEXT NOT NULL,
    `message` TEXT NOT NULL,
    `issued_by` VARCHAR(150) NOT NULL DEFAULT 'CDRRMO Zamboanga Operations Center',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `is_active` TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. Incidents / Disaster Reports Table
CREATE TABLE IF NOT EXISTS `incidents` (
    `id` VARCHAR(30) PRIMARY KEY,
    `category` VARCHAR(60) NOT NULL,
    `severity` ENUM('Critical', 'High', 'Medium', 'Low') NOT NULL DEFAULT 'High',
    `title` VARCHAR(255) NOT NULL,
    `barangay` VARCHAR(100) NOT NULL,
    `address` VARCHAR(255) NOT NULL,
    `lat` DECIMAL(10, 7) NOT NULL,
    `lng` DECIMAL(10, 7) NOT NULL,
    `reporter_name` VARCHAR(120) DEFAULT 'Citizen',
    `reporter_phone` VARCHAR(40) NOT NULL,
    `stranded_count` INT NOT NULL DEFAULT 0,
    `water_level` VARCHAR(80) DEFAULT 'N/A',
    `notes` TEXT NULL,
    `photo_path` VARCHAR(255) NULL,
    `status` ENUM('Unverified', 'Verified', 'Dispatched', 'Resolved') NOT NULL DEFAULT 'Unverified',
    `assigned_unit_id` VARCHAR(20) NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX `idx_status` (`status`),
    INDEX `idx_barangay` (`barangay`),
    INDEX `idx_severity` (`severity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Initial Seed Data
INSERT IGNORE INTO `barangays` (`name`, `district`) VALUES
('Tumaga', 'District 2'),
('Tetuan', 'District 2'),
('Sta. Maria', 'District 1'),
('Pasonanca', 'District 2'),
('San Roque', 'District 1'),
('Ayala', 'District 1'),
('Vitali', 'District 2'),
('Baliwasan', 'District 1'),
('Guiwan', 'District 2'),
('Putik', 'District 2'),
('Cawit', 'District 1'),
('Culianan', 'District 2'),
('Curuan', 'District 2'),
('Labuan', 'District 1'),
('Divisoria', 'District 2');

INSERT IGNORE INTO `evacuation_centers` (`id`, `name`, `barangay`, `capacity`, `current_occupancy`, `status`, `lat`, `lng`, `facilities`) VALUES
('EC-01', 'Joaquin F. Enriquez Memorial Sports Complex', 'Baliwasan', 2500, 840, 'Open', 6.9152000, 122.0620000, 'Medical Tent, Potable Water, Hot Meals, Power Backup'),
('EC-02', 'WMSU Gymnasium (Western Mindanao State University)', 'Sta. Maria', 1200, 610, 'Open', 6.9189000, 122.0664000, 'First Aid Station, Charging Hub, Sanitation Kits'),
('EC-03', 'Tumaga Elementary School Evacuation Hub', 'Tumaga', 800, 730, 'Near Capacity', 6.9385000, 122.0782000, 'Relief Goods Storage, Community Kitchen'),
('EC-04', 'Vitali Central School Covered Court', 'Vitali', 600, 120, 'Open', 7.2185000, 122.2850000, 'Emergency Water Depot, VHF Radio Station');

INSERT IGNORE INTO `rescue_units` (`id`, `name`, `leader`, `vehicle`, `assigned_sector`, `status`, `contact`, `lat`, `lng`) VALUES
('SAR-1', 'SAR Team Alpha (Swiftwater)', 'Capt. R. Mendoza', 'Inflatable Rescue Boat #4', 'Tumaga River Basin', 'On Scene', 'VHF Channel 14 / 0917-888-1234', 6.9412000, 122.0795000),
('SAR-2', 'SAR Team Bravo (Urban Search)', 'Lt. E. Santos', 'Heavy Rescue Truck 02', 'Tetuan Highway', 'Dispatched', 'VHF Channel 14 / 0917-888-2345', 6.9248000, 122.0880000),
('SAR-3', 'ZCDRRMO Medical Evac Unit 1', 'Dr. K. Alawi', 'Type II Ambulance 07', 'Baliwasan Sports Complex', 'Available', 'VHF Channel 16 / 0917-888-3456', 6.9160000, 122.0630000),
('SAR-4', 'BDRRMC Volunteer Flotilla', 'Kagawad M. Tan', '3x Motorized Outrigger', 'Ayala Coastal', 'Available', 'VHF Channel 12 / 0917-888-4567', 6.9580000, 121.9560000);

INSERT IGNORE INTO `advisories` (`id`, `level`, `title`, `barangays`, `message`, `issued_by`, `created_at`, `is_active`) VALUES
('ALT-901', 'RED', 'MANDATORY EVACUATION: Tumaga River Catchment', 'Tumaga, Tetuan, Guiwan', 'Water level has exceeded Critical Threshold 4.2m at Tumaga Gauging Station. Flash flooding imminent. Proceed to nearest designated evacuation centers immediately.', 'CDRRMO Zamboanga Operations Center', NOW(), 1),
('ALT-902', 'ORANGE', 'High Flood & River Overflow Warning', 'Sta. Maria, San Roque', 'Heavy rainfall advisory (PAGASA Doppler radar). All low-lying households must prepare emergency grab bags and monitor barangay sirens.', 'City DRRMC Advisory', NOW() - INTERVAL 45 MINUTE, 1);

INSERT IGNORE INTO `incidents` (`id`, `category`, `severity`, `title`, `barangay`, `address`, `lat`, `lng`, `reporter_name`, `reporter_phone`, `stranded_count`, `water_level`, `notes`, `status`, `assigned_unit_id`, `created_at`) VALUES
('INC-2026-081', 'Flash Flood', 'Critical', 'Tumaga Riverbank Overflow - 6 Families Stranded', 'Tumaga', 'Zone 4, Near Tumaga River Bridge', 6.9398000, 122.0775000, 'Maricar Alvarez', '0917-543-9021', 18, 'Chest Deep (1.4m)', 'Water rising rapidly due to mountain runoff. Need rubber boat urgently.', 'Dispatched', 'SAR-1', NOW() - INTERVAL 12 MINUTE),
('INC-2026-082', 'Cut-off Road', 'High', 'Debris & Fallen Electric Post Blocking Highway', 'Tetuan', 'Don Alfaro St. corner Veterans Ave.', 6.9245000, 122.0862000, 'Joven Dela Cruz', '0928-112-4490', 0, 'Knee Deep (0.4m)', 'Live wire submerged in water. Road impassable to light vehicles.', 'Verified', NULL, NOW() - INTERVAL 24 MINUTE),
('INC-2026-083', 'Landslide Risk', 'High', 'Mudslide Encroachment near Residential Ridge', 'Pasonanca', 'Upper Pasonanca, Nursery Road', 6.9530000, 122.0740000, 'Barangay Tanod Felix', '0939-994-3312', 4, 'Soil Saturation', 'Slope slippage spotted after continuous downpour. Pre-emptive evacuation recommended.', 'Unverified', NULL, NOW() - INTERVAL 38 MINUTE),
('INC-2026-084', 'Trapped Individuals', 'Critical', 'Elderly Couple Stranded on 2nd Floor Roof', 'Sta. Maria', 'Gov. Ramos Ave., Subdiv. 2', 6.9260000, 122.0690000, 'Ana Marie S.', '0908-765-4321', 2, 'Head Level (1.8m)', 'One senior citizen has limited mobility and insulin dependency. Need immediate evacuation.', 'Unverified', NULL, NOW() - INTERVAL 4 MINUTE);


-- CATRENT MySQL Database Schema DDL & Seed Data
-- Database Engine: MySQL 8.x

CREATE DATABASE IF NOT EXISTS catrent_db;
USE catrent_db;

-- 1. Roles Table
CREATE TABLE IF NOT EXISTS roles (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE
);

-- 2. Users Table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    phone VARCHAR(20),
    is_enabled BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- User Roles Junction Table
CREATE TABLE IF NOT EXISTS user_roles (
    user_id BIGINT NOT NULL,
    role_id BIGINT NOT NULL,
    PRIMARY KEY (user_id, role_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE
);

-- 3. Customers Table
CREATE TABLE IF NOT EXISTS customers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNIQUE NOT NULL,
    company_name VARCHAR(200),
    tax_id VARCHAR(50),
    address TEXT,
    contact_person VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 4. Dealers Table
CREATE TABLE IF NOT EXISTS dealers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNIQUE NOT NULL,
    dealer_code VARCHAR(50) NOT NULL UNIQUE,
    dealership_name VARCHAR(200) NOT NULL,
    region VARCHAR(100),
    latitude DOUBLE,
    longitude DOUBLE,
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 5. Sites Table
CREATE TABLE IF NOT EXISTS sites (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_id BIGINT NOT NULL,
    site_name VARCHAR(150) NOT NULL,
    location_address TEXT,
    latitude DOUBLE,
    longitude DOUBLE,
    status VARCHAR(50) DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
);

-- 6. Equipment Types Table
CREATE TABLE IF NOT EXISTS equipment_types (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    category_name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    daily_rate DECIMAL(10, 2) NOT NULL,
    hourly_rate DECIMAL(10, 2) NOT NULL,
    specifications JSON
);

-- 7. Equipment Table
CREATE TABLE IF NOT EXISTS equipment (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    serial_number VARCHAR(100) NOT NULL UNIQUE,
    model_name VARCHAR(100) NOT NULL,
    equipment_type_id BIGINT NOT NULL,
    dealer_id BIGINT NOT NULL,
    status VARCHAR(50) DEFAULT 'AVAILABLE', -- AVAILABLE, RENTED, MAINTENANCE, IN_TRANSIT
    current_latitude DOUBLE,
    current_longitude DOUBLE,
    total_hours_operated DOUBLE DEFAULT 0.0,
    fuel_level_percent DOUBLE DEFAULT 100.0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (equipment_type_id) REFERENCES equipment_types(id),
    FOREIGN KEY (dealer_id) REFERENCES dealers(id)
);

-- 8. Rentals Table
CREATE TABLE IF NOT EXISTS rentals (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    rental_code VARCHAR(100) NOT NULL UNIQUE,
    customer_id BIGINT NOT NULL,
    equipment_id BIGINT NOT NULL,
    site_id BIGINT,
    start_date DATETIME NOT NULL,
    end_date DATETIME NOT NULL,
    status VARCHAR(50) DEFAULT 'PENDING', -- PENDING, ACTIVE, COMPLETED, CANCELLED
    total_cost DECIMAL(12, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id),
    FOREIGN KEY (equipment_id) REFERENCES equipment(id),
    FOREIGN KEY (site_id) REFERENCES sites(id)
);

-- 9. Equipment Logs Table (Telemetry)
CREATE TABLE IF NOT EXISTS equipment_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    equipment_id BIGINT NOT NULL,
    log_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    engine_temp DOUBLE,
    oil_pressure DOUBLE,
    hydraulic_pressure DOUBLE,
    battery_voltage DOUBLE,
    error_codes VARCHAR(255),
    FOREIGN KEY (equipment_id) REFERENCES equipment(id) ON DELETE CASCADE
);

-- 10. Fuel Logs Table
CREATE TABLE IF NOT EXISTS fuel_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    equipment_id BIGINT NOT NULL,
    log_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fuel_added_liters DOUBLE,
    current_fuel_level DOUBLE,
    cost DECIMAL(10, 2),
    logged_by VARCHAR(100),
    FOREIGN KEY (equipment_id) REFERENCES equipment(id) ON DELETE CASCADE
);

-- 11. Location History Table
CREATE TABLE IF NOT EXISTS location_history (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    equipment_id BIGINT NOT NULL,
    recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    latitude DOUBLE NOT NULL,
    longitude DOUBLE NOT NULL,
    speed DOUBLE DEFAULT 0.0,
    FOREIGN KEY (equipment_id) REFERENCES equipment(id) ON DELETE CASCADE
);

-- 12. Maintenance Logs Table
CREATE TABLE IF NOT EXISTS maintenance_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    equipment_id BIGINT NOT NULL,
    dealer_id BIGINT NOT NULL,
    service_date DATETIME NOT NULL,
    service_type VARCHAR(100),
    description TEXT,
    cost DECIMAL(10, 2),
    technician_name VARCHAR(100),
    status VARCHAR(50) DEFAULT 'SCHEDULED',
    FOREIGN KEY (equipment_id) REFERENCES equipment(id),
    FOREIGN KEY (dealer_id) REFERENCES dealers(id)
);

-- 13. Rental Summaries Table
CREATE TABLE IF NOT EXISTS rental_summaries (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    rental_id BIGINT UNIQUE NOT NULL,
    total_hours_used DOUBLE,
    total_fuel_consumed DOUBLE,
    avg_efficiency_score DOUBLE,
    final_billing_amount DECIMAL(12, 2),
    summary_notes TEXT,
    generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (rental_id) REFERENCES rentals(id) ON DELETE CASCADE
);

-- 14. AI Recommendations Table
CREATE TABLE IF NOT EXISTS ai_recommendations (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    equipment_id BIGINT,
    recommendation_type VARCHAR(100), -- PREDICTIVE_MAINTENANCE, ASSET_OPTIMIZATION, RENTAL_PRICING
    insight_text TEXT NOT NULL,
    confidence_score DOUBLE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (equipment_id) REFERENCES equipment(id) ON DELETE SET NULL
);

-- 15. Demand Forecasts Table
CREATE TABLE IF NOT EXISTS demand_forecasts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    equipment_type_id BIGINT NOT NULL,
    region VARCHAR(100) NOT NULL,
    forecast_date DATE NOT NULL,
    predicted_demand_units INT NOT NULL,
    confidence_interval VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (equipment_type_id) REFERENCES equipment_types(id)
);

-- 16. QR Verifications Table
CREATE TABLE IF NOT EXISTS qr_verifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    verification_code VARCHAR(100) NOT NULL UNIQUE,
    equipment_id BIGINT NOT NULL,
    rental_id BIGINT,
    verified_by_user_id BIGINT,
    scan_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_valid BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (equipment_id) REFERENCES equipment(id),
    FOREIGN KEY (rental_id) REFERENCES rentals(id),
    FOREIGN KEY (verified_by_user_id) REFERENCES users(id)
);

-- 17. Notifications Table
CREATE TABLE IF NOT EXISTS notifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    title VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50) DEFAULT 'INFO',
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Seed Initial System Roles
INSERT INTO roles (id, name) VALUES (1, 'ROLE_CUSTOMER') ON DUPLICATE KEY UPDATE name=name;
INSERT INTO roles (id, name) VALUES (2, 'ROLE_CAT_ADMIN') ON DUPLICATE KEY UPDATE name=name;
INSERT INTO roles (id, name) VALUES (3, 'ROLE_DEALER') ON DUPLICATE KEY UPDATE name=name;

-- Create database (run this first)
CREATE DATABASE IF NOT EXISTS school_management;

-- Use the database
USE school_management;

-- Create schools table
CREATE TABLE IF NOT EXISTS schools (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(500) NOT NULL,
    latitude FLOAT NOT NULL,
    longitude FLOAT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_location ON schools(latitude, longitude);
CREATE INDEX idx_name ON schools(name);

-- Insert sample data for testing
INSERT INTO schools (name, address, latitude, longitude) VALUES
('Central High School', '123 Main St, New York, NY', 40.7128, -74.0060),
('Westside Elementary', '456 Oak Ave, Los Angeles, CA', 34.0522, -118.2437),
('Northside Academy', '789 Pine Rd, Chicago, IL', 41.8781, -87.6298),
('Riverside School', '321 River Dr, Miami, FL', 25.7617, -80.1918),
('Mountain View School', '654 Hill St, Denver, CO', 39.7392, -104.9903);

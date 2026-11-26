-- Run this script in MySQL if you prefer to create the database manually.
CREATE DATABASE IF NOT EXISTS AuthDb
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

-- Default admin user (password: admin123) - created automatically by DataInitializer on first run
-- This script only creates the database; Spring Boot JPA will create tables.

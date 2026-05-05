-- Script SQL - Gestion de Pointage Numérique
CREATE DATABASE IF NOT EXISTS pointage_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE pointage_db;

CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('ROLE_ADMIN', 'ROLE_EMPLOYE') NOT NULL DEFAULT 'ROLE_EMPLOYE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS pointages (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    date DATE NOT NULL,
    heure_entree TIME,
    heure_sortie TIME,
    latitude DOUBLE,
    longitude DOUBLE,
    est_valide BOOLEAN DEFAULT TRUE,
    est_en_retard BOOLEAN DEFAULT FALSE,
    heures_insuffisantes BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_date (user_id, date)
);

CREATE TABLE IF NOT EXISTS conges (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    date_debut DATE NOT NULL,
    date_fin DATE NOT NULL,
    type ENUM('ANNUEL', 'MALADIE', 'SANS_SOLDE', 'MATERNITE', 'AUTRE') NOT NULL,
    statut ENUM('EN_ATTENTE', 'VALIDE', 'REFUSE') NOT NULL DEFAULT 'EN_ATTENTE',
    motif TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Données de test
INSERT INTO users (nom, email, password, role) VALUES
('Administrateur', 'admin@example.com', '$2a$10$slYQmyNdgTY18LGvgxPwHOSvyOgZdzp27szXzDcgXqf4oZ8nxMBiq', 'ROLE_ADMIN');

-- Email  : admin@example.com
-- Mot de passe : admin123

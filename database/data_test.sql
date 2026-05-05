USE pointage_db;

-- =============================================
-- EMPLOYÉS DE TEST (mot de passe = "employe123")
-- =============================================
INSERT IGNORE INTO users (nom, email, password, role) VALUES
('Ahmed Benali',    'ahmed.benali@pointage.com',    '$2a$10$slYQmyNdgTY18LGvgxPwHOSvyOgZdzp27szXzDcgXqf4oZ8nxMBiq', 'ROLE_EMPLOYE'),
('Fatima Zahra',    'fatima.zahra@pointage.com',    '$2a$10$slYQmyNdgTY18LGvgxPwHOSvyOgZdzp27szXzDcgXqf4oZ8nxMBiq', 'ROLE_EMPLOYE'),
('Youssef Alami',   'youssef.alami@pointage.com',   '$2a$10$slYQmyNdgTY18LGvgxPwHOSvyOgZdzp27szXzDcgXqf4oZ8nxMBiq', 'ROLE_EMPLOYE'),
('Sara Idrissi',    'sara.idrissi@pointage.com',    '$2a$10$slYQmyNdgTY18LGvgxPwHOSvyOgZdzp27szXzDcgXqf4oZ8nxMBiq', 'ROLE_EMPLOYE'),
('Karim Tazi',      'karim.tazi@pointage.com',      '$2a$10$slYQmyNdgTY18LGvgxPwHOSvyOgZdzp27szXzDcgXqf4oZ8nxMBiq', 'ROLE_EMPLOYE');

-- =============================================
-- POINTAGES MAI 2026
-- =============================================

-- Ahmed Benali (ID à adapter selon votre base)
-- Semaine 1
INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-04', '08:45:00', '17:30:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='ahmed.benali@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-05', '09:15:00', '17:00:00', 33.5731, -7.5898, 1, 1, 0 FROM users WHERE email='ahmed.benali@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-06', '08:30:00', '17:30:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='ahmed.benali@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-07', '08:50:00', '17:20:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='ahmed.benali@pointage.com';

-- Ahmed absent 08/05
INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-12', '09:30:00', '16:00:00', 33.5731, -7.5898, 1, 1, 1 FROM users WHERE email='ahmed.benali@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-13', '08:45:00', '17:30:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='ahmed.benali@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-14', '08:00:00', '17:00:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='ahmed.benali@pointage.com';

-- =============================================
-- Fatima Zahra
-- =============================================
INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-04', '08:00:00', '17:00:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='fatima.zahra@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-05', '08:10:00', '17:10:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='fatima.zahra@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-06', '10:00:00', '17:00:00', 33.5731, -7.5898, 1, 1, 1 FROM users WHERE email='fatima.zahra@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-07', '08:30:00', '17:30:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='fatima.zahra@pointage.com';

-- Fatima absente 08/05, 09/05
INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-12', '08:00:00', '17:00:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='fatima.zahra@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-13', '08:15:00', '17:15:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='fatima.zahra@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-14', '09:05:00', '17:00:00', 33.5731, -7.5898, 1, 1, 0 FROM users WHERE email='fatima.zahra@pointage.com';

-- =============================================
-- Youssef Alami
-- =============================================
INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-04', '09:45:00', '17:00:00', 33.5731, -7.5898, 1, 1, 1 FROM users WHERE email='youssef.alami@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-05', '08:30:00', '17:30:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='youssef.alami@pointage.com';

-- Youssef absent 06/05, 07/05, 08/05
INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-12', '08:00:00', '17:00:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='youssef.alami@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-13', '08:45:00', '17:45:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='youssef.alami@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-14', '08:00:00', '17:00:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='youssef.alami@pointage.com';

-- =============================================
-- Sara Idrissi
-- =============================================
INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-04', '08:00:00', '17:00:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='sara.idrissi@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-05', '08:00:00', '17:00:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='sara.idrissi@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-06', '08:00:00', '17:00:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='sara.idrissi@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-07', '08:00:00', '17:00:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='sara.idrissi@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-12', '08:00:00', '17:00:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='sara.idrissi@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-13', '09:20:00', '17:00:00', 33.5731, -7.5898, 1, 1, 0 FROM users WHERE email='sara.idrissi@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-14', '08:00:00', '17:00:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='sara.idrissi@pointage.com';

-- =============================================
-- Karim Tazi
-- =============================================
INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-04', '08:30:00', '17:30:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='karim.tazi@pointage.com';

-- Karim absent 05/05
INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-06', '09:10:00', '17:00:00', 33.5731, -7.5898, 1, 1, 0 FROM users WHERE email='karim.tazi@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-07', '08:00:00', '17:00:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='karim.tazi@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-12', '08:00:00', '17:00:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='karim.tazi@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, '2026-05-13', '08:00:00', '17:00:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='karim.tazi@pointage.com';

-- Karim absent 14/05

-- =============================================
-- Pointage aujourd'hui (03/05/2026) pour le dashboard
-- =============================================
INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, CURDATE(), '08:30:00', '17:00:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='ahmed.benali@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, CURDATE(), '09:15:00', NULL, 33.5731, -7.5898, 1, 1, 0 FROM users WHERE email='fatima.zahra@pointage.com';

INSERT IGNORE INTO pointages (user_id, date, heure_entree, heure_sortie, latitude, longitude, est_valide, est_en_retard, heures_insuffisantes)
SELECT id, CURDATE(), '08:00:00', '17:00:00', 33.5731, -7.5898, 1, 0, 0 FROM users WHERE email='sara.idrissi@pointage.com';

-- Ahmed Benali et Sara présents, Fatima en retard, Youssef et Karim absents aujourd'hui

# PointageApp - Gestion du Pointage Numérique

## Stack
- Backend : Spring Boot 3 + Spring Security + JWT + JPA
- Frontend : React 18 + Tailwind CSS + Recharts
- Base de données : MySQL

## Démarrage rapide

### 1. Base de données MySQL
```sql
-- Créer la base (ou laisser Spring la créer automatiquement)
CREATE DATABASE pointage_db;
```
Modifier `backend/src/main/resources/application.properties` avec vos identifiants MySQL.

### 2. Backend Spring Boot
```bash
cd backend
mvn spring-boot:run
```
Le serveur démarre sur http://localhost:8080

### 3. Frontend React
```bash
cd frontend
npm install
npm start
```
L'application démarre sur http://localhost:3000

## Comptes de test
| Rôle    | Email                    | Mot de passe |
|---------|--------------------------|--------------|
| Admin   | admin@pointage.com       | admin123     |
| Employé | employe@pointage.com     | employe123   |

## API Endpoints
| Méthode | URL                          | Accès       | Description              |
|---------|------------------------------|-------------|--------------------------|
| POST    | /api/auth/login              | Public      | Connexion JWT            |
| POST    | /api/auth/register           | Public      | Créer un compte          |
| POST    | /api/pointage                | Authentifié | Pointer entrée/sortie    |
| GET     | /api/pointage/mes-pointages  | Authentifié | Historique personnel     |
| GET     | /api/conges/mes-conges       | Authentifié | Mes congés               |
| POST    | /api/conges                  | Authentifié | Demander un congé        |
| GET     | /api/admin/dashboard         | Admin       | Statistiques             |
| GET     | /api/admin/pointages         | Admin       | Tous les pointages       |
| PUT     | /api/conges/{id}/decision    | Admin       | Valider/Refuser un congé |

## Fonctionnalités
- Authentification JWT avec rôles ADMIN / EMPLOYE
- Pointage entrée/sortie avec simulation GPS et QR Code dynamique (anti-fraude, renouvellement 30s)
- Détection automatique des retards (après 9h00) et heures insuffisantes (< 8h/jour)
- Gestion des congés avec workflow de validation admin
- Dashboard admin avec graphiques (présence, retards, top employés)
- Interface responsive mobile-first

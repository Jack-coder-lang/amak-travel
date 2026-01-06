# 📚 Documentation - AMAK Travel Agency

## 🎯 Vue d'ensemble du projet

**AMAK Travel Agency** est une application web complète de réservation de vols comprenant:
- **Frontend React** - Interface utilisateur moderne et responsive
- **Backend Express** - API REST avec authentification et base de données
- **Widget de recherche Sabre** - Intégration du moteur de recherche de vols
- **Système d'administration** - Gestion des utilisateurs, réservations et destinations

---

## 🏗️ Architecture du projet

```
travel-agency/
├── src/                          # Frontend React
│   ├── components/               # Composants réutilisables
│   ├── pages/                    # Pages de l'application
│   ├── context/                  # Context API (Auth, Loading, Theme)
│   ├── assets/                   # Images et fichiers statiques
│   └── App.jsx                   # Composant racine
│
├── server/                       # Backend Express
│   ├── routes/                   # Routes API
│   │   ├── auth.js              # Authentification (login, register)
│   │   ├── bookings.js          # Gestion des réservations
│   │   ├── destinations.js      # Destinations touristiques
│   │   ├── reviews.js           # Avis clients
│   │   ├── admin.js             # Panel administrateur
│   │   └── contact.js           # Formulaire de contact
│   │
│   ├── prisma/                   # ORM Prisma
│   │   └── schema.prisma        # Schéma de base de données
│   │
│   ├── middleware/               # Middlewares Express
│   │   └── auth.js              # Vérification JWT
│   │
│   ├── index.js                 # Point d'entrée du serveur
│   ├── .env                     # Variables d'environnement
│   └── vercel.json              # Configuration Vercel
│
└── .env                          # Variables frontend
```

---

## 🗄️ Base de données MySQL

### Configuration actuelle

**Hébergement:** cPanel (amaktravel.com)
- **Base de données:** `amaktra1_travelagency`
- **Utilisateur:** `amaktra1_jack`
- **Hôte:** `amaktravel.com:3306`
- **Connexion:** Accès distant activé via cPanel Remote MySQL

### Tables de la base de données

#### 1. **users** - Utilisateurs du système
```sql
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- email (VARCHAR(255), UNIQUE)
- password (VARCHAR(255), hashé avec bcrypt)
- first_name (VARCHAR(100))
- last_name (VARCHAR(100))
- phone (VARCHAR(20), optionnel)
- role (VARCHAR(20), 'user' ou 'admin')
- created_at (DATETIME)
- updated_at (DATETIME)
```

#### 2. **bookings** - Réservations de vols
```sql
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- user_id (INT, FOREIGN KEY → users.id)
- booking_number (VARCHAR(50), UNIQUE)
- flight_number (VARCHAR(20))
- departure_city (VARCHAR(100))
- arrival_city (VARCHAR(100))
- departure_date (DATE)
- return_date (DATE, optionnel)
- passenger_first_name (VARCHAR(100))
- passenger_last_name (VARCHAR(100))
- passenger_email (VARCHAR(255))
- passenger_phone (VARCHAR(20))
- price (DECIMAL(10,2))
- status (VARCHAR(20), 'confirmed' par défaut)
- created_at (DATETIME)
- updated_at (DATETIME)
```

#### 3. **destinations** - Destinations touristiques
```sql
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- name (VARCHAR(100))
- country (VARCHAR(100))
- description (TEXT)
- image_url (VARCHAR(500))
- popular_season (VARCHAR(50))
- average_price (DECIMAL(10,2))
- rating (DECIMAL(3,2))
- featured (BOOLEAN, faux par défaut)
- created_at (DATETIME)
- updated_at (DATETIME)
```

#### 4. **reviews** - Avis clients
```sql
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- user_id (INT, FOREIGN KEY → users.id)
- booking_id (INT, optionnel)
- destination (VARCHAR(200))
- rating (INT, 1-5)
- title (VARCHAR(200))
- comment (TEXT)
- status (VARCHAR(20), 'pending', 'approved', 'rejected')
- approved_by (INT, optionnel)
- approved_at (DATETIME, optionnel)
- created_at (DATETIME)
- updated_at (DATETIME)
```

#### 5. **special_offers** - Offres spéciales
```sql
- id (INT, PRIMARY KEY, AUTO_INCREMENT)
- title (VARCHAR(200))
- description (TEXT)
- destination (VARCHAR(100))
- discount_percentage (INT)
- original_price (DECIMAL(10,2))
- discounted_price (DECIMAL(10,2))
- valid_from (DATE)
- valid_until (DATE)
- active (BOOLEAN, vrai par défaut)
- created_at (DATETIME)
- updated_at (DATETIME)
```

---

## 🔐 Authentification

### Système JWT (JSON Web Tokens)

**Fonctionnement:**
1. L'utilisateur se connecte avec email/mot de passe
2. Le backend vérifie les credentials dans la DB
3. Si valide, génère un JWT avec les infos utilisateur
4. Le token est stocké dans le localStorage du frontend
5. Chaque requête API inclut le token dans le header Authorization

**Utilisateur admin par défaut:**
- **Email:** admin@amaktravel.com
- **Mot de passe:** admin123
- **Rôle:** admin

### Routes d'authentification

#### POST `/api/auth/register`
Inscription d'un nouvel utilisateur

**Body:**
```json
{
  "email": "user@example.com",
  "password": "motdepasse",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890"
}
```

**Response:**
```json
{
  "message": "Inscription réussie",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "user"
  }
}
```

#### POST `/api/auth/login`
Connexion utilisateur

**Body:**
```json
{
  "email": "admin@amaktravel.com",
  "password": "admin123"
}
```

**Response:**
```json
{
  "message": "Connexion réussie",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "admin@amaktravel.com",
    "firstName": "Admin",
    "lastName": "AMAK Travel",
    "role": "admin"
  }
}
```

#### GET `/api/auth/verify`
Vérifie si le token JWT est valide

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response:**
```json
{
  "valid": true,
  "user": {
    "id": 1,
    "email": "admin@amaktravel.com",
    "role": "admin"
  }
}
```

---

## 🛫 Widget de recherche de vols

### Intégration Sabre/Vcms

**Configuration:**
- **Affiliate ID:** 387d1887b1c03a
- **Widget ID:** 171728100
- **Domaine:** vcms.eu
- **URL du widget:** https://amaktravel.com/flight_widget/

### Comment ça fonctionne

#### 1. Affichage du formulaire de recherche
Le widget est intégré dans la page d'accueil via une iframe:

```jsx
// src/pages/Home.jsx
<iframe
  src="https://amaktravel.com/flight_widget/"
  style={{
    width: '100%',
    minHeight: '700px',
    border: 'none'
  }}
  title="Flight Search Widget"
/>
```

#### 2. Détection de la recherche
Lorsque l'utilisateur clique sur "Chercher", le widget génère un hash:
- Format du hash: `171728100-0`, `171728100-1`, etc.
- Le hash identifie de manière unique la recherche

#### 3. Redirection vers les résultats
Un script JavaScript détecte le changement de hash dans l'iframe et redirige:

```javascript
// Détection du hash dans l'iframe
const iframe = document.querySelector('iframe');
iframe.addEventListener('load', () => {
  const hash = iframe.contentWindow.location.hash;
  if (hash && hash.includes('171728100-')) {
    // Rediriger vers la page de résultats
    window.location.href = `/flight-results${hash}`;
  }
});
```

#### 4. Affichage des résultats
La page `/flight-results` charge le widget avec le hash pour afficher les résultats:

```jsx
// src/pages/FlightResults.jsx
const hash = window.location.hash; // Ex: #171728100-0

return (
  <iframe
    src={`https://amaktravel.com/flight_widget/${hash}`}
    style={{ width: '100%', minHeight: '800px' }}
  />
);
```

### Routes du widget (Backend)

#### GET `/api/widget`
Récupère le code HTML du widget depuis Vcms

**Response:**
```json
{
  "success": true,
  "sections": {
    "HEAD": "<!-- CSS du widget -->",
    "BODY": "<!-- Formulaire HTML -->",
    "FOOTER": "<!-- Scripts JS -->"
  }
}
```

#### POST `/api/search`
Effectue une recherche de vols

**Body:**
```json
{
  "origin": "PAR",
  "destination": "NYC",
  "departDate": "2024-06-15",
  "returnDate": "2024-06-22",
  "passengers": 2,
  "tripType": "roundtrip"
}
```

---

## 🎨 Frontend React

### Pages principales

#### 1. **Home** (`/`)
- Affiche le widget de recherche de vols
- Section "Destinations populaires"
- Section "Offres spéciales"
- Section "Témoignages clients"

#### 2. **FlightResults** (`/flight-results`)
- Affiche les résultats de recherche du widget
- Détection automatique du hash
- Bouton "Modifier la recherche" → retour à `/`

#### 3. **Login** (`/login`)
- Formulaire de connexion
- Redirection vers `/dashboard` si admin
- Redirection vers `/profile` si utilisateur normal

#### 4. **Register** (`/register`)
- Formulaire d'inscription
- Validation des champs
- Création automatique de compte utilisateur

#### 5. **Dashboard** (`/dashboard`) - Admin uniquement
- Statistiques (nombre d'utilisateurs, réservations, avis)
- Gestion des utilisateurs
- Gestion des réservations
- Gestion des destinations
- Modération des avis

#### 6. **Profile** (`/profile`) - Utilisateurs connectés
- Informations personnelles
- Historique des réservations
- Mes avis

#### 7. **Discover** (`/discover`)
- Liste de toutes les destinations
- Filtres par pays, saison, prix
- Système de recherche

### Context API

#### AuthContext
Gère l'état d'authentification global:
```javascript
const { user, login, logout, isAuthenticated } = useAuth();
```

#### LoadingContext
Gère l'animation de chargement lors des navigations:
```javascript
const { isLoading, showLoading, hideLoading } = useLoading();
```

#### ThemeContext
Gère le thème clair/sombre:
```javascript
const { theme, toggleTheme } = useTheme();
```

### Composants importants

#### NavigationLoader
Affiche automatiquement l'animation de chargement lors des changements de route.

#### LoadingScreen
Animation d'avion avec barre de progression.

#### Navbar
- Navigation principale
- Affiche le nom de l'utilisateur connecté
- Bouton de déconnexion
- Toggle thème clair/sombre

---

## 🚀 API Backend (Express)

### Routes de réservation

#### POST `/api/bookings`
Créer une nouvelle réservation

**Headers:**
```
Authorization: Bearer <token>
```

**Body:**
```json
{
  "flightNumber": "AF123",
  "departureCity": "Paris",
  "arrivalCity": "New York",
  "departureDate": "2024-06-15",
  "returnDate": "2024-06-22",
  "passengerFirstName": "John",
  "passengerLastName": "Doe",
  "passengerEmail": "john@example.com",
  "passengerPhone": "+1234567890",
  "price": 599.99
}
```

#### GET `/api/bookings/my-bookings`
Récupérer les réservations de l'utilisateur connecté

**Headers:**
```
Authorization: Bearer <token>
```

#### GET `/api/bookings/all` (Admin)
Récupérer toutes les réservations

### Routes des destinations

#### GET `/api/destinations`
Liste de toutes les destinations

#### GET `/api/destinations/featured`
Liste des destinations en vedette

#### POST `/api/destinations` (Admin)
Créer une nouvelle destination

### Routes des avis

#### GET `/api/reviews`
Liste des avis approuvés

#### POST `/api/reviews`
Créer un nouvel avis (authentification requise)

#### GET `/api/reviews/admin/pending` (Admin)
Liste des avis en attente de modération

### Routes admin

#### GET `/api/admin/stats` (Admin)
Statistiques du système:
```json
{
  "totalUsers": 150,
  "totalBookings": 320,
  "pendingReviews": 12,
  "revenue": 45000.00
}
```

#### GET `/api/admin/users` (Admin)
Liste de tous les utilisateurs

---

## 🌐 Déploiement

### Frontend (Vercel/cPanel)

**Actuellement déployé sur:** https://amaktravel.com

**Build et déploiement:**
```bash
# Dans le dossier racine
npm run build

# Le dossier dist/ contient les fichiers à déployer
# Uploader dist/ sur cPanel via File Manager
```

### Backend (Vercel)

**URL actuelle:** https://server-80xkano5y-jackgaranet12-5928s-projects.vercel.app

**Variables d'environnement Vercel:**
```
DATABASE_URL=mysql://amaktra1_jack:Jack1dort@amaktravel.com:3306/amaktra1_travelagency
JWT_SECRET=amak_travel_jwt_secret_super_securise_2024
SMTP_HOST=mail.amaktravel.com
SMTP_PORT=465
SMTP_USER=simonahoulou@amaktravel.com
SMTP_PASS=APApe$vZO?q1
```

**Déployer le backend:**
```bash
cd server
vercel --prod
```

### Widget (cPanel)

**Emplacement:** `/public_html/flight_widget/`
**URL:** https://amaktravel.com/flight_widget/

Le widget est hébergé sur cPanel et intégré dans le frontend via iframe.

---

## 🔧 Variables d'environnement

### Frontend (`.env` à la racine)
```env
VITE_API_URL=https://server-80xkano5y-jackgaranet12-5928s-projects.vercel.app
VITE_FLIGHT_WIDGET_URL=https://amaktravel.com/flight_widget_iframe.php
```

### Backend (`server/.env`)
```env
DATABASE_URL="mysql://amaktra1_jack:Jack1dort@amaktravel.com:3306/amaktra1_travelagency"
JWT_SECRET="amak_travel_jwt_secret_super_securise_2024"
NODE_ENV="development"
SMTP_HOST="mail.amaktravel.com"
SMTP_PORT="465"
SMTP_USER="simonahoulou@amaktravel.com"
SMTP_PASS="APApe$vZO?q1"
```

---

## 📦 Installation et développement local

### Prérequis
- Node.js 18+ et npm
- MySQL (ou accès à la DB cPanel)

### Installation

#### 1. Cloner le projet
```bash
cd C:\Users\HP\Desktop\flight_widget\travel-agency
```

#### 2. Installer les dépendances du frontend
```bash
npm install
```

#### 3. Installer les dépendances du backend
```bash
cd server
npm install
```

#### 4. Configurer les variables d'environnement
Créer `.env` à la racine:
```env
VITE_API_URL=http://localhost:3001
VITE_FLIGHT_WIDGET_URL=https://amaktravel.com/flight_widget_iframe.php
```

Créer `server/.env`:
```env
DATABASE_URL="mysql://amaktra1_jack:Jack1dort@amaktravel.com:3306/amaktra1_travelagency"
JWT_SECRET="amak_travel_jwt_secret_super_securise_2024"
NODE_ENV="development"
```

#### 5. Générer Prisma Client
```bash
cd server
npx prisma generate
```

#### 6. Créer les tables de la base de données
```bash
npx prisma db push
```

### Lancer l'application en développement

#### Terminal 1 - Frontend
```bash
npm run dev
# Ouvre sur http://localhost:5173
```

#### Terminal 2 - Backend
```bash
cd server
node index.js
# Démarre sur http://localhost:3001
```

---

## 🐛 Dépannage

### Erreur: "Can't connect to MySQL server"
**Cause:** Accès distant MySQL non autorisé
**Solution:**
1. cPanel → Remote MySQL
2. Ajouter l'hôte `%` (ou votre IP)

### Erreur: "Invalid token"
**Cause:** Token JWT expiré ou invalide
**Solution:** Se reconnecter sur `/login`

### Widget ne s'affiche pas
**Cause:** Problème de CORS ou iframe bloquée
**Solution:**
1. Vérifier que le widget est accessible: https://amaktravel.com/flight_widget/
2. Vérifier la console du navigateur pour les erreurs

### Erreur 500 sur l'API
**Cause:** Erreur serveur ou DB
**Solution:**
1. Vérifier les logs Vercel
2. Vérifier que DATABASE_URL est correcte
3. Tester la connexion DB avec `npx prisma db push`

---

## 📞 Support

Pour toute question ou problème:
- **Email:** simonahoulou@amaktravel.com
- **Site web:** https://amaktravel.com

---

## 📝 Notes importantes

1. **Sécurité:**
   - Les mots de passe sont hashés avec bcrypt (10 rounds)
   - Les tokens JWT expirent après 24h
   - CORS configuré pour amaktravel.com et localhost

2. **Performance:**
   - Les images sont optimisées et lazy-loaded
   - Le widget est isolé dans une iframe pour éviter les conflits CSS
   - Animation de chargement lors des navigations

3. **Base de données:**
   - Utilisez toujours Prisma pour les requêtes
   - Les relations utilisent CASCADE pour la suppression
   - Index sur les champs fréquemment recherchés

4. **Maintenance:**
   - Sauvegarder régulièrement la base de données
   - Surveiller les logs Vercel pour les erreurs
   - Mettre à jour les dépendances npm régulièrement

# 🗂️ Structure du projet AMAK Travel

## 📁 Vue d'ensemble

```
travel-agency/
├── 📄 Configuration racine
├── 📂 src/                    → Code source frontend (React)
├── 📂 server/                 → Code source backend (Express)
├── 📂 public/                 → Assets statiques
├── 📂 dist/                   → Build de production frontend
└── 📚 Documentation
```

---

## 📄 Fichiers de configuration racine

```
travel-agency/
├── package.json              → Dépendances frontend
├── package-lock.json         → Lock des versions
├── vite.config.js           → Configuration Vite
├── .env                     → Variables d'environnement frontend
├── .gitignore               → Fichiers ignorés par Git
├── index.html               → Point d'entrée HTML
│
└── 📚 Documentation
    ├── README.md            → Vue d'ensemble rapide
    ├── DOCUMENTATION.md     → Documentation complète
    ├── WIDGET_DOCUMENTATION.md → Doc technique widget
    └── STRUCTURE_PROJET.md  → Ce fichier
```

---

## 📂 Frontend - src/

```
src/
├── 📂 components/              → Composants réutilisables
│   ├── Navbar.jsx             → Barre de navigation principale
│   ├── Footer.jsx             → Pied de page
│   ├── LoadingScreen.jsx      → Animation de chargement
│   ├── NavigationLoader.jsx   → Détecteur de navigation
│   ├── ProtectedRoute.jsx     → Guard pour routes privées
│   ├── ThemeToggle.jsx        → Switch thème clair/sombre
│   └── ScrollToTop.jsx        → Scroll auto vers le haut
│
├── 📂 pages/                   → Pages de l'application
│   ├── Home.jsx               → Page d'accueil + widget
│   ├── FlightResults.jsx      → Résultats de recherche
│   ├── Login.jsx              → Connexion
│   ├── Register.jsx           → Inscription
│   ├── Dashboard.jsx          → Panel admin
│   ├── Profile.jsx            → Profil utilisateur
│   ├── Discover.jsx           → Destinations
│   ├── About.jsx              → À propos
│   ├── Contact.jsx            → Contact
│   ├── BookingConfirmation.jsx → Confirmation réservation
│   └── NotFound.jsx           → Page 404
│
├── 📂 context/                 → Context API (état global)
│   ├── AuthContext.jsx        → Authentification globale
│   ├── LoadingContext.jsx     → État de chargement
│   └── ThemeContext.jsx       → Thème clair/sombre
│
├── 📂 assets/                  → Images et fichiers statiques
│   ├── images/
│   │   ├── destinations/      → Photos de destinations
│   │   ├── testimonials/      → Photos clients
│   │   └── logo.png
│   └── styles/
│       └── global.css         → Styles globaux
│
├── App.jsx                     → Composant racine + Router
├── App.css                     → Styles de App
└── main.jsx                    → Point d'entrée React
```

---

## 📂 Backend - server/

```
server/
├── 📂 routes/                  → Routes Express (API)
│   ├── auth.js                → Authentification
│   │   ├── POST /api/auth/register
│   │   ├── POST /api/auth/login
│   │   └── GET  /api/auth/verify
│   │
│   ├── bookings.js            → Réservations
│   │   ├── POST /api/bookings
│   │   ├── GET  /api/bookings/my-bookings
│   │   └── GET  /api/bookings/all (admin)
│   │
│   ├── destinations.js        → Destinations
│   │   ├── GET  /api/destinations
│   │   ├── GET  /api/destinations/featured
│   │   └── POST /api/destinations (admin)
│   │
│   ├── reviews.js             → Avis clients
│   │   ├── GET  /api/reviews
│   │   ├── POST /api/reviews
│   │   ├── GET  /api/reviews/my-reviews
│   │   └── GET  /api/reviews/admin/pending (admin)
│   │
│   ├── admin.js               → Panel admin
│   │   ├── GET  /api/admin/stats
│   │   └── GET  /api/admin/users
│   │
│   └── contact.js             → Formulaire contact
│       └── POST /api/contact
│
├── 📂 middleware/              → Middlewares Express
│   └── auth.js                → Vérification JWT
│
├── 📂 prisma/                  → ORM Prisma
│   └── schema.prisma          → Schéma de base de données
│       ├── model users
│       ├── model bookings
│       ├── model destinations
│       ├── model reviews
│       └── model special_offers
│
├── 📂 node_modules/            → Dépendances npm
├── 📂 .vercel/                 → Configuration Vercel
│
├── index.js                    → Point d'entrée du serveur
├── vercel.json                 → Config déploiement Vercel
├── package.json                → Dépendances backend
├── package-lock.json           → Lock des versions
├── .env                        → Variables d'environnement
└── .gitignore                  → Fichiers ignorés
```

---

## 📂 Build de production - dist/

```
dist/                           → Généré par npm run build
├── index.html                 → HTML minifié
├── assets/
│   ├── index-[hash].js        → JavaScript minifié
│   ├── index-[hash].css       → CSS minifié
│   └── vendor-[hash].js       → Dépendances externes
└── images/                     → Images optimisées
```

---

## 🔗 Relations entre les dossiers

```
┌──────────────────────────────────────────────────────────────┐
│  👤 UTILISATEUR                                              │
│  https://amaktravel.com                                      │
└──────────────────────────────────────────────────────────────┘
                        ↓
┌──────────────────────────────────────────────────────────────┐
│  🌐 FRONTEND (dist/ sur cPanel)                              │
│  Fichiers statiques: HTML, CSS, JS, Images                  │
└──────────────────────────────────────────────────────────────┘
                        ↓ API REST
┌──────────────────────────────────────────────────────────────┐
│  🔧 BACKEND (server/ sur Vercel)                             │
│  index.js → routes/*.js → middleware/auth.js                 │
│                ↓                                              │
│           Prisma ORM                                         │
└──────────────────────────────────────────────────────────────┘
                        ↓ SQL
┌──────────────────────────────────────────────────────────────┐
│  🗄️ DATABASE (MySQL sur cPanel)                              │
│  Tables définies dans prisma/schema.prisma                   │
└──────────────────────────────────────────────────────────────┘
```

---

## 🔄 Flux de développement

### 1. Développement local

```bash
# Terminal 1 - Frontend
cd travel-agency/
npm run dev                    # → Port 5173

# Terminal 2 - Backend
cd travel-agency/server/
node index.js                  # → Port 3001
```

**Ce qui se passe:**
```
src/             →  Vite Dev Server  →  http://localhost:5173
  ↓ Appels API
server/          →  Express Server  →  http://localhost:3001
  ↓ Requêtes SQL
MySQL (cPanel)   →  Database        →  amaktravel.com:3306
```

### 2. Build de production

```bash
# Build frontend
cd travel-agency/
npm run build                  # → Génère dist/

# Test du build
npm run preview                # → Port 4173
```

**Ce qui est généré:**
```
src/App.jsx
src/pages/*.jsx         →  [Vite Build]  →  dist/index.html
src/components/*.jsx                        dist/assets/index-xxx.js
src/context/*.jsx                           dist/assets/index-xxx.css
src/assets/*                                dist/assets/vendor-xxx.js
```

### 3. Déploiement

**Frontend:**
```bash
# Option 1: Upload manuel sur cPanel
# Uploader dist/ → /public_html/

# Option 2: Vercel
vercel --prod
```

**Backend:**
```bash
cd server/
vercel --prod              # → Deploy serverless functions
```

---

## 📊 Taille des dossiers

```
travel-agency/
├── src/                    ~2 MB    (Code source frontend)
├── server/                 ~1 MB    (Code source backend)
├── node_modules/           ~500 MB  (Dépendances)
├── server/node_modules/    ~200 MB  (Dépendances backend)
├── dist/                   ~5 MB    (Build de production)
└── Documentation           ~50 KB   (3 fichiers MD)
```

---

## 🚀 Points d'entrée

### Frontend (React)
**Fichier:** `src/main.jsx`
```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

↓ Charge

**Fichier:** `src/App.jsx`
```javascript
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { LoadingProvider } from './context/LoadingContext'
import { ThemeProvider } from './context/ThemeContext'
import Home from './pages/Home'
import Login from './pages/Login'
// ... autres imports

function App() {
  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <LoadingProvider>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              {/* ... autres routes */}
            </Routes>
          </LoadingProvider>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  )
}
```

### Backend (Express)
**Fichier:** `server/index.js`
```javascript
import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth.js'
import bookingRoutes from './routes/bookings.js'
// ... autres imports

const app = express()

app.use(cors())
app.use(express.json())

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/bookings', bookingRoutes)
// ... autres routes

export default app
```

---

## 🗄️ Schéma de base de données

**Fichier:** `server/prisma/schema.prisma`

```
users              → Utilisateurs du système
  ↓ (1:N)
bookings          → Réservations de vols
reviews           → Avis clients

destinations      → Destinations touristiques (indépendant)
special_offers    → Offres spéciales (indépendant)
```

**Relations:**
- Un `user` peut avoir plusieurs `bookings` (1:N)
- Un `user` peut avoir plusieurs `reviews` (1:N)
- Un `booking` peut avoir un `review` (1:1, optionnel)

---

## 🔧 Configuration des outils

### Vite (Build tool)
**Fichier:** `vite.config.js`
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
  build: {
    outDir: 'dist',
  }
})
```

### Prisma (ORM)
**Fichiers:**
- `server/prisma/schema.prisma` - Définition des modèles
- `server/node_modules/.prisma/client/` - Client généré
- `server/node_modules/@prisma/client/` - Package Prisma

**Commandes:**
```bash
npx prisma generate      # Générer le client
npx prisma db push      # Synchroniser le schéma avec la DB
npx prisma studio       # Interface web pour la DB
```

### Vercel (Déploiement)
**Fichier:** `server/vercel.json`
```json
{
  "version": 2,
  "builds": [
    {
      "src": "index.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "index.js"
    }
  ]
}
```

---

## 📦 Dépendances principales

### Frontend
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "axios": "^1.6.2",
  "lucide-react": "^0.294.0"
}
```

### Backend
```json
{
  "express": "^4.18.2",
  "prisma": "^5.7.0",
  "@prisma/client": "^5.7.0",
  "bcryptjs": "^2.4.3",
  "jsonwebtoken": "^9.0.2",
  "cors": "^2.8.5",
  "dotenv": "^16.3.1"
}
```

---

## 🔍 Recherche rapide

**Trouver un fichier:**
```bash
# Chercher un composant
find src/components -name "*.jsx"

# Chercher une route
find server/routes -name "*.js"

# Chercher dans la documentation
grep -r "widget" *.md
```

**Ouvrir rapidement:**
- Point d'entrée frontend: `src/main.jsx`
- Routes React: `src/App.jsx`
- Point d'entrée backend: `server/index.js`
- Schéma DB: `server/prisma/schema.prisma`
- Config API: `server/.env`

---

Cette structure est optimisée pour:
- ✅ Développement local facile
- ✅ Build de production rapide
- ✅ Déploiement simplifié
- ✅ Maintenance à long terme
- ✅ Collaboration en équipe

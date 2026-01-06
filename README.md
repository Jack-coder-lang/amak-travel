# ✈️ AMAK Travel Agency

Application web complète de réservation de vols avec widget Sabre/Vcms intégré.

## 🚀 Démarrage rapide

### Installation

```bash
# Installer les dépendances frontend
npm install

# Installer les dépendances backend
cd server
npm install
```

### Développement

```bash
# Terminal 1 - Frontend (port 5173)
npm run dev

# Terminal 2 - Backend (port 3001)
cd server
node index.js
```

## 🌐 URLs de production

- **Frontend:** https://amaktravel.com
- **Backend API:** https://server-80xkano5y-jackgaranet12-5928s-projects.vercel.app
- **Widget:** https://amaktravel.com/flight_widget/

## 🔐 Connexion admin

- **Email:** admin@amaktravel.com
- **Mot de passe:** admin123

## 📚 Documentation complète

- **[DOCUMENTATION.md](./DOCUMENTATION.md)** - Documentation complète du projet
- **[WIDGET_DOCUMENTATION.md](./WIDGET_DOCUMENTATION.md)** - Documentation technique du widget

## 🗄️ Base de données

- **Hébergeur:** cPanel (amaktravel.com)
- **Base:** amaktra1_travelagency
- **ORM:** Prisma

### Créer les tables

```bash
cd server
npx prisma generate
npx prisma db push
```

## 📦 Structure du projet

```
travel-agency/
├── src/              # Frontend React
├── server/           # Backend Express + Prisma
├── public/           # Assets statiques
└── dist/             # Build de production
```

## 🛠️ Technologies

### Frontend
- React 18
- React Router v6
- Vite
- CSS Modules

### Backend
- Node.js + Express
- Prisma ORM
- MySQL
- JWT Authentication
- bcryptjs

### Déploiement
- Frontend: Vercel / cPanel
- Backend: Vercel Serverless
- Database: MySQL cPanel

## 🧪 Build de production

```bash
# Frontend
npm run build
# Fichiers dans dist/

# Backend
cd server
vercel --prod
```

## 📞 Support

**Email:** simonahoulou@amaktravel.com
**Site:** https://amaktravel.com

## 📄 Licence

Propriétaire - AMAK Travel © 2024

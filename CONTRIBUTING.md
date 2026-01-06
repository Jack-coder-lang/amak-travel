# 🤝 Guide de contribution - AMAK Travel

Merci de vouloir contribuer au projet AMAK Travel!

## 🚀 Installation initiale

### 1. Cloner le dépôt

```bash
git clone https://github.com/VOTRE-USERNAME/travel-agency.git
cd travel-agency
```

### 2. Installer les dépendances

#### Frontend
```bash
npm install
```

#### Backend
```bash
cd server
npm install
```

### 3. Configurer les variables d'environnement

#### Frontend - Créer `.env` à la racine
```bash
cp .env.example .env
```

Modifier `.env`:
```env
VITE_API_URL=http://localhost:3001
VITE_FLIGHT_WIDGET_URL=https://amaktravel.com/flight_widget_iframe.php
```

#### Backend - Créer `server/.env`
```bash
cd server
cp .env.example .env
```

Modifier `server/.env`:
```env
DATABASE_URL="mysql://amaktra1_jack:Jack1dort@amaktravel.com:3306/amaktra1_travelagency"
JWT_SECRET="amak_travel_jwt_secret_super_securise_2024"
NODE_ENV="development"
```

**⚠️ IMPORTANT:** Demandez les vraies credentials au propriétaire du projet!

### 4. Configurer la base de données

```bash
cd server
npx prisma generate
npx prisma db push
```

### 5. Lancer l'application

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

### 6. Tester

Ouvrez http://localhost:5173 dans votre navigateur.

Connexion admin:
- **Email:** admin@amaktravel.com
- **Mot de passe:** admin123

---

## 📋 Workflow Git

### 1. Créer une branche pour votre fonctionnalité

```bash
# Mettre à jour main
git checkout main
git pull origin main

# Créer une nouvelle branche
git checkout -b feature/nom-de-la-fonctionnalite
```

**Convention de nommage des branches:**
- `feature/` - Nouvelle fonctionnalité (ex: `feature/add-payment`)
- `fix/` - Correction de bug (ex: `fix/login-error`)
- `docs/` - Documentation (ex: `docs/update-readme`)
- `refactor/` - Refactoring (ex: `refactor/auth-service`)

### 2. Faire vos modifications

Travaillez sur votre branche, faites des commits réguliers:

```bash
git add .
git commit -m "Description claire de vos changements"
```

**Convention de messages de commit:**
- `feat: Ajouter système de paiement` - Nouvelle fonctionnalité
- `fix: Corriger erreur de connexion` - Correction de bug
- `docs: Mettre à jour README` - Documentation
- `style: Améliorer design du dashboard` - Style/UI
- `refactor: Restructurer code auth` - Refactoring
- `test: Ajouter tests unitaires` - Tests

### 3. Pousser votre branche

```bash
git push origin feature/nom-de-la-fonctionnalite
```

### 4. Créer une Pull Request

1. Aller sur GitHub
2. Cliquer sur "Compare & pull request"
3. Remplir la description:
   - Qu'est-ce qui a été fait?
   - Pourquoi?
   - Comment tester?
4. Demander une review

### 5. Après merge

```bash
git checkout main
git pull origin main
git branch -d feature/nom-de-la-fonctionnalite
```

---

## 🏗️ Structure du projet

```
travel-agency/
├── src/                    # Frontend React
│   ├── components/        # Composants réutilisables
│   ├── pages/            # Pages de l'application
│   ├── context/          # Context API
│   └── assets/           # Images, styles
│
├── server/                # Backend Express
│   ├── routes/           # Routes API
│   ├── middleware/       # Middlewares
│   ├── prisma/          # Schéma Prisma
│   └── index.js         # Point d'entrée
│
└── Documentation         # README, DOCUMENTATION, etc.
```

Voir [STRUCTURE_PROJET.md](STRUCTURE_PROJET.md) pour plus de détails.

---

## 📝 Standards de code

### JavaScript/React

- Utiliser ES6+ (arrow functions, destructuring, etc.)
- Nommer les composants en PascalCase: `MyComponent.jsx`
- Nommer les fichiers utilitaires en camelCase: `authUtils.js`
- Utiliser des commentaires pour expliquer le "pourquoi", pas le "quoi"

**Exemple:**
```jsx
// ✅ Bon
function UserProfile({ user }) {
  // Charger les réservations au montage pour afficher l'historique
  useEffect(() => {
    fetchUserBookings();
  }, []);

  return <div>{user.name}</div>;
}

// ❌ Mauvais
function userprofile({ u }) {
  useEffect(() => {
    fetchUserBookings(); // Charger les réservations
  }, []);

  return <div>{u.name}</div>;
}
```

### Styles CSS

- Utiliser des classes descriptives
- Préférer les CSS Modules ou classes avec préfixe
- Mobile-first approach

### API Backend

- Routes RESTful:
  - `GET /api/resources` - Liste
  - `GET /api/resources/:id` - Détail
  - `POST /api/resources` - Créer
  - `PUT /api/resources/:id` - Mettre à jour
  - `DELETE /api/resources/:id` - Supprimer

- Toujours retourner un status HTTP approprié
- Gérer les erreurs avec try/catch

**Exemple:**
```javascript
// ✅ Bon
router.get('/bookings', async (req, res) => {
  try {
    const bookings = await prisma.bookings.findMany();
    res.json({ success: true, data: bookings });
  } catch (error) {
    console.error('Error fetching bookings:', error);
    res.status(500).json({
      success: false,
      error: 'Erreur lors de la récupération des réservations'
    });
  }
});
```

---

## 🧪 Tests

Avant de faire une Pull Request:

### 1. Tester manuellement
- Lancer l'application en local
- Tester votre fonctionnalité
- Tester les cas d'erreur
- Vérifier la responsive (mobile/desktop)

### 2. Vérifier la console
- Pas d'erreurs dans la console du navigateur
- Pas d'erreurs dans le terminal backend

### 3. Tester les API
Utiliser Postman ou curl:
```bash
# Tester une route
curl http://localhost:3001/api/test
```

---

## 📚 Documentation

### Mettre à jour la documentation

Si vous ajoutez une nouvelle fonctionnalité:
1. Mettre à jour [DOCUMENTATION.md](DOCUMENTATION.md)
2. Ajouter des commentaires dans le code
3. Mettre à jour le [README.md](README.md) si nécessaire

### Ajouter des commentaires

Expliquer les parties complexes:
```javascript
/**
 * Détecte le changement de hash dans l'iframe du widget
 * pour rediriger automatiquement vers la page de résultats.
 *
 * Problème: Le widget charge les résultats dans la même iframe
 * Solution: Polling toutes les 500ms pour détecter le hash
 */
const checkIframeHash = () => {
  // ...
};
```

---

## 🐛 Rapporter un bug

Utiliser les GitHub Issues avec ce template:

**Titre:** Description courte du bug

**Description:**
- Qu'est-ce qui s'est passé?
- Qu'est-ce qui devrait se passer?
- Comment reproduire?

**Environnement:**
- OS: Windows 11 / macOS / Linux
- Navigateur: Chrome 120 / Firefox 121
- Version: main / develop

**Screenshots:** (si applicable)

---

## ✨ Proposer une fonctionnalité

Créer une GitHub Issue avec:
- Description de la fonctionnalité
- Cas d'usage (pourquoi c'est utile?)
- Proposition d'implémentation (si vous en avez une idée)

---

## 🔒 Sécurité

### Ne JAMAIS commit:
- ❌ Fichiers `.env` avec mots de passe
- ❌ Clés API
- ❌ Credentials de base de données
- ❌ Tokens JWT
- ❌ Mots de passe SMTP

### Toujours vérifier avant de push:
```bash
git status
git diff
```

Si vous avez commit un secret par erreur:
1. Ne PAS push!
2. Supprimer le fichier du commit:
```bash
git reset HEAD~1
git add .env
git stash
git commit -m "Votre message"
```

---

## 💬 Communication

### Où demander de l'aide?

1. **GitHub Issues** - Pour les bugs et fonctionnalités
2. **Pull Request comments** - Pour discussions sur le code
3. **Email** - simonahoulou@amaktravel.com pour questions urgentes

### Code Review

Soyez constructif dans vos reviews:
- ✅ "Cette fonction pourrait être simplifiée en utilisant..."
- ✅ "Avez-vous testé le cas où..."
- ❌ "Ce code est mauvais"

---

## 🎯 Checklist avant Pull Request

- [ ] Le code fonctionne en local
- [ ] Aucune erreur dans la console
- [ ] Les tests passent (si applicable)
- [ ] La documentation est à jour
- [ ] Pas de fichiers sensibles (.env, etc.)
- [ ] Les commits ont des messages clairs
- [ ] La branche est à jour avec main

---

## 📖 Ressources utiles

- [Documentation complète](DOCUMENTATION.md)
- [Documentation du widget](WIDGET_DOCUMENTATION.md)
- [Structure du projet](STRUCTURE_PROJET.md)
- [React Documentation](https://react.dev)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Express Documentation](https://expressjs.com)

---

## 🙏 Questions?

N'hésitez pas à demander! Aucune question n'est bête.

Créez une GitHub Issue ou contactez-nous par email.

**Bonne contribution!** 🚀

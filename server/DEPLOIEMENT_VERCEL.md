# Déploiement du Backend sur Vercel

## Prérequis

1. Compte Vercel gratuit: https://vercel.com/signup
2. Compte SendGrid gratuit: https://signup.sendgrid.com/

## Étape 1: Créer un compte SendGrid

1. Allez sur https://signup.sendgrid.com/
2. Créez un compte gratuit (100 emails/jour gratuits)
3. Vérifiez votre email
4. Allez dans **Settings → API Keys**
5. Cliquez sur **Create API Key**
6. Nom: `AMAK Travel Backend`
7. Type: **Full Access**
8. Copiez la clé API (vous ne pourrez plus la voir après!)

## Étape 2: Vérifier un email expéditeur

1. Dans SendGrid, allez dans **Settings → Sender Authentication**
2. Cliquez sur **Verify a Single Sender**
3. Remplissez:
   - From Name: `AMAK Travel`
   - From Email: `contact@amaktravel.com` (ou un email que vous contrôlez)
   - Adresse, ville, pays, etc.
4. Vérifiez l'email en cliquant sur le lien reçu

## Étape 3: Déployer sur Vercel

### Option A: Via le site Vercel (Recommandé)

1. **Créer un compte GitHub** (si vous n'en avez pas):
   - Allez sur https://github.com/signup
   - Créez un compte

2. **Pousser votre code sur GitHub**:
   ```bash
   cd c:\Users\HP\Desktop\flight_widget\travel-agency\server
   git init
   git add .
   git commit -m "Initial backend commit"
   git branch -M main
   # Créez un repo sur GitHub puis:
   git remote add origin https://github.com/VOTRE_USERNAME/amaktravel-backend.git
   git push -u origin main
   ```

3. **Déployer sur Vercel**:
   - Allez sur https://vercel.com
   - Connectez-vous avec GitHub
   - Cliquez sur **Add New → Project**
   - Sélectionnez votre repo `amaktravel-backend`
   - Framework Preset: **Other**
   - Root Directory: Laissez vide ou `./`
   - Build Command: Laissez vide
   - Output Directory: Laissez vide

4. **Configurer les variables d'environnement**:
   - Dans les settings du projet, allez dans **Environment Variables**
   - Ajoutez:
     ```
     DATABASE_URL=mysql://amaktra1_travelag:@VOTRE_IP_CPANEL:3306/amaktra1_travelagency
     JWT_SECRET=votre_secret_jwt_super_securise_ici
     NODE_ENV=production
     SENDGRID_API_KEY=SG.xxxxxxxxxxxxxxxxxxxxxx (votre clé SendGrid)
     SENDGRID_FROM_EMAIL=contact@amaktravel.com
     ```

5. **Déployer**:
   - Cliquez sur **Deploy**
   - Attendez que le déploiement se termine
   - Vous obtiendrez une URL comme: `https://amaktravel-backend.vercel.app`

### Option B: Via CLI Vercel

1. **Installer Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Se connecter**:
   ```bash
   vercel login
   ```

3. **Déployer**:
   ```bash
   cd c:\Users\HP\Desktop\flight_widget\travel-agency\server
   vercel
   ```

4. **Configurer les variables d'environnement**:
   ```bash
   vercel env add DATABASE_URL
   vercel env add JWT_SECRET
   vercel env add SENDGRID_API_KEY
   vercel env add SENDGRID_FROM_EMAIL
   ```

5. **Redéployer avec les nouvelles variables**:
   ```bash
   vercel --prod
   ```

## Étape 4: Mettre à jour le Frontend

Dans votre frontend (sur cPanel), modifiez l'URL de l'API:

1. Créez/modifiez `src/config/api.js`:
   ```javascript
   export const API_URL = 'https://amaktravel-backend.vercel.app';
   ```

2. Utilisez cette URL dans vos appels API:
   ```javascript
   import { API_URL } from '../config/api';

   const response = await fetch(`${API_URL}/api/auth/login`, {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ email, password })
   });
   ```

## Étape 5: Tester

1. Testez l'API: `https://votre-backend.vercel.app/api/health`
2. Testez l'authentification depuis le frontend
3. Vérifiez que les emails sont envoyés

## Notes importantes

- **Base de données**: Vous devez exposer votre base de données MySQL de cPanel à Internet (avec les bonnes restrictions IP)
- **CORS**: Déjà configuré dans le backend
- **Logs**: Consultez les logs dans Vercel Dashboard → Deployments → Functions
- **Limites gratuites**:
  - Vercel: 100 GB bandwidth/mois, fonctions avec 10s timeout
  - SendGrid: 100 emails/jour

## Alternative: Base de données externe

Si vous ne pouvez pas exposer votre base de données cPanel, utilisez:
- **PlanetScale** (MySQL gratuit): https://planetscale.com/
- **Neon** (PostgreSQL gratuit): https://neon.tech/
- **Railway** (PostgreSQL/MySQL): https://railway.app/

## Support

En cas de problème:
1. Vérifiez les logs Vercel
2. Vérifiez les variables d'environnement
3. Testez la connexion à la base de données
4. Vérifiez que SendGrid fonctionne

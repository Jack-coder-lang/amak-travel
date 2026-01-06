# Backend Express.js - Widget Vcms

Ce backend Express.js remplace le code PHP pour intégrer le widget de réservation Vcms.

## Configuration

### Variables importantes dans `server/index.js` :
```javascript
const AFFILIATE_ID = 'b7b30accafcf61';
const FLIGHT_WIDGETS = [194506269, 81482072, 81482267, 81482242];
const VCMS_DOMAIN = 'vcms.eu';
```

## API Endpoints

### 1. Test du serveur
```
GET /api/test
```
Vérifie que le serveur fonctionne correctement.

### 2. Récupérer le widget
```
GET /api/widget
```
Récupère les sections HTML/CSS/JS du widget depuis Vcms (équivalent de `rwdGate->fetch()`).

**Réponse:**
```json
{
  "success": true,
  "sections": {
    "HEAD": "CSS du widget",
    "BODY": "HTML du formulaire de recherche",
    "FOOTER": "Scripts JavaScript",
    "widgets": {
      "194506269": "HTML du widget spécifique"
    }
  }
}
```

### 3. Rechercher des vols
```
POST /api/search
Content-Type: application/json

{
  "origin": "PAR",
  "destination": "NYC",
  "departDate": "2025-12-01",
  "returnDate": "2025-12-10",
  "passengers": 1,
  "tripType": "roundtrip"
}
```

### 4. Effectuer une réservation
```
POST /api/booking
Content-Type: application/json

{
  "flightId": "12345",
  "passengerInfo": { ... }
}
```

## Démarrage

### Option 1 : Serveur seul
```bash
npm run server
```
Le serveur démarre sur `http://localhost:3001`

### Option 2 : Frontend + Backend ensemble
```bash
npm run dev:full
```
- Frontend (Vite) : `http://localhost:5173`
- Backend (Express) : `http://localhost:3001`

## Architecture

```
server/
├── index.js          # Serveur Express principal
└── README.md         # Cette documentation
```

## Comparaison PHP vs Express.js

| Fonctionnalité PHP | Équivalent Express.js |
|-------------------|----------------------|
| `rwdGate->fetch()` | `fetchWidgets()` |
| `rwdGate->getSection()` | `parseSections()` |
| `$_POST` | `req.body` |
| `CURL` | `axios` |
| Sessions PHP | `cookieStore` Map |

## Notes importantes

1. **CORS** : Le serveur accepte les requêtes depuis `http://localhost:5173` (frontend Vite)
2. **Cookies** : Gestion des cookies pour maintenir la session avec Vcms
3. **Timeout** : 30 secondes pour les requêtes vers Vcms
4. **Parsing** : Les sections HTML sont extraites via regex (comme dans le PHP)

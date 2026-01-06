# 🛫 Documentation du Widget de Recherche de Vols

## 📋 Table des matières
1. [Vue d'ensemble](#vue-densemble)
2. [Configuration technique](#configuration-technique)
3. [Fonctionnement détaillé](#fonctionnement-détaillé)
4. [Intégration dans le projet](#intégration-dans-le-projet)
5. [Flux de données](#flux-de-données)
6. [Personnalisation](#personnalisation)
7. [Débogage](#débogage)
8. [FAQ](#faq)

---

## 🎯 Vue d'ensemble

Le widget de recherche de vols est un système tiers fourni par **Sabre/Vcms** qui permet aux utilisateurs de rechercher et réserver des vols directement depuis votre site web.

### Caractéristiques principales:
- ✅ Recherche de vols en temps réel
- ✅ Support des vols aller simple et aller-retour
- ✅ Sélection du nombre de passagers
- ✅ Affichage des prix en temps réel
- ✅ Processus de réservation intégré
- ✅ Support multilingue
- ✅ Responsive design

---

## ⚙️ Configuration technique

### Identifiants d'affiliation

```javascript
AFFILIATE_ID: '387d1887b1c03a'
WIDGET_ID: 171728100
DOMAIN: 'vcms.eu'
```

### URLs du widget

**Hébergement cPanel:**
```
Base URL: https://amaktravel.com/flight_widget/
```

**Fichiers du widget sur cPanel:**
```
/public_html/flight_widget/
├── index.html                 # Point d'entrée du widget
├── css/
│   ├── widget-main.css       # Styles principaux
│   └── responsive.css        # Styles responsive
├── js/
│   ├── widget-core.js        # Logique principale
│   ├── search-handler.js     # Gestion des recherches
│   └── results-handler.js    # Gestion des résultats
└── images/                    # Assets du widget
```

### API Vcms

**Endpoint principal:**
```
https://vcms.eu/rwd/gate.php?affiliate=387d1887b1c03a&widgets=171728100
```

**Paramètres:**
- `affiliate`: Votre ID d'affilié
- `widgets`: ID du widget (peut être une liste séparée par des virgules)

---

## 🔄 Fonctionnement détaillé

### Phase 1: Chargement du formulaire de recherche

#### 1.1 Intégration dans la page d'accueil

**Fichier:** `src/pages/Home.jsx`

```jsx
<div className="widget-container">
  <iframe
    ref={iframeRef}
    src="https://amaktravel.com/flight_widget/"
    style={{
      width: '100%',
      minHeight: '700px',
      height: 'auto',
      border: 'none',
      display: 'block',
      overflow: 'auto'
    }}
    title="Flight Search Widget"
    allow="fullscreen"
  />
</div>
```

**Pourquoi une iframe?**
- ✅ Isolation CSS: Le style du widget n'affecte pas le reste du site
- ✅ Isolation JavaScript: Pas de conflits avec le code React
- ✅ Sécurité: Le widget s'exécute dans un contexte isolé
- ✅ Performance: Chargement asynchrone

#### 1.2 Contenu du formulaire

Le widget affiche un formulaire avec:
- **Ville de départ** (Autocomplete avec codes IATA)
- **Ville d'arrivée** (Autocomplete avec codes IATA)
- **Date de départ** (Datepicker)
- **Date de retour** (Datepicker, optionnel)
- **Nombre de passagers** (Adultes, enfants, bébés)
- **Classe de voyage** (Économique, Affaires, Première)
- **Type de vol** (Aller simple, Aller-retour)

### Phase 2: Recherche de vols

#### 2.1 Soumission du formulaire

Lorsque l'utilisateur clique sur "Chercher" ou "Search":

```javascript
// Dans le widget (widget-core.js)
function submitSearch(formData) {
  // 1. Valider les données
  if (!validateSearchCriteria(formData)) {
    showError("Veuillez remplir tous les champs requis");
    return;
  }

  // 2. Construire l'URL de recherche
  const searchParams = {
    affiliate: '387d1887b1c03a',
    widget: '171728100',
    from: formData.origin,      // Ex: PAR
    to: formData.destination,   // Ex: NYC
    depart_date: formData.departDate,  // Ex: 2024-06-15
    return_date: formData.returnDate,  // Ex: 2024-06-22
    adults: formData.adults,
    children: formData.children,
    infants: formData.infants,
    class: formData.cabinClass
  };

  // 3. Envoyer la requête au serveur Vcms
  const url = buildSearchUrl(searchParams);
  window.location.href = url;
}
```

#### 2.2 Génération du hash de recherche

Vcms génère un **hash unique** pour chaque recherche:

```
Format: {WIDGET_ID}-{SEARCH_ID}
Exemple: 171728100-0
         171728100-1
         171728100-2
```

Ce hash est ajouté à l'URL:
```
https://amaktravel.com/flight_widget/#171728100-0
```

### Phase 3: Détection de la recherche et redirection

#### 3.1 Surveillance de l'iframe

**Fichier:** `src/pages/Home.jsx`

```jsx
useEffect(() => {
  const iframe = iframeRef.current;
  if (!iframe) return;

  // Fonction pour vérifier le hash de l'iframe
  const checkIframeHash = () => {
    try {
      const iframeWindow = iframe.contentWindow;
      const hash = iframeWindow.location.hash;

      // Détecter si un hash de résultat est présent
      if (hash && hash.includes('171728100-')) {
        console.log('✈️ Recherche détectée, hash:', hash);

        // Rediriger vers la page de résultats
        navigate(`/flight-results${hash}`);
      }
    } catch (error) {
      // Erreur CORS si iframe et page parent sont sur des domaines différents
      console.log('Cross-origin access prevented');
    }
  };

  // Vérifier périodiquement (toutes les 500ms)
  const interval = setInterval(checkIframeHash, 500);

  // Écouter l'événement load de l'iframe
  iframe.addEventListener('load', checkIframeHash);

  return () => {
    clearInterval(interval);
    iframe.removeEventListener('load', checkIframeHash);
  };
}, [navigate]);
```

**Comment ça marche:**
1. Un intervalle vérifie toutes les 500ms si un hash est présent dans l'URL de l'iframe
2. Si un hash correspondant au widget est détecté (`171728100-X`)
3. L'utilisateur est automatiquement redirigé vers `/flight-results#171728100-X`

#### 3.2 Pourquoi cette approche?

**Problème:** Le widget charge les résultats dans la même iframe, mais nous voulons une page dédiée.

**Solution:** Détecter le changement d'URL dans l'iframe et rediriger l'utilisateur.

**Alternatives considérées:**
- ❌ `postMessage()`: Le widget ne supporte pas cette API
- ❌ Événements personnalisés: Nécessiterait de modifier le code du widget
- ✅ Polling du hash: Simple et efficace

### Phase 4: Affichage des résultats

#### 4.1 Page de résultats

**Fichier:** `src/pages/FlightResults.jsx`

```jsx
function FlightResults() {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [widgetContent, setWidgetContent] = useState(null);

  // Extraire le hash de l'URL
  const hash = location.hash; // Ex: #171728100-0

  useEffect(() => {
    const fetchFlightResults = async () => {
      setLoading(true);
      setError(null);

      try {
        // Vérifier si on a un hash (ID de résultat)
        if (!hash || hash.length === 0) {
          // Pas de hash = pas de résultats à afficher
          console.log('⚠️ Aucun hash détecté');
          setLoading(false);
          setWidgetContent(null);
          return;
        }

        // Simuler un délai pour l'UX
        await new Promise(resolve => setTimeout(resolve, 500));

        // Marquer comme chargé - l'iframe affichera les résultats
        setWidgetContent({ loaded: true });
        setLoading(false);
      } catch (err) {
        console.error('❌ Erreur:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchFlightResults();
  }, [hash]);

  // Si pas de hash, afficher un message
  if (!loading && !error && !widgetContent) {
    return (
      <div className="no-results">
        <div className="no-results-icon">✈️</div>
        <h2>Aucune recherche en cours</h2>
        <p>Veuillez effectuer une recherche de vol depuis la page d'accueil</p>
        <button
          className="modify-search-btn"
          onClick={() => navigate('/')}
        >
          Retour à la page d'accueil
        </button>
      </div>
    );
  }

  // Afficher l'iframe avec les résultats
  return (
    <div className="flight-results-page">
      <div className="results-header">
        <h1>Résultats de recherche</h1>
        <button
          className="modify-search-btn"
          onClick={() => navigate('/')}
        >
          Modifier la recherche
        </button>
      </div>

      {loading && (
        <div className="loading-results">
          <div className="spinner"></div>
          <p>Chargement des résultats...</p>
        </div>
      )}

      {error && (
        <div className="error-message">
          <p>❌ Erreur: {error}</p>
          <button onClick={() => navigate('/')}>
            Retour à la recherche
          </button>
        </div>
      )}

      {widgetContent && (
        <div className="widget-results-container">
          <iframe
            src={`https://amaktravel.com/flight_widget/${hash}`}
            style={{
              width: '100%',
              minHeight: '800px',
              border: 'none'
            }}
            title="Flight Results"
          />
        </div>
      )}
    </div>
  );
}
```

#### 4.2 Contenu des résultats

Le widget affiche:
- **Liste des vols disponibles** avec prix
- **Filtres**: Prix, durée, escales, horaires, compagnies
- **Tri**: Prix croissant/décroissant, durée, horaires
- **Détails du vol**: Numéros de vol, horaires exacts, durée, escales
- **Bouton de réservation** pour chaque vol

---

## 🔗 Flux de données complet

```
┌─────────────────────────────────────────────────────────────────────┐
│                          1. PAGE D'ACCUEIL                          │
│                     https://amaktravel.com/                         │
│                                                                     │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │  Iframe Widget                                                │ │
│  │  https://amaktravel.com/flight_widget/                        │ │
│  │                                                               │ │
│  │  [Formulaire de recherche]                                    │ │
│  │  Départ: Paris                                                │ │
│  │  Arrivée: New York                                            │ │
│  │  Date départ: 15/06/2024                                      │ │
│  │  [Bouton: Chercher]                                           │ │
│  └───────────────────────────────────────────────────────────────┘ │
│                                                                     │
│                              ↓ Clic sur "Chercher"                 │
└─────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────┐
│                      2. SERVEUR VCMS                                │
│                    https://vcms.eu/                                 │
│                                                                     │
│  1. Reçoit les critères de recherche                                │
│  2. Interroge les API des compagnies aériennes                      │
│  3. Agrège et trie les résultats                                    │
│  4. Génère un hash unique: 171728100-0                              │
│  5. Redirige vers:                                                  │
│     https://amaktravel.com/flight_widget/#171728100-0               │
└─────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────┐
│                   3. DÉTECTION DU HASH                              │
│                   (JavaScript dans Home.jsx)                        │
│                                                                     │
│  ┌────────────────────────────────────────┐                        │
│  │ Intervalle toutes les 500ms:           │                        │
│  │ - Vérifie iframe.contentWindow.hash    │                        │
│  │ - Hash détecté: #171728100-0           │                        │
│  │ - Déclenche la redirection             │                        │
│  └────────────────────────────────────────┘                        │
│                                                                     │
│                        ↓ navigate('/flight-results#171728100-0')   │
└─────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────┐
│                    4. PAGE DE RÉSULTATS                             │
│              https://amaktravel.com/flight-results#171728100-0      │
│                                                                     │
│  [Bouton: Modifier la recherche]                                   │
│                                                                     │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │  Iframe Widget avec résultats                                 │ │
│  │  https://amaktravel.com/flight_widget/#171728100-0            │ │
│  │                                                               │ │
│  │  Vol 1: AF123 - Paris → New York - 599€                       │ │
│  │  Vol 2: UA456 - Paris → New York - 650€                       │ │
│  │  Vol 3: BA789 - Paris → New York - 575€                       │ │
│  │  ...                                                          │ │
│  │                                                               │ │
│  │  [Boutons: Réserver pour chaque vol]                          │ │
│  └───────────────────────────────────────────────────────────────┘ │
│                                                                     │
│                      ↓ Clic sur "Réserver"                          │
└─────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────┐
│                     5. PROCESSUS DE RÉSERVATION                     │
│                    (Géré entièrement par Vcms)                      │
│                                                                     │
│  1. Formulaire passager(s)                                          │
│  2. Options (bagages, sièges, assurances)                           │
│  3. Paiement sécurisé                                               │
│  4. Confirmation et e-ticket                                        │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 🎨 Personnalisation

### Styles CSS

Le widget peut être personnalisé via CSS. Créer un fichier `widget-custom.css`:

```css
/* Personnalisation du widget */

/* Couleurs principales */
:root {
  --widget-primary-color: #2563eb;
  --widget-secondary-color: #1e40af;
  --widget-text-color: #1f2937;
  --widget-border-color: #e5e7eb;
}

/* Boutons */
.widget-search-button {
  background-color: var(--widget-primary-color) !important;
  border-radius: 8px !important;
  font-weight: 600 !important;
  padding: 12px 24px !important;
}

.widget-search-button:hover {
  background-color: var(--widget-secondary-color) !important;
  transform: translateY(-2px);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

/* Champs de formulaire */
.widget-input {
  border: 2px solid var(--widget-border-color) !important;
  border-radius: 6px !important;
  padding: 10px 12px !important;
  font-size: 14px !important;
}

.widget-input:focus {
  border-color: var(--widget-primary-color) !important;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
}

/* Résultats */
.flight-card {
  border: 1px solid var(--widget-border-color);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 12px;
  transition: all 0.3s ease;
}

.flight-card:hover {
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

/* Prix */
.flight-price {
  color: var(--widget-primary-color);
  font-size: 24px;
  font-weight: 700;
}
```

### Configuration JavaScript

**Modifier les options du widget:**

```javascript
// Dans public_html/flight_widget/config.js
window.WIDGET_CONFIG = {
  // Langue par défaut
  defaultLanguage: 'fr',

  // Devise par défaut
  defaultCurrency: 'EUR',

  // Nombre de résultats par page
  resultsPerPage: 20,

  // Afficher les vols avec escales
  showConnectingFlights: true,

  // Nombre maximum d'escales
  maxStops: 2,

  // Classes de voyage disponibles
  cabinClasses: ['economy', 'business', 'first'],

  // Durée maximale de recherche (ms)
  searchTimeout: 30000,

  // Activer le mode debug
  debug: false
};
```

---

## 🐛 Débogage

### Console du navigateur

**Activer le mode debug:**

```javascript
// Dans la console du navigateur
localStorage.setItem('widget_debug', 'true');
location.reload();
```

**Logs utiles:**

```javascript
// Voir les paramètres de recherche
console.log('Search params:', widget.getSearchParams());

// Voir les résultats
console.log('Results:', widget.getResults());

// Voir le hash actuel
console.log('Current hash:', window.location.hash);
```

### Erreurs courantes

#### 1. Widget ne s'affiche pas

**Symptômes:**
- Iframe vide
- Erreur CORS dans la console

**Solutions:**
```javascript
// Vérifier que l'URL est accessible
fetch('https://amaktravel.com/flight_widget/')
  .then(res => console.log('Widget accessible:', res.ok))
  .catch(err => console.error('Widget inaccessible:', err));

// Vérifier les en-têtes CORS
// Sur cPanel, ajouter dans .htaccess du widget:
Header set Access-Control-Allow-Origin "*"
Header set Access-Control-Allow-Methods "GET, POST, OPTIONS"
```

#### 2. Hash non détecté

**Symptômes:**
- Pas de redirection vers `/flight-results`
- Hash présent dans l'URL de l'iframe mais pas détecté

**Solutions:**
```javascript
// Vérifier manuellement le hash
const iframe = document.querySelector('iframe');
console.log('Iframe hash:', iframe.contentWindow.location.hash);

// Si erreur CORS, augmenter l'intervalle de polling
const interval = setInterval(checkHash, 1000); // Au lieu de 500ms
```

#### 3. Résultats ne s'affichent pas

**Symptômes:**
- Page `/flight-results` chargée mais iframe vide
- Message "Aucune recherche en cours"

**Solutions:**
```javascript
// Vérifier que le hash est présent
console.log('Location hash:', window.location.hash);

// Vérifier l'URL de l'iframe
const iframe = document.querySelector('iframe');
console.log('Iframe src:', iframe.src);

// S'assurer que l'URL inclut le hash
const correctUrl = `https://amaktravel.com/flight_widget/${window.location.hash}`;
iframe.src = correctUrl;
```

#### 4. Redirection en boucle

**Symptômes:**
- Page se recharge constamment
- Passe de `/` à `/flight-results` en boucle

**Solutions:**
```javascript
// Ajouter une condition pour éviter les boucles
let redirecting = false;

const checkIframeHash = () => {
  if (redirecting) return;

  const hash = iframe.contentWindow.location.hash;
  if (hash && hash.includes('171728100-')) {
    redirecting = true;
    navigate(`/flight-results${hash}`);
  }
};
```

### Outils de diagnostic

**Créer un fichier `widget-diagnostic.js`:**

```javascript
// Diagnostic du widget
function diagnoseWidget() {
  const results = {
    iframe: {},
    widget: {},
    api: {}
  };

  // Vérifier l'iframe
  const iframe = document.querySelector('iframe[title="Flight Search Widget"]');
  results.iframe.found = !!iframe;
  results.iframe.src = iframe?.src;

  try {
    results.iframe.hash = iframe?.contentWindow.location.hash;
    results.iframe.accessible = true;
  } catch (e) {
    results.iframe.accessible = false;
    results.iframe.error = 'CORS blocked';
  }

  // Vérifier l'URL du widget
  fetch('https://amaktravel.com/flight_widget/')
    .then(res => {
      results.widget.accessible = res.ok;
      results.widget.status = res.status;
    });

  // Vérifier l'API Vcms
  fetch('https://vcms.eu/rwd/gate.php?affiliate=387d1887b1c03a&widgets=171728100')
    .then(res => {
      results.api.accessible = res.ok;
      results.api.status = res.status;
    });

  // Afficher les résultats après 2 secondes
  setTimeout(() => {
    console.log('=== DIAGNOSTIC DU WIDGET ===');
    console.table(results);
  }, 2000);
}

// Lancer le diagnostic
diagnoseWidget();
```

---

## ❓ FAQ

### Q1: Puis-je modifier l'apparence du widget?
**R:** Oui, via CSS personnalisé. Cependant, certaines parties du widget sont en Shadow DOM et ne peuvent pas être stylisées.

### Q2: Le widget fonctionne-t-il hors ligne?
**R:** Non, le widget nécessite une connexion internet pour interroger les API des compagnies aériennes en temps réel.

### Q3: Puis-je utiliser plusieurs widgets sur la même page?
**R:** Oui, mais chaque widget doit avoir un ID unique. Contactez Vcms pour obtenir des IDs supplémentaires.

### Q4: Les prix affichés sont-ils les prix finaux?
**R:** Les prix affichés incluent généralement les taxes, mais peuvent exclure certains frais (bagages, sièges). Le prix final est confirmé lors de la réservation.

### Q5: Puis-je récupérer les données de recherche de l'utilisateur?
**R:** Les données sont dans l'URL du widget sous forme de paramètres. Exemple:
```javascript
const url = new URL(iframe.src);
const from = url.searchParams.get('from');
const to = url.searchParams.get('to');
```

### Q6: Comment tester le widget en local?
**R:** Le widget nécessite HTTPS. Utilisez ngrok ou un tunnel similaire:
```bash
npx ngrok http 5173
```
Puis utilisez l'URL HTTPS fournie.

### Q7: Le widget supporte-t-il les vols multi-destinations?
**R:** Non, actuellement seuls les vols aller simple et aller-retour sont supportés. Pour les multi-destinations, contactez Vcms.

### Q8: Comment gérer les erreurs de l'API?
**R:** Le widget gère automatiquement les erreurs. Pour les capturer dans votre application:
```javascript
window.addEventListener('message', (event) => {
  if (event.data.type === 'widget_error') {
    console.error('Widget error:', event.data.error);
    showErrorMessage(event.data.error);
  }
});
```

### Q9: Puis-je désactiver certaines compagnies aériennes?
**R:** Oui, via la configuration JavaScript:
```javascript
window.WIDGET_CONFIG = {
  excludedAirlines: ['AF', 'LH'], // Codes IATA
};
```

### Q10: Comment suivre les conversions (analytics)?
**R:** Écoutez l'événement de réservation:
```javascript
window.addEventListener('message', (event) => {
  if (event.data.type === 'booking_completed') {
    // Envoyer à Google Analytics
    gtag('event', 'purchase', {
      transaction_id: event.data.bookingNumber,
      value: event.data.price,
      currency: 'EUR'
    });
  }
});
```

---

## 📞 Support technique

### Vcms Support
- **Email:** support@vcms.eu
- **Documentation:** https://docs.vcms.eu/
- **Status:** https://status.vcms.eu/

### AMAK Travel Support
- **Email:** simonahoulou@amaktravel.com
- **Site:** https://amaktravel.com

---

## 📝 Changelog

### Version 2.0 (Actuelle)
- ✅ Intégration complète avec React Router
- ✅ Détection automatique des recherches
- ✅ Page dédiée aux résultats
- ✅ Animation de chargement
- ✅ Gestion des erreurs améliorée

### Version 1.0
- ✅ Intégration basique du widget
- ✅ Formulaire de recherche fonctionnel
- ✅ Affichage des résultats dans l'iframe

---

## 🔐 Sécurité

### Bonnes pratiques

1. **Ne jamais exposer les clés API** dans le code frontend
2. **Valider les données utilisateur** avant de les envoyer au widget
3. **Utiliser HTTPS** pour toutes les communications
4. **Implémenter CSP** (Content Security Policy):

```html
<meta http-equiv="Content-Security-Policy"
      content="frame-src https://amaktravel.com https://vcms.eu;
               script-src 'self' 'unsafe-inline' https://vcms.eu;">
```

5. **Surveiller les logs** pour détecter les abus

---

Cette documentation couvre tous les aspects techniques du widget. Pour toute question supplémentaire, référez-vous à la documentation principale du projet ou contactez le support.

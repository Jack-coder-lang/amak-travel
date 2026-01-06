import express from 'express';
import cors from 'cors';
import axios from 'axios';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import authRoutes from './routes/auth.js'; // Version avec base de données MySQL
// import authRoutes from './routes/auth-temp.js'; // Version temporaire sans DB (désactivée)
import bookingRoutes from './routes/bookings.js';
import destinationRoutes from './routes/destinations.js';
import adminRoutes from './routes/admin.js';
import reviewRoutes from './routes/reviews.js';
import contactRoutes from './routes/contact.js';

dotenv.config();

// Pour obtenir __dirname avec ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Configuration Vcms
const AFFILIATE_ID = '387d1887b1c03a';
const FLIGHT_WIDGETS = [171728100];
const VCMS_DOMAIN = 'vcms.eu';

// Middleware
// CORS configuration - prefer explicit origin in production
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';
const ALLOWED_DOMAINS = [
  'amaktravelagency.com',
  'www.amaktravelagency.com',
  'amaktravel.com',
  'www.amaktravel.com'
];

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin like mobile apps or curl
    if (!origin) return callback(null, true);

    // Allow explicit frontend origin or localhost during development
    if (origin === FRONTEND_ORIGIN || origin.includes('localhost')) {
      return callback(null, true);
    }

    // Allow Vercel deployments
    if (origin.endsWith('.vercel.app')) {
      return callback(null, true);
    }

    // Allow cPanel domain (amaktravelagency.com)
    const originUrl = new URL(origin);
    if (ALLOWED_DOMAINS.includes(originUrl.hostname)) {
      return callback(null, true);
    }

    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true
}));

// Parse JSON bodies and convert parser errors into JSON responses
app.use(express.json());
app.use((err, req, res, next) => {
  if (err && err.type === 'entity.parse.failed') {
    // Body parser (express.json) failed to parse JSON
    console.error('Invalid JSON received:', err.message);
    return res.status(400).json({ error: 'Invalid JSON payload' });
  }
  return next(err);
});

app.use(cookieParser());

// Store pour les cookies (simulation de session PHP)
const cookieStore = new Map();

/**
 * Fonction principale pour récupérer les widgets depuis Vcms
 * Équivalent de rwdGate->fetch()
 */
async function fetchWidgets(affiliateId, widgetIds) {
  try {
    const widgetParam = widgetIds.join(',');
    const url = `https://${VCMS_DOMAIN}/rwd/gate.php?affiliate=${affiliateId}&widgets=${widgetParam}`;

    console.log('Fetching widgets from:', url);

    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      maxRedirects: 5,
      timeout: 30000
    });

    return response.data;
  } catch (error) {
    console.error('Error fetching widgets:', error.message);
    throw error;
  }
}

/**
 * Parser les sections du widget (HEAD, BODY, FOOTER)
 * Équivalent de rwdGate->getSection()
 */
function parseSections(htmlContent) {
  const sections = {
    HEAD: '',
    BODY: '',
    FOOTER: '',
    widgets: {}
  };

  // Extraire la section HEAD (CSS)
  const headMatch = htmlContent.match(/<!--\s*HEAD\s*-->([\s\S]*?)<!--\s*\/HEAD\s*-->/i);
  if (headMatch) {
    sections.HEAD = headMatch[1].trim();
  }

  // Extraire la section BODY (formulaire de recherche)
  const bodyMatch = htmlContent.match(/<!--\s*BODY\s*-->([\s\S]*?)<!--\s*\/BODY\s*-->/i);
  if (bodyMatch) {
    sections.BODY = bodyMatch[1].trim();
  }

  // Extraire la section FOOTER (scripts JS)
  const footerMatch = htmlContent.match(/<!--\s*FOOTER\s*-->([\s\S]*?)<!--\s*\/FOOTER\s*-->/i);
  if (footerMatch) {
    sections.FOOTER = footerMatch[1].trim();
  }

  // Extraire les sections de widgets individuels
  FLIGHT_WIDGETS.forEach(widgetId => {
    const widgetRegex = new RegExp(`<!--\\s*${widgetId}\\s*-->([\\s\\S]*?)<!--\\s*\\/${widgetId}\\s*-->`, 'i');
    const widgetMatch = htmlContent.match(widgetRegex);
    if (widgetMatch) {
      sections.widgets[widgetId] = widgetMatch[1].trim();
    }
  });

  return sections;
}

/**
 * Route pour récupérer le widget complet
 * GET /api/widget
 */
app.get('/api/widget', async (req, res) => {
  try {
    const htmlContent = await fetchWidgets(AFFILIATE_ID, FLIGHT_WIDGETS);
    const sections = parseSections(htmlContent);

    res.json({
      success: true,
      sections: sections
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Failed to fetch widget',
      message: error.message
    });
  }
});

/**
 * Route pour effectuer une recherche de vols
 * POST /api/search
 */
app.post('/api/search', async (req, res) => {
  try {
    const { origin, destination, departDate, returnDate, passengers, tripType } = req.body;

    // Construire l'URL de recherche Vcms
    const searchParams = new URLSearchParams({
      affiliate: AFFILIATE_ID,
      from: origin,
      to: destination,
      depart_date: departDate,
      return_date: returnDate || '',
      adults: passengers || 1,
      trip_type: tripType || 'roundtrip'
    });

    const searchUrl = `https://${VCMS_DOMAIN}/search?${searchParams.toString()}`;

    console.log('Search URL:', searchUrl);

    const response = await axios.get(searchUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    // Parser les résultats (à adapter selon le format de réponse Vcms)
    res.json({
      success: true,
      results: response.data,
      searchUrl: searchUrl
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Search failed',
      message: error.message
    });
  }
});

/**
 * Route pour effectuer une réservation
 * POST /api/booking
 */
app.post('/api/booking', async (req, res) => {
  try {
    const bookingData = req.body;

    // Envoyer la réservation à Vcms
    const bookingUrl = `https://${VCMS_DOMAIN}/booking`;

    const response = await axios.post(bookingUrl, {
      affiliate: AFFILIATE_ID,
      ...bookingData
    }, {
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    res.json({
      success: true,
      booking: response.data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Booking failed',
      message: error.message
    });
  }
});

/**
 * Route racine - Documentation API
 * GET /
 */
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Travel Agency API',
    version: '1.0.0',
    endpoints: {
      test: 'GET /api/test',
      widget: 'GET /api/widget',
      search: 'POST /api/search',
      booking: 'POST /api/booking',
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login',
        verify: 'GET /api/auth/verify'
      },
      destinations: {
        all: 'GET /api/destinations',
        featured: 'GET /api/destinations/featured'
      },
      bookings: {
        create: 'POST /api/bookings',
        myBookings: 'GET /api/bookings/my-bookings',
        all: 'GET /api/bookings/all (admin)'
      },
      reviews: {
        all: 'GET /api/reviews',
        create: 'POST /api/reviews',
        myReviews: 'GET /api/reviews/my-reviews',
        pending: 'GET /api/reviews/admin/pending (admin)'
      },
      admin: {
        stats: 'GET /api/admin/stats',
        users: 'GET /api/admin/users'
      }
    }
  });
});

/**
 * Route de test
 * GET /api/test
 */
app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: 'Express backend is running!',
    config: {
      affiliateId: AFFILIATE_ID,
      widgets: FLIGHT_WIDGETS,
      domain: VCMS_DOMAIN
    }
  });
});

// Routes d'authentification
app.use('/api/auth', authRoutes);

// Routes de réservations
app.use('/api/bookings', bookingRoutes);

// Routes des destinations
app.use('/api/destinations', destinationRoutes);

// Routes admin
app.use('/api/admin', adminRoutes);

// Routes des avis
app.use('/api/reviews', reviewRoutes);

// Contact routes
app.use('/api/contact', contactRoutes);

// Export pour Vercel serverless
export default app;

// Pour développement local uniquement
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`\n🚀 Express server running on http://localhost:${PORT}`);
    console.log(`📡 API endpoints:`);
    console.log(`   - GET  /api/test`);
    console.log(`   - GET  /api/widget`);
    console.log(`   - POST /api/search`);
    console.log(`   - POST /api/booking`);
    console.log(`\n🔐 Authentication endpoints:`);
    console.log(`   - POST /api/auth/register`);
    console.log(`   - POST /api/auth/login`);
    console.log(`   - GET  /api/auth/verify`);
    console.log(`\n📚 Bookings endpoints:`);
    console.log(`   - POST /api/bookings`);
    console.log(`   - GET  /api/bookings/my-bookings`);
    console.log(`   - GET  /api/bookings/all (admin)`);
    console.log(`\n🌍 Destinations endpoints:`);
    console.log(`   - GET  /api/destinations`);
    console.log(`   - GET  /api/destinations/featured`);
    console.log(`\n👑 Admin endpoints:`);
    console.log(`   - GET  /api/admin/stats`);
    console.log(`   - GET  /api/admin/users`);
    console.log(`\n⭐ Reviews endpoints:`);
    console.log(`   - GET  /api/reviews`);
    console.log(`   - POST /api/reviews (authenticated)`);
    console.log(`   - GET  /api/reviews/my-reviews (authenticated)`);
    console.log(`   - GET  /api/reviews/admin/pending (admin)\n`);
  });
}

// Configuration de l'application
const config = {
  // URL de l'API (SANS le suffixe /api car le backend sert déjà les routes avec /api)
  // En développement : http://localhost:3001
  // En production : configuré via VITE_API_URL
  API_URL: import.meta.env.VITE_API_URL || 'http://localhost:3001',

  // Autres configurations
  APP_NAME: 'AMAK Travel Agency',
  APP_VERSION: '1.0.0',
};

export default config;

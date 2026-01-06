// Configuration de l'URL de l'API backend

// Toujours utiliser Vercel (développement et production)
export const API_URL = import.meta.env.VITE_API_URL || 'https://server-6tojk4ttb-jackgaranet12-5928s-projects.vercel.app';

// Helper pour faire des requêtes API
export async function apiRequest(endpoint, options = {}) {
  const url = `${API_URL}${endpoint}`;

  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  // Ajouter le token d'authentification si disponible
  const token = localStorage.getItem('token');
  if (token) {
    defaultOptions.headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, { ...defaultOptions, ...options });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || 'Une erreur est survenue');
  }

  return response.json();
}

export default { API_URL, apiRequest };

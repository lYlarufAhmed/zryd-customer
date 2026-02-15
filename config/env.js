/**
 * Environment Configuration for ZRYD Customer App
 * 
 * This file exports environment variables using Expo Constants.
 * Environment variables are loaded from .env file during development
 * and from app.json extra config during builds.
 */

import Constants from 'expo-constants';

// Helper function to get env variable with fallback
const getEnvVar = (key, fallback = '') => {
  // In development, Expo can load from .env if configured
  // In production, values come from app.json extra config
  return Constants.expoConfig?.extra?.[key] || process.env[key] || fallback;
};

export const ENV_CONFIG = {
  // API Configuration
  ZRYD_API_BASE_URL: getEnvVar('ZRYD_API_BASE_URL', 'https://x5uk-6qv5-rgut.n7c.xano.io/api:Sel4O0YE'),
  ZRYD_API_ENV: getEnvVar('ZRYD_API_ENV', 'Production'),
  
  // Third-Party API Keys
  VERIFF_API_KEY: getEnvVar('VERIFF_API_KEY', '0addd0f3-a2e1-4c21-8f96-3d68af21cdd0'),
  GOOGLE_MAPS_API_KEY_IOS: getEnvVar('GOOGLE_MAPS_API_KEY_IOS', 'AIzaSyBNA1b_QYmM0YcVSlW5JyxU1eXX0yx0BD0'),
  GOOGLE_MAPS_API_KEY_ANDROID: getEnvVar('GOOGLE_MAPS_API_KEY_ANDROID', 'AIzaSyCP896SOtDj6k5nGs82yvykHXDoBVySKYw'),
  
  // Optional Services
  SQUARE_APP_ID: getEnvVar('SQUARE_APP_ID', ''),
  LUMINO_TOKEN: getEnvVar('LUMINO_TOKEN', 'vly4q.VpS5hYqvqryg_qYZyjc1_FM1pJuOVNfu'),
};

// Export individual variables for convenience
export const {
  ZRYD_API_BASE_URL,
  ZRYD_API_ENV,
  VERIFF_API_KEY,
  GOOGLE_MAPS_API_KEY_IOS,
  GOOGLE_MAPS_API_KEY_ANDROID,
  SQUARE_APP_ID,
  LUMINO_TOKEN,
} = ENV_CONFIG;

export default ENV_CONFIG;

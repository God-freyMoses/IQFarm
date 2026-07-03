// API Configuration
const API_CONFIG = {
  PRODUCTION_URL: "https://agrisync-f1ut.onrender.com",
  DEVELOPMENT_URL: "http://localhost:8000",
  getApiUrl: () => {
    if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
      return API_CONFIG.PRODUCTION_URL;
    }
    return API_CONFIG.DEVELOPMENT_URL;
  }
};

export const API_URL = API_CONFIG.getApiUrl();

export const ENDPOINTS = {
  PREDICT_DISEASE: `${API_URL}/predict`,
  PREDICT_SOIL: `${API_URL}/predict-soil`,
  MARKET_PREDICTIONS: `${API_URL}/market-predictions`,
  WEATHER_FORECAST: `${API_URL}/weather/forecast`,
  AUTH_REGISTER: `${API_URL}/auth/register`,
  AUTH_LOGIN: `${API_URL}/auth/login`,
  AUTH_ME: `${API_URL}/auth/me`,
  HEALTH_CHECK: `${API_URL}/health`,
  DETAILED_HEALTH: `${API_URL}/healthz`
};

export default API_CONFIG;

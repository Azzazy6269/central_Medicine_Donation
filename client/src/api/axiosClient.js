import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:1234/api';

export const TOKEN_KEY = 'medshare_token';
export const USER_KEY = 'medshare_user';

const axiosClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach the auth token (if any) to every outgoing request.
axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Normalize every error into a single shape: { message, status, errors }
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const normalized = normalizeError(error);

    // Session expired / not authenticated -> force back to login.
    if (normalized.status === 401) {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      if (window.location.pathname !== '/login') {
        window.location.assign('/login');
      }
    }

    return Promise.reject(normalized);
  }
);

function normalizeError(error) {
  if (error.response) {
    const data = error.response.data || {};

    // zod validation middleware usually returns { message, errors: [...] }
    let message = data.error.message || 'Something went wrong. Please try again.';
    if (Array.isArray(data.errors) && data.errors.length > 0) {
      const details = data.errors
        .map((e) => e.message || e.msg || (typeof e === 'string' ? e : null))
        .filter(Boolean)
        .join(' — ');
      if (details) message = details;
    }

    return {
      message,
      status: error.response.status,
      errors: data.errors || null,
    };
  }

  if (error.request) {
    return {
      message: 'Could not reach the server. Make sure the backend is running and try again.',
      status: 0,
      errors: null,
    };
  }

  return {
    message: error.message || 'An unexpected error occurred.',
    status: -1,
    errors: null,
  };
}

export default axiosClient;

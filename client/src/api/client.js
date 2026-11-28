import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request Interceptor: Attach JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('mv_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Response Interceptor: Normalized Errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    let message = 'An unexpected error occurred.';
    const status = error.response?.status;
    const data = error.response?.data;

    if (data?.message) {
      message = data.message;
    } else if (status === 400) {
      message = 'Bad request. Please verify your inputs.';
    } else if (status === 401) {
      message = 'Authentication expired or invalid. Please log in again.';
      localStorage.removeItem('mv_token');
      localStorage.removeItem('mv_user');
      if (window.location.pathname !== '/login' && window.location.pathname !== '/signup') {
        window.location.href = '/login';
      }
    } else if (status === 403) {
      message = 'Forbidden. Administrator privileges required.';
    } else if (status === 404) {
      message = 'Requested resource not found.';
    } else if (status === 409) {
      message = data?.message || 'Conflict: Invite already claimed or action unavailable.';
    } else if (status === 429) {
      message = 'Too many requests. Please wait 30 seconds cooldown.';
    } else if (status >= 500) {
      message = 'Server encountered an error. Please try again shortly.';
    }

    return Promise.reject({
      status,
      message,
      data,
      originalError: error
    });
  }
);

export default api;

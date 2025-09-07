import axios from 'axios';

axios.defaults.withCredentials = true; // Crucial for sending cookies with cross-origin requests

axios.interceptors.request.use(
  (config) => {
    // With HTTP-only cookies, the browser automatically sends the cookies.
    // No need to manually retrieve and attach tokens from localStorage.
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axios;
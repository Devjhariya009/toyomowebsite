import axios from 'axios';
import Cookies from 'js-cookie';

// const axiosInstance = axios.create({
//   baseURL: process.env.REACT_APP_BACKEND_URL
// });
const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token && !config.url.includes('/auth/')) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = Cookies.get('refreshToken');
        const response = await axios.post(`${process.env.REACT_APP_BACKEND_URL}/admin/refresh`, null, {
          withCredentials: true,
          token: refreshToken
        });
        const newToken = response.data?.access_token;
        if (newToken) {
          localStorage.setItem('token', newToken);
          axiosInstance.defaults.headers['Authorization'] = `Bearer ${newToken}`;
          originalRequest.headers['Authorization'] = `Bearer ${newToken}`;
          return axiosInstance(originalRequest);
        } else {
          localStorage.removeItem('token');
          window.location.href = '/signin';
        }
      } catch (refreshError) {
        localStorage.removeItem('token');
        window.location.href = '/signin';
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
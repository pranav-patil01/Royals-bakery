import axios from 'axios';

const BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const api = axios.create({ baseURL: BASE });

api.interceptors.request.use(cfg => {
  const token = localStorage.getItem('adminToken');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

export const getCakes = (params) => api.get('/cakes', { params });
export const getCake = (id) => api.get(`/cakes/${id}`);
export const createCake = (data) => api.post('/cakes', data);
export const updateCake = (id, data) => api.put(`/cakes/${id}`, data);
export const toggleAvailability = (id) => api.patch(`/cakes/${id}/availability`);
export const deleteCake = (id) => api.delete(`/cakes/${id}`);

export const getSettings = () => api.get('/settings');
export const updateSettings = (data) => api.put('/settings', data);

export const loginAdmin = (data) => api.post('/auth/login', data);

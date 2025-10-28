// src/api/promoService.js
import api from './axiosConfig';

export const getAllPromos = () => api.get('/promos');
export const createPromo = (data) => api.post('/promos', data);
export const updatePromo = (code, data) => api.put(`/promos/${code}`, data);
export const deletePromo = (code) => api.delete(`/promos/${code}`);

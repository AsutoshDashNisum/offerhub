// src/api/categoryService.js
import api from './axiosConfig';

export const getAllCategories = () => api.get('/category');
export const createCategory = (data) => api.post('/category', data);
export const updateCategory = (id, data) => api.put(`/categor/${id}`, data);
export const deleteCategory = (id) => api.delete(`/category/${id}`);

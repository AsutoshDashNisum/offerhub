// src/api/productService.js
import api from './axiosConfig';

export const getAllProducts = () => api.get('/product-categories');
export const createProduct = (data) => api.post('/product-categories', data);
export const updateProduct = (id, data) => api.put(`/product-categories/${id}`, data);
export const deleteProduct = (id) => api.delete(`/product-categories/${id}`);
export const applyDiscountToCategory = (categoryId, discount) => 
  api.post(`/categories/${categoryId}/discount`, { discount });

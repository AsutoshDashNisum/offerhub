import axios from 'axios';

// Replace with your actual backend base URL
const BASE_URL = 'http://localhost:8080/api';

// DELETE product by ID
export const deleteProduct = async (id) => {
  return await axios.delete(`${BASE_URL}/product-categories/${id}`);
};

// UPDATE product by ID
export const updateProduct = async (id, updatedData) => {
  return await axios.put(`${BASE_URL}/product-categories/${id}`, updatedData);
};

// api/promos.js

// Previously used axios to call a backend at http://localhost:8000/api/promos
// For local development with hardcoded data, return promoData directly to avoid network errors.
import { promoData } from '../promoData';

export const fetchPromos = async () => {
  // Return local hardcoded promo data
  return promoData;
};

// If you later want to re-enable network calls, restore the axios implementation below:
/*
import axios from 'axios';
const API_URL = 'http://localhost:8000/api/promos';
export const fetchPromos = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    return promoData; // fallback
  }
};
*/

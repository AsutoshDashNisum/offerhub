// src/redux/slices/promoSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axiosConfig';

const initialState = {
  data: [],
  status: 'idle',
  error: null
};

// Fetch promos
export const fetchPromos = createAsyncThunk('promo/fetch', async () => {
  const res = await api.get('/promos');
  return res.data.map(promo => ({
    promoCode: promo.promoCode,
    promoType: promo.promo_type,
    description: promo.description,
    amount: promo.amount
  }));
});

// Create promo
export const createPromo = createAsyncThunk('promo/create', async (promoData) => {
  const payload = {
    promoCode: promoData.promoCode,
    promo_type: promoData.promoType, // Backend expects this key
    description: promoData.description,
    amount: promoData.amount
  };
  const res = await api.post('/promos', payload);
  const created = res.data;
  return {
    promoCode: created.promoCode,
    promoType: created.promo_type,
    description: created.description,
    amount: created.amount
  };
});

const promoSlice = createSlice({
  name: 'promo',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPromos.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchPromos.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(fetchPromos.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(createPromo.fulfilled, (state, action) => {
        state.data.push(action.payload);
      });
  }
});

export default promoSlice.reducer;

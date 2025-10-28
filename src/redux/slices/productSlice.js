// src/redux/slices/productSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchProductCategories } from '../../api/productCategories';

export const fetchProducts = createAsyncThunk('product-categories/fetch', async () => {
  // Use local fetchProductCategories which falls back to hardcoded data
  const data = await fetchProductCategories();
  return data;
});

const productSlice = createSlice({
  name: 'product',
  initialState: { 
    data: [], 
    status: 'idle',
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  }
});

export default productSlice.reducer;

// src/redux/slices/categorySlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axiosConfig';

const initialState = {
  data: [],
  status: 'idle'
};

export const fetchCategories = createAsyncThunk('category/fetch', async () => {
  const res = await api.get('/categories');
  return res.data;
});

export const createCategory = createAsyncThunk('category/create', async (categoryData) => {
  const res = await api.post('/categories', categoryData);
  return res.data;
});

const categorySlice = createSlice({
  name: 'category',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(fetchCategories.rejected, (state) => {
        state.status = 'failed';
      })
      .addCase(createCategory.fulfilled, (state, action) => {
        state.data.push(action.payload);
      });
  }
});

export default categorySlice.reducer;

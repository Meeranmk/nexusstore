
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Product, ProductsState, SortOption } from '../types';

const API_BASE = 'https://fakestoreapi.com';

export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
  const response = await fetch(`${API_BASE}/products`);
  if (!response.ok) throw new Error('Failed to fetch products');
  return (await response.json()) as Product[];
});

export const fetchCategories = createAsyncThunk('products/fetchCategories', async () => {
  const response = await fetch(`${API_BASE}/products/categories`);
  if (!response.ok) throw new Error('Failed to fetch categories');
  return (await response.json()) as string[];
});

const initialState: ProductsState = {
  items: [],
  categories: [],
  status: 'idle',
  error: null,
  filters: {
    search: '',
    category: 'all',
    sortBy: 'none',
  },
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearch: (state, action: PayloadAction<string>) => {
      state.filters.search = action.payload;
    },
    setCategory: (state, action: PayloadAction<string>) => {
      state.filters.category = action.payload;
    },
    setSortBy: (state, action: PayloadAction<SortOption>) => {
      state.filters.sortBy = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Something went wrong';
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      });
  },
});

export const { setSearch, setCategory, setSortBy } = productsSlice.actions;
export default productsSlice.reducer;

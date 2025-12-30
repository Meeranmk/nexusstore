
/**
 * Note: These tests are written for a Vitest/Jest environment.
 * In a real project, run these using `npm test`.
 */

// Added imports to resolve "Cannot find name" errors for the test runner globals
import { describe, it, expect } from 'vitest';
import productsReducer, { setSearch, setCategory, setSortBy } from './productsSlice';
import { ProductsState } from '../types';

describe('products reducer', () => {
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

  it('should handle initial state', () => {
    expect(productsReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  it('should handle setSearch', () => {
    const actual = productsReducer(initialState, setSearch('laptop'));
    expect(actual.filters.search).toBe('laptop');
  });

  it('should handle setCategory', () => {
    const actual = productsReducer(initialState, setCategory('electronics'));
    expect(actual.filters.category).toBe('electronics');
  });

  it('should handle setSortBy', () => {
    const actual = productsReducer(initialState, setSortBy('price-asc'));
    expect(actual.filters.sortBy).toBe('price-asc');
  });
});

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export type SortOption = 'none' | 'price-asc' | 'price-desc' | 'rating-desc';

export interface FilterState {
  search: string;
  category: string;
  sortBy: SortOption;
}

export interface ProductsState {
  items: Product[];
  categories: string[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  filters: FilterState;
}

export interface FavoritesState {
  items: Product[];
}

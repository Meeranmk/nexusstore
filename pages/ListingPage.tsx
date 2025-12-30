
import React, { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { useDebounce } from '../hooks/useDebounce';
import ProductCard from '../components/ProductCard';
import FilterBar from '../components/FilterBar';
import Loader from '../components/Loader';

const ListingPage: React.FC = () => {
  const { items, status, error, filters } = useSelector((state: RootState) => state.products);
  const debouncedSearch = useDebounce(filters.search, 300);

  const filteredProducts = useMemo(() => {
    let result = [...items];

    // Filter by category
    if (filters.category !== 'all') {
      result = result.filter(p => p.category === filters.category);
    }

    // Filter by search (debounced)
    if (debouncedSearch) {
      result = result.filter(p => 
        p.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        p.description.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
    }

    // Sort
    if (filters.sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (filters.sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (filters.sortBy === 'rating-desc') {
      result.sort((a, b) => b.rating.rate - a.rating.rate);
    }

    return result;
  }, [items, filters.category, filters.sortBy, debouncedSearch]);

  if (status === 'failed') {
    return (
      <div className="text-center py-20">
        <p className="text-rose-500 font-medium">Error: {error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Discover New Favorites</h1>
        <p className="text-slate-500">Explore our curated collection of high-quality products.</p>
      </header>

      <FilterBar />

      {status === 'loading' ? (
        <Loader />
      ) : (
        <>
          <div className="flex justify-between items-center mb-6">
            <span className="text-sm font-medium text-slate-500">
              Showing <span className="text-slate-900">{filteredProducts.length}</span> products
            </span>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-slate-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-lg font-semibold text-slate-900">No products found</h3>
              <p className="text-slate-500 mt-1">Try adjusting your filters or search terms.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ListingPage;

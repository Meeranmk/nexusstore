
import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Product } from '../types';
import { RootState } from '../store';
import { toggleFavorite } from '../store/favoritesSlice';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const dispatch = useDispatch();
  const isFavorite = useSelector((state: RootState) => 
    state.favorites.items.some(p => p.id === product.id)
  );

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(toggleFavorite(product));
  };

  return (
    <div className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full relative">
      <button 
        onClick={handleFavoriteClick}
        className={`absolute top-3 right-3 z-10 p-2 rounded-full transition-all duration-200 ${
          isFavorite ? 'bg-rose-50 text-rose-500 shadow-sm' : 'bg-white/80 text-slate-400 hover:text-rose-500 backdrop-blur-sm'
        }`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill={isFavorite ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>

      <Link to={`/product/${product.id}`} className="block flex-1">
        <div className="aspect-square p-6 bg-white overflow-hidden flex items-center justify-center">
          <img 
            src={product.image} 
            alt={product.title} 
            className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500"
          />
        </div>
        
        <div className="p-5 flex flex-col h-full bg-slate-50/30">
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-2">
            {product.category}
          </span>
          <h3 className="text-sm font-semibold text-slate-900 line-clamp-2 mb-3 h-10 group-hover:text-indigo-600 transition-colors">
            {product.title}
          </h3>
          
          <div className="mt-auto flex items-center justify-between">
            <span className="text-lg font-bold text-slate-900">${product.price.toFixed(2)}</span>
            <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-xs font-medium text-amber-700">{product.rating.rate}</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;

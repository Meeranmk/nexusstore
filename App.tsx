
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { AppDispatch } from './store';
import { fetchProducts, fetchCategories } from './store/productsSlice';

import Navbar from './components/Navbar';
import ListingPage from './pages/ListingPage';
import DetailPage from './pages/DetailPage';
import FavoritesPage from './pages/FavoritesPage';

const App: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<ListingPage />} />
            <Route path="/product/:id" element={<DetailPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
          </Routes>
        </main>
        
        <footer className="bg-white border-t border-slate-200 py-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-slate-400 text-sm">
              &copy; {new Date().getFullYear()} NexusStore Dashboard. Built with React & Redux Toolkit.
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;

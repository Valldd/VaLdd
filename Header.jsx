// src/components/Header.jsx
import React, { useState } from 'react';
import { ShoppingCart, Menu, X, Search, User, Heart } from 'lucide-react';

const Header = ({ 
  currentPage, 
  setCurrentPage, 
  searchQuery, 
  setSearchQuery, 
  cart, 
  favorites 
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-black border-b border-gray-800 sticky top-0 z-40 backdrop-blur-lg bg-opacity-95">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => setCurrentPage('home')}
            className="text-2xl font-black text-white cursor-pointer hover:text-red-500 transition-colors"
          >
            RRQ <span className="text-red-500">STORE</span>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex items-center flex-1 max-w-xl mx-8">
            <div className="relative w-full">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Cari produk..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => setCurrentPage('home')}
              className={`font-bold transition-colors ${
                currentPage === 'home' ? 'text-red-500' : 'text-white hover:text-red-500'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setCurrentPage('shop')}
              className={`font-bold transition-colors ${
                currentPage === 'shop' ? 'text-red-500' : 'text-white hover:text-red-500'
              }`}
            >
              Shop
            </button>
            <button className="text-white hover:text-red-500 transition-colors">
              <User className="w-6 h-6" />
            </button>
            <button className="text-white hover:text-red-500 transition-colors relative">
              <Heart className="w-6 h-6" />
              {favorites.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {favorites.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setCurrentPage('cart')}
              className="text-white hover:text-red-500 transition-colors relative"
            >
              <ShoppingCart className="w-6 h-6" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cart.length}
                </span>
              )}
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-gray-800">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => {
                  setCurrentPage('home');
                  setIsMenuOpen(false);
                }}
                className="text-white hover:text-red-500 font-bold text-left"
              >
                Home
              </button>
              <button
                onClick={() => {
                  setCurrentPage('shop');
                  setIsMenuOpen(false);
                }}
                className="text-white hover:text-red-500 font-bold text-left"
              >
                Shop
              </button>
              <button
                onClick={() => {
                  setCurrentPage('cart');
                  setIsMenuOpen(false);
                }}
                className="text-white hover:text-red-500 font-bold text-left flex items-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Keranjang ({cart.length})
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
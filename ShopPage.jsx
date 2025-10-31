// src/pages/ShopPage.jsx
import React from 'react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import { getFilteredProducts } from '../utils/helpers';

const ShopPage = ({
  searchQuery,
  selectedCategory,
  setSelectedCategory,
  addToCart,
  toggleFavorite,
  favorites
}) => {
  const filteredProducts = getFilteredProducts(products, selectedCategory, searchQuery);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-black text-white mb-8">
          KATALOG <span className="text-red-500">PRODUK</span>
        </h1>

        {/* Category Filter */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-6 py-3 rounded-lg font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-red-600 text-white scale-105'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
              toggleFavorite={toggleFavorite}
              favorites={favorites}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-400 text-xl">Tidak ada produk ditemukan</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShopPage;
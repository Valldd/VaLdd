// src/pages/HomePage.jsx
import React from 'react';
import { Truck, Shield, CreditCard, ChevronRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const HomePage = ({ setCurrentPage, addToCart, toggleFavorite, favorites }) => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-screen bg-gradient-to-br from-black via-red-950 to-black overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIyIi8+PC9nPjwvc3ZnPg==')] animate-pulse"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <div className="max-w-3xl">
            <div className="mb-6 inline-block px-4 py-2 bg-red-600 text-white text-sm font-bold rounded-full animate-bounce">
              🏆 OFFICIAL MERCHANDISE
            </div>
            <h1 className="text-7xl font-black text-white mb-6 leading-tight">
              REX REGUM
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-700">
                QEON STORE
              </span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Koleksi official merchandise RRQ terlengkap. Jersey, Gaming Gear, dan Apparel berkualitas premium untuk para juara sejati.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => setCurrentPage('shop')}
                className="px-8 py-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transform hover:scale-105 transition-all duration-200 flex items-center gap-2"
              >
                Belanja Sekarang
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => setCurrentPage('shop')}
                className="px-8 py-4 bg-white text-black font-bold rounded-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-200"
              >
                Lihat Koleksi
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl hover:scale-105 transition-transform">
              <Truck className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Gratis Ongkir</h3>
              <p className="text-gray-400">Untuk pembelian minimal Rp 500.000</p>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl hover:scale-105 transition-transform">
              <Shield className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">100% Original</h3>
              <p className="text-gray-400">Garansi produk official merchandise</p>
            </div>
            <div className="text-center p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl hover:scale-105 transition-transform">
              <CreditCard className="w-12 h-12 text-red-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Pembayaran Aman</h3>
              <p className="text-gray-400">Berbagai metode pembayaran tersedia</p>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <div className="py-16 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-black text-white mb-12 text-center">
            PRODUK <span className="text-red-500">TERPOPULER</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {products.slice(0, 4).map(product => (
              <ProductCard
                key={product.id}
                product={product}
                addToCart={addToCart}
                toggleFavorite={toggleFavorite}
                favorites={favorites}
              />
            ))}
          </div>
          <div className="text-center mt-12">
            <button
              onClick={() => setCurrentPage('shop')}
              className="px-8 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors"
            >
              Lihat Semua Produk
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
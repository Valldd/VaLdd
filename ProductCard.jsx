// src/components/ProductCard.jsx
import React from 'react';
import { Heart, Star } from 'lucide-react';
import { formatPrice } from '../utils/helpers';

const ProductCard = ({ product, addToCart, toggleFavorite, favorites }) => {
  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300 group">
      {/* Product Image */}
      <div className="relative">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-64 object-cover" 
        />
        
        {/* Favorite Button */}
        <button
          onClick={() => toggleFavorite(product.id)}
          className="absolute top-3 right-3 p-2 bg-black bg-opacity-50 rounded-full hover:bg-opacity-75 transition-all"
        >
          <Heart
            className={`w-5 h-5 ${
              favorites.includes(product.id) 
                ? 'fill-red-500 text-red-500' 
                : 'text-white'
            }`}
          />
        </button>
        
        {/* Stock Badge */}
        <div className="absolute bottom-3 left-3 px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full">
          {product.stock} stok tersisa
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="text-white font-bold text-lg mb-2 group-hover:text-red-500 transition-colors">
          {product.name}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm text-gray-300">{product.rating}</span>
          </div>
          <span className="text-xs text-gray-400">({product.reviews} reviews)</span>
        </div>
        
        {/* Description */}
        <p className="text-sm text-gray-400 mb-4 line-clamp-2">
          {product.description}
        </p>
        
        {/* Price & Add to Cart */}
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-red-500">
            {formatPrice(product.price)}
          </span>
          <button
            onClick={() => addToCart(product)}
            className="px-4 py-2 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors text-sm"
          >
            + Keranjang
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
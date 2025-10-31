// ============================================
// FILE 1: src/App.jsx - MAIN COMPONENT
// ============================================
// COPY SELURUH KODE INI KE: src/App.jsx

import React, { useState } from 'react';
import { ShoppingCart, Menu, X, Search, User, Heart, ChevronRight, Star, Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

// ===== PRODUCTS DATA =====
const products = [
  {
    id: 1,
    name: 'RRQ Home Jersey 2024',
    price: 450000,
    category: 'jersey',
    image: 'https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aae?w=500&h=500&fit=crop',
    rating: 4.9,
    reviews: 234,
    stock: 45,
    description: 'Jersey resmi RRQ season 2024'
  },
  {
    id: 2,
    name: 'RRQ Away Jersey 2024',
    price: 450000,
    category: 'jersey',
    image: 'https://images.unsplash.com/photo-1628253921259-8f3e0e8b0a3b?w=500&h=500&fit=crop',
    rating: 4.8,
    reviews: 189,
    stock: 32,
    description: 'Jersey away RRQ dengan desain eksklusif'
  },
  {
    id: 3,
    name: 'RRQ Gaming Mouse',
    price: 350000,
    category: 'gear',
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&h=500&fit=crop',
    rating: 4.7,
    reviews: 456,
    stock: 78,
    description: 'Gaming mouse official RRQ'
  },
  {
    id: 4,
    name: 'RRQ Hoodie Black',
    price: 380000,
    category: 'apparel',
    image: 'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=500&h=500&fit=crop',
    rating: 4.9,
    reviews: 321,
    stock: 56,
    description: 'Hoodie premium RRQ cotton fleece'
  },
  {
    id: 5,
    name: 'RRQ Mechanical Keyboard',
    price: 890000,
    category: 'gear',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop',
    rating: 4.8,
    reviews: 287,
    stock: 23,
    description: 'Mechanical keyboard RGB official RRQ'
  },
  {
    id: 6,
    name: 'RRQ Cap Snapback',
    price: 180000,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?w=500&h=500&fit=crop',
    rating: 4.6,
    reviews: 167,
    stock: 92,
    description: 'Topi snapback RRQ premium quality'
  },
  {
    id: 7,
    name: 'RRQ Gaming Headset',
    price: 650000,
    category: 'gear',
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=500&h=500&fit=crop',
    rating: 4.9,
    reviews: 412,
    stock: 34,
    description: 'Headset gaming 7.1 surround sound'
  },
  {
    id: 8,
    name: 'RRQ T-Shirt Limited',
    price: 250000,
    category: 'apparel',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop',
    rating: 4.7,
    reviews: 298,
    stock: 67,
    description: 'T-shirt limited edition RRQ'
  }
];

const categories = [
  { id: 'all', name: 'All Products' },
  { id: 'jersey', name: 'Jersey' },
  { id: 'gear', name: 'Gaming Gear' },
  { id: 'apparel', name: 'Apparel' },
  { id: 'accessories', name: 'Accessories' }
];

// ===== HELPER FUNCTIONS =====
const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(price);
};

const getTotalPrice = (cart) => {
  return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
};

const getFilteredProducts = (products, category, searchQuery) => {
  let filtered = products;
  if (category !== 'all') {
    filtered = filtered.filter(p => p.category === category);
  }
  if (searchQuery) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }
  return filtered;
};

// ===== COMPONENTS =====

const ProductCard = ({ product, addToCart, toggleFavorite, favorites }) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
      <div className="relative bg-gray-100 h-64 overflow-hidden group">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
        
        <button
          onClick={() => toggleFavorite(product.id)}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-red-600 hover:text-white transition-all"
        >
          <Heart className={`w-5 h-5 ${favorites.includes(product.id) ? 'fill-red-600 text-red-600' : 'text-gray-600'}`} />
        </button>

        {product.stock < 10 && (
          <div className="absolute bottom-3 left-3 px-3 py-1 bg-red-600 text-white text-xs font-bold rounded">
            Limited Stock
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm text-gray-600">{product.rating} ({product.reviews})</span>
        </div>
        
        <h3 className="text-gray-800 font-bold text-sm mb-2 h-10 line-clamp-2">
          {product.name}
        </h3>
        
        <p className="text-xl font-bold text-red-600 mb-3">
          {formatPrice(product.price)}
        </p>
        
        <button
          onClick={() => addToCart(product)}
          className="w-full px-3 py-2 bg-red-600 text-white font-bold rounded hover:bg-red-700 transition-colors text-sm"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

const Header = ({ currentPage, setCurrentPage, searchQuery, setSearchQuery, cart, favorites }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-md">
      <div className="bg-gray-900 text-white text-xs py-2">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <span>Welcome to RRQ Official Store</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-red-600">Track Order</a>
            <a href="#" className="hover:text-red-600">Support</a>
            <a href="#" className="hover:text-red-600">Login</a>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <div onClick={() => setCurrentPage('home')} className="text-3xl font-black text-red-600 cursor-pointer hover:text-red-700">
            RRQ STORE
          </div>

          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-600"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden md:flex text-gray-600 hover:text-red-600 transition-colors">
              <User className="w-6 h-6" />
            </button>
            <button className="hidden md:flex text-gray-600 hover:text-red-600 transition-colors relative">
              <Heart className="w-6 h-6" />
              {favorites.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {favorites.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setCurrentPage('cart')}
              className="text-gray-600 hover:text-red-600 transition-colors relative"
            >
              <ShoppingCart className="w-6 h-6" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cart.length}
                </span>
              )}
            </button>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-gray-600">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <nav className={`flex gap-6 md:flex text-sm font-semibold ${isMenuOpen ? 'block' : 'hidden md:flex'}`}>
          <button
            onClick={() => { setCurrentPage('home'); setIsMenuOpen(false); }}
            className={`${currentPage === 'home' ? 'text-red-600' : 'text-gray-600 hover:text-red-600'}`}
          >
            Home
          </button>
          <button
            onClick={() => { setCurrentPage('shop'); setIsMenuOpen(false); }}
            className={`${currentPage === 'shop' ? 'text-red-600' : 'text-gray-600 hover:text-red-600'}`}
          >
            Shop
          </button>
          <a href="#" className="text-gray-600 hover:text-red-600">About</a>
          <a href="#" className="text-gray-600 hover:text-red-600">Contact</a>
        </nav>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-gray-50 py-4 px-4">
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4"
          />
          <button
            onClick={() => { setCurrentPage('cart'); setIsMenuOpen(false); }}
            className="text-gray-600 hover:text-red-600 font-bold flex items-center gap-2 w-full mb-2"
          >
            <ShoppingCart className="w-5 h-5" />
            Cart ({cart.length})
          </button>
        </div>
      )}
    </header>
  );
};

const HomePage = ({ setCurrentPage, addToCart, toggleFavorite, favorites }) => {
  return (
    <div className="min-h-screen bg-white">
      <div className="relative bg-gradient-to-r from-red-600 to-red-700 text-white py-16 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,.1) 1px, transparent 1px)', backgroundSize: '50px 50px'}}></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-black mb-6">OFFICIAL MERCHANDISE</h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">Express Your Support for RRQ. Premium quality gear, jerseys, and apparel for true fans.</p>
            <button
              onClick={() => setCurrentPage('shop')}
              className="px-8 py-4 bg-white text-red-600 font-bold rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center gap-2"
            >
              Shop Now
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl font-black text-red-600 mb-3">100%</div>
            <h3 className="font-bold text-lg text-gray-800 mb-2">Official Products</h3>
            <p className="text-gray-600">Authentic merchandise directly from RRQ</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-black text-red-600 mb-3">FAST</div>
            <h3 className="font-bold text-lg text-gray-800 mb-2">Free Shipping</h3>
            <p className="text-gray-600">Free shipping for orders over Rp 500.000</p>
          </div>
          <div className="text-center">
            <div className="text-4xl font-black text-red-600 mb-3">24/7</div>
            <h3 className="font-bold text-lg text-gray-800 mb-2">Customer Support</h3>
            <p className="text-gray-600">We are here to help anytime you need</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-black text-gray-800 mb-2 text-center">FEATURED PRODUCTS</h2>
        <p className="text-gray-600 text-center mb-8">Check out our best-selling items</p>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {products.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} toggleFavorite={toggleFavorite} favorites={favorites} />
          ))}
        </div>

        <div className="text-center mt-10">
          <button onClick={() => setCurrentPage('shop')} className="px-8 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors">
            View All Products
          </button>
        </div>
      </div>

      <div className="bg-gray-900 text-white py-12 mt-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-4">Subscribe to Our Newsletter</h3>
          <p className="mb-6 text-gray-300">Get exclusive deals and new product announcements</p>
          <div className="flex gap-2 max-w-md mx-auto">
            <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-3 rounded-lg text-gray-800" />
            <button className="px-6 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors">Subscribe</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ShopPage = ({ searchQuery, selectedCategory, setSelectedCategory, addToCart, toggleFavorite, favorites }) => {
  const filteredProducts = getFilteredProducts(products, selectedCategory, searchQuery);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-black text-gray-800 mb-2">Shop</h1>
        <p className="text-gray-600 mb-8">Browse our complete collection</p>

        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-6 py-2 rounded-lg font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-red-600 text-white'
                  : 'bg-white text-gray-800 border border-gray-300 hover:border-red-600'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} toggleFavorite={toggleFavorite} favorites={favorites} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">No products found</p>
          </div>
        )}
      </div>
    </div>
  );
};

const CartPage = ({ cart, removeFromCart, updateQuantity, handleCheckout, setCurrentPage }) => {
  const total = getTotalPrice(cart);
  const shipping = total > 500000 ? 0 : 25000;
  const grandTotal = total + shipping;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-black text-gray-800 mb-8">Shopping Cart</h1>

        {cart.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg">
            <ShoppingCart className="w-24 h-24 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg mb-6">Your cart is empty</p>
            <button
              onClick={() => setCurrentPage('shop')}
              className="px-8 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cart.map(item => (
                <div key={item.id} className="bg-white rounded-lg p-6 flex gap-4">
                  <img src={item.image} alt={item.name} className="w-32 h-32 object-cover rounded" />
                  <div className="flex-1">
                    <h3 className="text-gray-800 font-bold text-lg mb-2">{item.name}</h3>
                    <p className="text-red-600 font-bold text-lg mb-4">{formatPrice(item.price)}</p>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 bg-gray-100 rounded px-3 py-2">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="text-gray-600 hover:text-red-600 font-bold"
                        >
                          -
                        </button>
                        <span className="text-gray-800 font-bold w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="text-gray-600 hover:text-red-600 font-bold"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-red-600 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-600 text-sm mb-2">Subtotal</p>
                    <p className="text-gray-800 font-bold text-lg">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg p-6 sticky top-24">
                <h2 className="text-gray-800 font-bold text-xl mb-6">Order Summary</h2>
                <div className="space-y-3 mb-6 pb-6 border-b">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
                  </div>
                </div>
                <div className="flex justify-between text-gray-800 font-bold text-lg mb-6">
                  <span>Total</span>
                  <span className="text-red-600">{formatPrice(grandTotal)}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full px-6 py-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors"
                >
                  Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-black text-red-600 mb-4">RRQ STORE</h3>
            <p className="text-gray-400">Official merchandise store for Rex Regum Qeon. Premium quality products for true fans.</p>
            <div className="flex gap-4 mt-4">
              <Facebook className="w-5 h-5 text-gray-400 hover:text-red-600 cursor-pointer transition-colors" />
              <Instagram className="w-5 h-5 text-gray-400 hover:text-red-600 cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 text-gray-400 hover:text-red-600 cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Shop</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-red-600 cursor-pointer transition-colors">All Products</li>
              <li className="hover:text-red-600 cursor-pointer transition-colors">Jersey</li>
              <li className="hover:text-red-600 cursor-pointer transition-colors">Gaming Gear</li>
              <li className="hover:text-red-600 cursor-pointer transition-colors">Apparel</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-red-600 cursor-pointer transition-colors">About Us</li>
              <li className="hover:text-red-600 cursor-pointer transition-colors">Contact</li>
              <li className="hover:text-red-600 cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-red-600 cursor-pointer transition-colors">Terms & Conditions</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> +62 812-3456-7890</li>
              <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> support@rrqstore.id</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Jakarta, Indonesia</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>Copyright © 2024 RRQ Store. All rights reserved. Made with ❤️ for RRQ Fans</p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, delta) => {
    setCart(cart.map(item => {
      if (item.id === productId) {
        const newQuantity = item.quantity + delta;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const toggleFavorite = (productId) => {
    if (favorites.includes(productId)) {
      setFavorites(favorites.filter(id => id !== productId));
    } else {
      setFavorites([...favorites, productId]);
    }
  };

  const handleCheckout = () => {
    alert('Thank you! Order received. Check your email for details.');
    setCart([]);
    setCurrentPage('home');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cart={cart}
        favorites={favorites}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            setCurrentPage={setCurrentPage}
            addToCart={addToCart}
            toggleFavorite={toggleFavorite}
            favorites={favorites}
          />
        )}
        {currentPage === 'shop' && (
          <ShopPage
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            addToCart={addToCart}
            toggleFavorite={toggleFavorite}
            favorites={favorites}
          />
        )}
        {currentPage === 'cart' && (
          <CartPage
            cart={cart}
            removeFromCart={removeFromCart}
            updateQuantity={updateQuantity}
            handleCheckout={handleCheckout}
            setCurrentPage={setCurrentPage}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
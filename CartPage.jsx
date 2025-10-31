// src/pages/CartPage.jsx
import React from 'react';
import { ShoppingCart, MinusCircle, PlusCircle, Trash2 } from 'lucide-react';
import { formatPrice, getTotalPrice } from '../utils/helpers';

const CartPage = ({
  cart,
  removeFromCart,
  updateQuantity,
  handleCheckout,
  setCurrentPage
}) => {
  const total = getTotalPrice(cart);
  const shipping = total > 500000 ? 0 : 25000;
  const grandTotal = total + shipping;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-black text-white mb-8">
          KERANJANG <span className="text-red-500">BELANJA</span>
        </h1>

        {cart.length === 0 ? (
          // Empty Cart State
          <div className="text-center py-16 bg-gray-800 rounded-xl">
            <ShoppingCart className="w-24 h-24 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-xl mb-6">Keranjang belanja Anda kosong</p>
            <button
              onClick={() => setCurrentPage('shop')}
              className="px-8 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors"
            >
              Mulai Belanja
            </button>
          </div>
        ) : (
          // Cart Items & Summary
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map(item => (
                <div key={item.id} className="bg-gray-800 rounded-xl p-6 flex gap-6">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-32 h-32 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-lg mb-2">{item.name}</h3>
                    <p className="text-red-500 font-bold text-xl mb-4">
                      {formatPrice(item.price)}
                    </p>
                    <div className="flex items-center gap-4">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3 bg-gray-700 rounded-lg p-2">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="text-white hover:text-red-500"
                        >
                          <MinusCircle className="w-6 h-6" />
                        </button>
                        <span className="text-white font-bold w-8 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="text-white hover:text-red-500"
                        >
                          <PlusCircle className="w-6 h-6" />
                        </button>
                      </div>
                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  {/* Item Subtotal */}
                  <div className="text-right">
                    <p className="text-gray-400 text-sm mb-2">Subtotal</p>
                    <p className="text-white font-bold text-xl">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-gray-800 rounded-xl p-6 sticky top-8">
                <h2 className="text-white font-bold text-xl mb-6">Ringkasan Pesanan</h2>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-300">
                    <span>Subtotal</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span>Ongkir</span>
                    <span>{shipping === 0 ? 'GRATIS' : formatPrice(shipping)}</span>
                  </div>
                  {shipping === 0 && (
                    <p className="text-sm text-green-400">🎉 Gratis ongkir!</p>
                  )}
                  <div className="border-t border-gray-700 pt-3">
                    <div className="flex justify-between text-white font-bold text-xl">
                      <span>Total</span>
                      <span className="text-red-500">{formatPrice(grandTotal)}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full px-6 py-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors"
                >
                  Checkout Sekarang
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
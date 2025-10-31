// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-gray-800 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-black text-white mb-4">RRQ STORE</h3>
            <p className="text-gray-400 text-sm">
              Official merchandise store Rex Regum Qeon. Kualitas premium untuk juara sejati.
            </p>
          </div>

          {/* Tentang */}
          <div>
            <h4 className="font-bold text-white mb-4">Tentang</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-red-500 cursor-pointer transition-colors">Tentang Kami</li>
              <li className="hover:text-red-500 cursor-pointer transition-colors">Tim RRQ</li>
              <li className="hover:text-red-500 cursor-pointer transition-colors">Karir</li>
              <li className="hover:text-red-500 cursor-pointer transition-colors">Blog</li>
            </ul>
          </div>

          {/* Bantuan */}
          <div>
            <h4 className="font-bold text-white mb-4">Bantuan</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-red-500 cursor-pointer transition-colors">FAQ</li>
              <li className="hover:text-red-500 cursor-pointer transition-colors">Cara Pemesanan</li>
              <li className="hover:text-red-500 cursor-pointer transition-colors">Pengiriman</li>
              <li className="hover:text-red-500 cursor-pointer transition-colors">Pengembalian</li>
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h4 className="font-bold text-white mb-4">Hubungi Kami</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-red-500 cursor-pointer transition-colors">📧 store@rrq.id</li>
              <li className="hover:text-red-500 cursor-pointer transition-colors">📱 +62 812-3456-7890</li>
              <li className="hover:text-red-500 cursor-pointer transition-colors">📍 Jakarta, Indonesia</li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 RRQ Store. All rights reserved. Made with ❤️ for RRQ Fans
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
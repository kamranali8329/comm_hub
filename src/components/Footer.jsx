// src/components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-5 gap-8">
        
       
        <div>
          <h3 className="text-xl font-semibold mb-3">Exclusive</h3>
          <p className="text-sm mb-3">Subscribe</p>
          <p className="text-sm mb-4">Get 10% off your first order</p>
          <div className="flex items-center border border-gray-600 rounded-md overflow-hidden">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent px-3 py-2 text-sm focus:outline-none w-full"
            />
            <button className="px-3 py-2 bg-[#d14141] hover:bg-[#a83232] transition">
              ➤
            </button>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-3">Support</h3>
          <p className="text-sm">11 street # 02 paragon, Lahore, DH 1515, Pakistan.</p>
          <p className="text-sm mt-2">kamranali8329@gmail.com</p>
          <p className="text-sm mt-2">+92 3081658329</p>
        </div>


        <div>
          <h3 className="text-xl font-semibold mb-3">Account</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/account">My Account</Link></li>
            <li><Link to="/login">Login / Register</Link></li>
            <li><Link to="/cart">Cart</Link></li>
            <li><Link to="/wishlist">Wishlist</Link></li>
            <li><Link to="/shop">Shop</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Link</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms Of Use</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-3">Download App</h3>
          <p className="text-xs mb-3 text-gray-400">Save 300/-Rs with App New User Only</p>
          <div className="flex gap-2">
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=ExclusiveApp" alt="QR Code" className="w-20 h-20" />
            <div className="flex flex-col gap-2">
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="w-28" />
              <img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="App Store" className="w-28" />
            </div>
          </div>
          {/* Socials */}
          <div className="flex gap-4 mt-4 text-gray-400">
            <a href="#"><FaFacebookF size={18} /></a>
            <a href="#"><FaTwitter size={18} /></a>
            <a href="#"><FaInstagram size={18} /></a>
            <a href="#"><FaLinkedinIn size={18} /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="text-center text-gray-500 text-sm mt-8 border-t border-gray-800 pt-4">
        &copy; {new Date().getFullYear()} Kamran. All rights reserved.
      </div>
    </footer>
  );
}

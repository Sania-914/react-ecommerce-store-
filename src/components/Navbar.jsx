// src/components/Navbar.jsx
import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { cart } = useContext(CartContext);
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="font-bold text-xl">E-Commerce</Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          <Link to="/" className="hover:text-gray-300">Home</Link>
          <Link to="/products" className="hover:text-gray-300">Products</Link>
          <Link to="/cart" className="relative hover:text-gray-300">
            🛒 Cart
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-600 rounded-full px-2 text-xs">
                {totalItems}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-2xl" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? "✖️" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-700 px-4 py-3 space-y-2">
          <Link to="/" className="block hover:text-gray-300" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/products" className="block hover:text-gray-300" onClick={() => setIsOpen(false)}>Products</Link>
          <Link to="/cart" className="block relative hover:text-gray-300" onClick={() => setIsOpen(false)}>
            🛒 Cart
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-600 rounded-full px-2 text-xs">{totalItems}</span>
            )}
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
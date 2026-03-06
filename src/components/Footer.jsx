import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-10">
      <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p>© 2026 E-Commerce Store. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="mailto:contact@estore.com" className="hover:text-gray-300">Email</a>
          <a href="tel:+1234567890" className="hover:text-gray-300">Phone</a>
          <a href="#" className="hover:text-gray-300">Address</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
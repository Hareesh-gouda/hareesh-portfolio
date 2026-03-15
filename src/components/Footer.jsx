import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  // We use 2026 as per request, but fallback if desired.
  return (
    <footer className="w-full py-8 border-t border-gray-800 mt-20 bg-dark-bg">
      <div className="max-w-6xl mx-auto px-6 text-center text-gray-500 font-medium">
        <p>&copy; 2026 Hareesh Gouda. All rights reserved.</p>
        <p className="text-sm mt-2 text-gray-600">Built with React, Vite & Tailwind CSS</p>
      </div>
    </footer>
  );
};

export default Footer;

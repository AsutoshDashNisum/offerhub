// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white text-center py-4 text-sm mt-auto">
      © {new Date().getFullYear()} ASCEND Catalog Management System | Powered by Nisum
    </footer>
  );
};

export default Footer;

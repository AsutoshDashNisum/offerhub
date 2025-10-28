// src/components/Sidebar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css';

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="logo">
        <img
          src="https://www.nisum.com/hs-fs/hubfs/WP3%20-%20Home%20Page/wp3-%20%20business%20agility/Nisum-gif.gif?width=200&height=200&name=Nisum-gif.gif"
          alt="Nisum Logo"
          className="logo"
        />
      </div>

      <h2>
        CATALOG
        <br />
        MANAGEMENT
      </h2>

      <nav>
        <Link to="/" className="nav-link">
          Catalog Dashboard
        </Link>
        <Link to="/add-category" className="nav-link">
          Add Category
        </Link>
        <Link to="/create-promo" className="nav-link">
          Create Promo Code
        </Link>
      </nav>
    </div>
  );
}

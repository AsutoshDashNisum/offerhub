import React, { useState } from 'react';
import './Navbar.css';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user); // ✅ plain JS version
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      dispatch({ type: 'auth/logout' });
      navigate('/login');
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="flex items-center justify-between w-full">
          <div className="navbar-logo" onClick={() => navigate('/')}>
            ASCEND
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white ml-auto">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          <div className="hidden md:flex items-center ml-auto navbar-user">
            {user?.username ? (
              <>
                <span>Hello, <strong>{user.username}</strong></span>
                <button className="btn-logout" onClick={handleLogout}>Logout</button>
              </>
            ) : (
              <button className="btn-login" onClick={() => navigate('/login')}>Login</button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4 bg-[#1c2b39] text-white space-y-3">
          {user?.username ? (
            <>
              <div>Hello, <strong>{user.username}</strong></div>
              <button className="btn-logout w-full" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <button className="btn-login w-full" onClick={() => navigate('/login')}>Login</button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;

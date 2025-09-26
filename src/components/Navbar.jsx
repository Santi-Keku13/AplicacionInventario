// client/src/components/Navbar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './styles/Navbar.css';

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <div className="logo">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            {/* Fondo del logo */}
            <rect width="40" height="40" rx="8" fill="#3498db" />
            
            {/* Chip de computadora */}
            <rect x="12" y="12" width="16" height="16" rx="2" fill="white" />
            <rect x="14" y="14" width="2" height="2" rx="1" fill="#3498db" />
            <rect x="18" y="14" width="2" height="2" rx="1" fill="#3498db" />
            <rect x="22" y="14" width="2" height="2" rx="1" fill="#3498db" />
            <rect x="14" y="18" width="2" height="2" rx="1" fill="#3498db" />
            <rect x="18" y="18" width="2" height="2" rx="1" fill="#3498db" />
            <rect x="22" y="18" width="2" height="2" rx="1" fill="#3498db" />
            <rect x="14" y="22" width="2" height="2" rx="1" fill="#3498db" />
            <rect x="18" y="22" width="2" height="2" rx="1" fill="#3498db" />
            <rect x="22" y="22" width="2" height="2" rx="1" fill="#3498db" />
            
            {/* Señal de conexión */}
            <path d="M8 20L12 16" stroke="white" strokeWidth="2" />
            <path d="M32 20L28 16" stroke="white" strokeWidth="2" />
            <path d="M8 20L12 24" stroke="white" strokeWidth="2" />
            <path d="M32 20L28 24" stroke="white" strokeWidth="2" />
          </svg>
        </div>
        <span className="brand-text">Inventario IT</span>
      </div>
      <div className="navbar-links">
        <Link 
          to="/products" 
          className={`nav-link ${location.pathname === '/products' ? 'active' : ''}`}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
            <path d="M16 2H2C0.9 2 0 2.9 0 4V14C0 15.1 0.9 16 2 16H16C17.1 16 18 15.1 18 14V4C18 2.9 17.1 2 16 2ZM6 14H2V4H6V14ZM16 14H8V4H16V14Z"/>
          </svg>
          Cargar Productos
        </Link>
        <Link 
          to="/report" 
          className={`nav-link ${location.pathname === '/report' ? 'active' : ''}`}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
            <path d="M14 0H2C0.9 0 0 0.9 0 2V16C0 17.1 0.9 18 2 18H16C17.1 18 18 17.1 18 16V4L14 0ZM16 16H2V2H13V5H16V16ZM9 12H5V10H9V12ZM13 8H5V6H13V8Z"/>
          </svg>
          Reportes
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
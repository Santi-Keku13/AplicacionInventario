// client/src/components/Navbar.jsx
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import authService from '../services/auth';
import './styles/Navbar.css';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    authService.logout();
    navigate('/'); // Redirigir al login
  };

  const currentUser = authService.getCurrentUser();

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

      {/* Sección de usuario y logout */}
      <div className="navbar-user">
        <div className="user-info">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 8C10.21 8 12 6.21 12 4C12 1.79 10.21 0 8 0C5.79 0 4 1.79 4 4C4 6.21 5.79 8 8 8ZM8 10C5.33 10 0 11.34 0 14V16H16V14C16 11.34 10.67 10 8 10Z"/>
          </svg>
          <span className="username">
            {currentUser?.username || 'Usuario'}
          </span>
        </div>
        <button 
          onClick={handleLogout}
          className="logout-btn"
          title="Cerrar sesión"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
            <path d="M7 2C6.45 2 6 2.45 6 3C6 3.55 6.45 4 7 4H15V14H7C6.45 14 6 14.45 6 15C6 15.55 6.45 16 7 16H16C16.55 16 17 15.55 17 15V3C17 2.45 16.55 2 16 2H7ZM10.5 8L8.09 10.41C7.9 10.6 7.9 10.92 8.09 11.11C8.28 11.3 8.6 11.3 8.79 11.11L12.2 7.7C12.39 7.51 12.39 7.19 12.2 7L8.79 3.59C8.61 3.41 8.29 3.41 8.11 3.59C7.92 3.78 7.92 4.1 8.11 4.29L10.5 6.7H3C2.45 6.7 2 7.15 2 7.7C2 8.25 2.45 8.7 3 8.7H10.5Z"/>
          </svg>
          Salir
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
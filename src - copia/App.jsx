// client/src/App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Login from './components/Login';
import ProductManager from './components/ProductsManager';
import ProductsReport from './components/ProductsReport';
import Navbar from './components/Navbar';
import { authService } from './services/auth'; // Importar el servicio
import './App.css';

// Un componente auxiliar para decidir si mostrar el Navbar
function AppContent() {
  const location = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Verificar autenticación al cargar y cuando cambia la ubicación
  useEffect(() => {
    const checkAuth = () => {
      const authStatus = authService.isAuthenticated();
      setIsAuthenticated(authStatus);
      setLoading(false);
    };

    checkAuth();
  }, [location]);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    authService.logout();
    setIsAuthenticated(false);
  };

  // Mostrar loading mientras verifica la autenticación
  if (loading) {
    return <div className="loading">Cargando...</div>;
  }

  const showNavbar = isAuthenticated && location.pathname !== '/';

  return (
    <>
      {showNavbar && <Navbar onLogout={handleLogout} />}
      <Routes>
        <Route 
          path="/" 
          element={
            !isAuthenticated ? 
              <Login onLoginSuccess={handleLoginSuccess} /> : 
              <Navigate to="/products" replace />
          } 
        />
        <Route 
          path="/products" 
          element={
            isAuthenticated ? 
              <ProductManager /> : 
              <Navigate to="/" replace />
          } 
        />
        <Route 
          path="/report" 
          element={
            isAuthenticated ? 
              <ProductsReport /> : 
              <Navigate to="/" replace />
          } 
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
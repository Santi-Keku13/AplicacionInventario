// client/src/App.jsx

import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Login from './components/Login';
import ProductManager from './components/ProductsManager';
import ProductsReport from './components/ProductsReport';
import Navbar from './components/Navbar'; // Importa el nuevo componente
import './App.css';

// Un componente auxiliar para decidir si mostrar el Navbar
function AppContent() {
  const location = useLocation();
  const showNavbar = location.pathname !== '/';

  return (
    <>
      {showNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/products" element={<ProductManager />} />
        <Route path="/report" element={<ProductsReport />} />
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
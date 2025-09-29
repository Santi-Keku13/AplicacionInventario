// client/src/Login.js

import React, { useState } from 'react';
import './styles/Login.css';
import { useNavigate } from 'react-router-dom'
// En Login.jsx - Opción alternativa
import authService from '../services/auth';


// Agrega 'onLoginSuccess' como una prop
function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate(); // Hook para navegar

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Usar el servicio de autenticación en lugar de fetch directo
      const data = await authService.login(username, password);
      setMessage(data.message);

      if (data.token) {
        // El servicio ya guarda el token automáticamente
        if (onLoginSuccess) {
          onLoginSuccess(); // Llamar la prop si existe
        }
        navigate('/products'); // Redirige a la página de productos
      }
    } catch (error) {
      console.error('Error de conexión:', error);
      setMessage(error.message || 'No se pudo conectar al servidor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h2>Iniciar Sesión</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">Usuario:</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Contraseña:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Entrar</button>
      </form>
      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default Login;
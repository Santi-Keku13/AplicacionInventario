// src/services/api.js

const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? 'https://api-inventario-vz9o.onrender.com'  // Reemplaza con tu URL real de Render
  : 'http://localhost:5000';

// Función para hacer requests con error handling
const fetchAPI = async (endpoint, options = {}) => {
  try {
    const token = localStorage.getItem('token');
    
    const defaultOptions = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` }),
        ...options.headers,
      },
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...defaultOptions,
      ...options,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `Error ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Métodos HTTP helpers
export const api = {
  get: (endpoint) => fetchAPI(endpoint, { method: 'GET' }),
  
  post: (endpoint, data) => 
    fetchAPI(endpoint, { 
      method: 'POST', 
      body: JSON.stringify(data) 
    }),
  
  put: (endpoint, data) => 
    fetchAPI(endpoint, { 
      method: 'PUT', 
      body: JSON.stringify(data) 
    }),
  
  delete: (endpoint) => 
    fetchAPI(endpoint, { method: 'DELETE' }),
};

export default api;
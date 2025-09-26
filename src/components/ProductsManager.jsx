// client/src/components/ProductManager.jsx
import React, { useState, useEffect } from 'react';
import ProductList from './ProductList';
import { useNavigate } from 'react-router-dom';
import './styles/ProductManager.css';

function ProductManager() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [form, setForm] = useState({ id: null, barcode: '', description: '', quantity: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    // Filtrar productos para el buscador
    const filtered = products.filter(product => 
      product.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.barcode?.includes(searchTerm)
    );
    setFilteredProducts(filtered);
  }, [searchTerm, products]);

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/products');
      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }
      const data = await response.json();
      setProducts(data);
      setLoading(false);
    } catch (error) {
      setMessage('Error al cargar los productos.');
      console.error('Error al obtener productos:', error);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setShowSuggestions(e.target.value.length > 0);
  };

  const handleSearchSelect = (product) => {
    setForm(product);
    setSearchTerm('');
    setShowSuggestions(false);
    
    // Hacer scroll al formulario
    setTimeout(() => {
      document.querySelector('.product-form').scrollIntoView({ 
        behavior: 'smooth',
        block: 'center'
      });
    }, 100);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { id, ...productData } = form;
    const url = id ? `http://localhost:5000/api/products/${id}` : 'http://localhost:5000/api/products';
    const method = id ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData),
      });
      
      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }
      
      const data = await response.json();
      setMessage(id ? 'Producto actualizado correctamente' : 'Producto agregado correctamente');
      setForm({ id: null, barcode: '', description: '', quantity: '' });
      setSearchTerm('');
      fetchProducts();
      
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Error al guardar el producto.');
      console.error('Error al guardar producto:', error);
    }
  };

  const handleEdit = (product) => {
    setForm(product);
    setSearchTerm('');
    setShowSuggestions(false);
    
    document.querySelector('.product-form').scrollIntoView({ 
      behavior: 'smooth',
      block: 'center'
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      return;
    }
    
    try {
      const response = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }
      
      const data = await response.json();
      setMessage('Producto eliminado correctamente');
      fetchProducts();
      
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Error al eliminar el producto.');
      console.error('Error al eliminar producto:', error);
    }
  };

  const handleGoToReport = () => {
    navigate('/report');
  };

  const handleClearForm = () => {
    setForm({ id: null, barcode: '', description: '', quantity: '' });
    setSearchTerm('');
    setShowSuggestions(false);
  };

  const handleBarcodeSearch = () => {
    if (form.barcode) {
      const product = products.find(p => p.barcode === form.barcode);
      if (product) {
        handleSearchSelect(product);
      }
    }
  };

  if (loading) {
    return <div className="loading">Cargando productos...</div>;
  }

  return (
    <div className="product-manager-container">
      <div className="header-section">
        <h2>Gestión de Productos</h2>
        <button className="report-button" onClick={handleGoToReport}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M14 0H2C0.9 0 0 0.9 0 2v12c0 1.1 0.9 2 2 2h12c1.1 0 2-0.9 2-2V2c0-1.1-0.9-2-2-2zM9 14H3v-2h6v2zm0-3H3V9h6v2zm0-3H3V6h6v2zm4 6h-3V7h3v7zm0-8h-3V3h3v3z"/>
          </svg>
          Ver Reportes
        </button>
      </div>

      {message && (
        <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
          {message}
          <button onClick={() => setMessage('')} className="close-message">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
              <path d="M14 1.41L12.59 0 7 5.59 1.41 0 0 1.41 5.59 7 0 12.59 1.41 14 7 8.41 12.59 14 14 12.59 8.41 7 14 1.41z"/>
            </svg>
          </button>
        </div>
      )}

      {/* Buscador de productos existentes */}
      <div className="search-section">
        <h3>Buscar Producto Existente</h3>
        <div className="search-container">
          <div className="search-input-wrapper">
            <input
              type="text"
              placeholder="Buscar por descripción o código de barras..."
              value={searchTerm}
              onChange={handleSearchChange}
              onFocus={() => setShowSuggestions(searchTerm.length > 0)}
              className="search-input"
            />
            {searchTerm && (
              <button onClick={() => setSearchTerm('')} className="clear-search-btn">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
                  <path d="M14 1.41L12.59 0 7 5.59 1.41 0 0 1.41 5.59 7 0 12.59 1.41 14 7 8.41 12.59 14 14 12.59 8.41 7 14 1.41z"/>
                </svg>
              </button>
            )}
          </div>
          
          {showSuggestions && filteredProducts.length > 0 && (
            <div className="suggestions-dropdown">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="suggestion-item"
                  onClick={() => handleSearchSelect(product)}
                >
                  <div className="suggestion-barcode">{product.barcode}</div>
                  <div className="suggestion-description">{product.description}</div>
                  <div className="suggestion-quantity">Stock: {product.quantity}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Formulario de producto */}
      <div className="form-section">
        <h3>{form.id ? 'Editar Producto' : 'Agregar Nuevo Producto'}</h3>
        <form onSubmit={handleSubmit} className="product-form">
          <div className="form-row">
            <div className="input-group">
              <label>Código de Barras</label>
              <div className="input-with-button">
                <input
                  type="text"
                  name="barcode"
                  placeholder="Ingrese el código de barras"
                  value={form.barcode}
                  onChange={handleInputChange}
                  required
                />
                <button
                  type="button"
                  onClick={handleBarcodeSearch}
                  className="search-barcode-btn"
                  disabled={!form.barcode}
                  title="Buscar por código de barras"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M15.7 14.3l-4.2-4.2c.4-.9.7-1.9.7-3 0-3.3-2.7-6-6-6S0 3.7 0 7s2.7 6 6 6c1.1 0 2.1-.3 3-.7l4.2 4.2c.2.2.4.3.7.3s.5-.1.7-.3c.4-.4.4-1 0-1.4zM6 11c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4z"/>
                  </svg>
                </button>
              </div>
            </div>
            
            <div className="input-group">
              <label>Descripción</label>
              <input
                type="text"
                name="description"
                placeholder="Ingrese la descripción del producto"
                value={form.description}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="input-group">
              <label>Cantidad {form.id && <span className="current-quantity">(Actual: {form.quantity})</span>}</label>
              <input
                type="number"
                name="quantity"
                placeholder="Ingrese la cantidad"
                value={form.quantity}
                onChange={handleInputChange}
                min="0"
                required
              />
            </div>
          </div>
          
          <div className="form-actions">
            <button type="submit" className="btn-submit">
              {form.id ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M13.5 2H12V0.5C12 0.2 11.8 0 11.5 0H10.5C10.2 0 10 0.2 10 0.5V2H6V0.5C6 0.2 5.8 0 5.5 0H4.5C4.2 0 4 0.2 4 0.5V2H2.5C1.7 2 1 2.7 1 3.5V13.5C1 14.3 1.7 15 2.5 15H13.5C14.3 15 15 14.3 15 13.5V3.5C15 2.7 14.3 2 13.5 2ZM13 13.5C13 13.8 12.8 14 12.5 14H3.5C3.2 14 3 13.8 3 13.5V5H13V13.5Z"/>
                    <path d="M4.5 6H5.5C5.8 6 6 6.2 6 6.5V11.5C6 11.8 5.8 12 5.5 12H4.5C4.2 12 4 11.8 4 11.5V6.5C4 6.2 4.2 6 4.5 6Z"/>
                  </svg>
                  Actualizar Producto
                </>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M14 7H9V2C9 1.4 8.6 1 8 1C7.4 1 7 1.4 7 2V7H2C1.4 7 1 7.4 1 8C1 8.6 1.4 9 2 9H7V14C7 14.6 7.4 15 8 15C8.6 15 9 14.6 9 14V9H14C14.6 9 15 8.6 15 8C15 7.4 14.6 7 14 7Z"/>
                  </svg>
                  Agregar Producto
                </>
              )}
            </button>
            
            {form.id && (
              <button type="button" onClick={handleClearForm} className="btn-cancel">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0C3.6 0 0 3.6 0 8C0 12.4 3.6 16 8 16C12.4 16 16 12.4 16 8C16 3.6 12.4 0 8 0ZM10.7 11.3C11.1 11.7 11.1 12.3 10.7 12.7C10.5 12.9 10.3 13 10 13C9.7 13 9.5 12.9 9.3 12.7L8 11.4L6.7 12.7C6.5 12.9 6.3 13 6 13C5.7 13 5.5 12.9 5.3 12.7C4.9 12.3 4.9 11.7 5.3 11.3L6.6 10L5.3 8.7C4.9 8.3 4.9 7.7 5.3 7.3C5.7 6.9 6.3 6.9 6.7 7.3L8 8.6L9.3 7.3C9.7 6.9 10.3 6.9 10.7 7.3C11.1 7.7 11.1 8.3 10.7 8.7L9.4 10L10.7 11.3Z"/>
                </svg>
                Cancelar Edición
              </button>
            )}
          </div>
        </form>
      </div>
      
      <div className="list-section">
        <h3>Inventario de Productos ({products.length})</h3>
        <ProductList
          products={products}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}

export default ProductManager;
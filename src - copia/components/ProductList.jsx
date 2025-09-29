// client/src/components/ProductList.jsx
import React from 'react';
import './styles/ProductList.css'

function ProductList({ products, onEdit, onDelete }) {
  // Función para determinar la clase CSS según la cantidad
  const getQuantityClass = (quantity) => {
    const qty = parseInt(quantity) || 0;
    if (qty === 0) return 'out-of-stock';
    if (qty <= 5) return 'low';
    if (qty <= 15) return 'medium';
    return 'high';
  };

  // Función para obtener el texto descriptivo del nivel de stock
  const getStockLevelText = (quantity) => {
    const qty = parseInt(quantity) || 0;
    if (qty === 0) return 'Agotado';
    if (qty <= 5) return 'Stock bajo';
    if (qty <= 15) return 'Stock medio';
    return 'Stock alto';
  };

  if (products.length === 0) {
    return (
      <div className="product-list-container">
        <div className="empty-state">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="#bdc3c7">
            <path d="M0 0h24v24H0zm0 0h24v24H0zm0 0h24v24H0zm0 0h24v24H0z" fill="none"/>
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
          </svg>
          <p>No hay productos registrados</p>
          <span>Comienza agregando tu primer producto usando el formulario superior</span>
        </div>
      </div>
    );
  }

  return (
    <div className="product-list-container">
      <div className="product-list">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-info">
              <div className="product-barcode">{product.barcode || 'Sin código'}</div>
              <div className="product-description">{product.description || 'Sin descripción'}</div>
              
              <div className="product-meta">
                <div className="product-quantity">
                  <span className="quantity-label">Cantidad:</span>
                  <span className={`quantity-value ${getQuantityClass(product.quantity)}`}>
                    {product.quantity || 0}
                  </span>
                </div>
                
                <div className={`stock-level ${getQuantityClass(product.quantity)}`}>
                  <span className="stock-dot"></span>
                  {getStockLevelText(product.quantity)}
                </div>
              </div>
            </div>
            
            <div className="product-actions">
              <button 
                onClick={() => onEdit(product)} 
                className="btn-edit"
                aria-label="Editar producto"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M13.5 2H12V0.5C12 0.2 11.8 0 11.5 0H10.5C10.2 0 10 0.2 10 0.5V2H6V0.5C6 0.2 5.8 0 5.5 0H4.5C4.2 0 4 0.2 4 0.5V2H2.5C1.7 2 1 2.7 1 3.5V13.5C1 14.3 1.7 15 2.5 15H13.5C14.3 15 15 14.3 15 13.5V3.5C15 2.7 14.3 2 13.5 2ZM13 13.5C13 13.8 12.8 14 12.5 14H3.5C3.2 14 3 13.8 3 13.5V5H13V13.5Z"/>
                  <path d="M4.5 6H5.5C5.8 6 6 6.2 6 6.5V11.5C6 11.8 5.8 12 5.5 12H4.5C4.2 12 4 11.8 4 11.5V6.5C4 6.2 4.2 6 4.5 6Z"/>
                </svg>
                Editar
              </button>
              <button 
                onClick={() => onDelete(product.id)} 
                className="btn-delete"
                aria-label="Eliminar producto"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 0C3.6 0 0 3.6 0 8C0 12.4 3.6 16 8 16C12.4 16 16 12.4 16 8C16 3.6 12.4 0 8 0ZM10.7 11.3C11.1 11.7 11.1 12.3 10.7 12.7C10.5 12.9 10.3 13 10 13C9.7 13 9.5 12.9 9.3 12.7L8 11.4L6.7 12.7C6.5 12.9 6.3 13 6 13C5.7 13 5.5 12.9 5.3 12.7C4.9 12.3 4.9 11.7 5.3 11.3L6.6 10L5.3 8.7C4.9 8.3 4.9 7.7 5.3 7.3C5.7 6.9 6.3 6.9 6.7 7.3L8 8.6L9.3 7.3C9.7 6.9 10.3 6.9 10.7 7.3C11.1 7.7 11.1 8.3 10.7 8.7L9.4 10L10.7 11.3Z"/>
                </svg>
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
// client/src/components/ProductsReport.jsx
import React, { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import './styles/ProductsReport.css';

function ProductsReport() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    const filtered = products.filter(product => 
      product.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.barcode?.includes(searchTerm) ||
      product.id?.toString().includes(searchTerm) ||
      product.quantity?.toString().includes(searchTerm)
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
      console.error('Error al obtener productos:', error);
      setError('No se pudieron cargar los productos');
      setLoading(false);
    }
  };

  const handleExportExcel = () => {
    try {
      const dataForExport = filteredProducts.map(product => ({
        'Código de Barras': product.barcode || 'N/A',
        'Descripción': product.description || 'N/A',
        'Cantidad': product.quantity || 0
      }));
      
      const ws = XLSX.utils.json_to_sheet(dataForExport);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Productos");
      XLSX.writeFile(wb, "reporte_productos.xlsx");
    } catch (error) {
      console.error('Error al exportar a Excel:', error);
      setError('Error al exportar a Excel');
    }
  };

  const handleExportPDF = () => {
    try {
      if (filteredProducts.length === 0) {
        setError('No hay productos para exportar');
        return;
      }

      // Crear un nuevo documento PDF
      const doc = new jsPDF();
      
      // Título
      doc.setFontSize(18);
      doc.setTextColor(40, 40, 40);
      doc.text('Reporte de Productos - Inventario IT', 105, 15, { align: 'center' });
      
      // Fecha
      doc.setFontSize(12);
      doc.setTextColor(100, 100, 100);
      doc.text(`Fecha: ${new Date().toLocaleDateString()}`, 105, 22, { align: 'center' });
      
      // Término de búsqueda si existe
      if (searchTerm) {
        doc.setFontSize(10);
        doc.text(`Filtrado por: "${searchTerm}"`, 105, 29, { align: 'center' });
      }
      
      // Preparar datos para la tabla (SIN ID)
      const headers = [['Código de Barras', 'Descripción', 'Cantidad']];
      const data = filteredProducts.map(product => [
        product.barcode || 'N/A',
        product.description || 'N/A',
        product.quantity || 0
      ]);
      
      // Crear tabla manualmente (método que funciona)
      let yPosition = searchTerm ? 36 : 30;
      const rowHeight = 10;
      const pageHeight = doc.internal.pageSize.height;
      const columnWidths = [40, 120, 30]; // Ajustado para 3 columnas (sin ID)
      const columnPositions = [10, 50, 170]; // Ajustado para 3 columnas (sin ID)
      
      // Dibujar ENCABEZADOS (esto es lo que faltaba)
      doc.setFillColor(66, 139, 202);
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(11);
      doc.setFont(undefined, 'bold');
      
      // Dibujar los encabezados correctos (sin ID)
      headers[0].forEach((header, i) => {
        doc.rect(columnPositions[i], yPosition, columnWidths[i], rowHeight, 'F');
        doc.text(header, columnPositions[i] + 2, yPosition + 7);
      });
      
      yPosition += rowHeight;
      
      // Dibujar datos
      doc.setFontSize(10);
      doc.setTextColor(0, 0, 0);
      doc.setFont(undefined, 'normal');
      
      data.forEach((row, rowIndex) => {
        // Verificar si necesitamos una nueva página
        if (yPosition > pageHeight - 15) {
          doc.addPage();
          yPosition = 20;
          
          // Redibujar encabezados en la nueva página
          doc.setFillColor(66, 139, 202);
          doc.setTextColor(255, 255, 255);
          doc.setFontSize(11);
          doc.setFont(undefined, 'bold');
          
          headers[0].forEach((header, i) => {
            doc.rect(columnPositions[i], yPosition, columnWidths[i], rowHeight, 'F');
            doc.text(header, columnPositions[i] + 2, yPosition + 7);
          });
          
          yPosition += rowHeight;
          doc.setFontSize(10);
          doc.setTextColor(0, 0, 0);
          doc.setFont(undefined, 'normal');
        }
        
        // Dibujar fila (solo 3 columnas, sin ID)
        row.forEach((cell, i) => {
          // Alternar colores de fondo para mejor legibilidad
          if (rowIndex % 2 === 0) {
            doc.setFillColor(240, 240, 240);
          } else {
            doc.setFillColor(255, 255, 255);
          }
          
          doc.rect(columnPositions[i], yPosition, columnWidths[i], rowHeight, 'F');
          // Truncar texto largo para que quepa en la celda
          const cellText = cell.toString().length > 30 
            ? cell.toString().substring(0, 27) + '...' 
            : cell.toString();
          doc.text(cellText, columnPositions[i] + 2, yPosition + 7);
        });
        
        yPosition += rowHeight;
      });
      
      // Guardar PDF
      doc.save('reporte_productos.pdf');
    } catch (error) {
      console.error('Error al exportar a PDF:', error);
      setError('Error al exportar a PDF. Verifique que jspdf esté correctamente instalado.');
    }
  };

  const handleClearSearch = () => {
    setSearchTerm('');
  };

  if (loading) {
    return <div className="loading">Cargando productos...</div>;
  }

  return (
    <div className="report-container">
      <h2>Reporte de Productos</h2>
      
      {error && (
        <div className="error-message">
          {error}
          <button onClick={() => setError(null)}>Cerrar</button>
        </div>
      )}
      
      <div className="search-container">
        <input
          type="text"
          placeholder="Buscar por código, descripción o cantidad..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        {searchTerm && (
          <button onClick={handleClearSearch} className="clear-search-btn">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
              <path d="M14 1.41L12.59 0 7 5.59 1.41 0 0 1.41 5.59 7 0 12.59 1.41 14 7 8.41 12.59 14 14 12.59 8.41 7 14 1.41z"/>
            </svg>
          </button>
        )}
      </div>
      
      <div className="results-info">
        {searchTerm ? (
          <p>Mostrando {filteredProducts.length} de {products.length} productos</p>
        ) : (
          <p>Total de productos: {products.length}</p>
        )}
      </div>

      <div className="export-buttons">
        <button className="btn-excel" onClick={handleExportExcel}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M4 4v8h8V8H8V4H4zm0-1h5v3h3v5h-3v3H4V3zm1 1h3v2h2v3h-1v1H8v1H7v1H6v-1H5v-1h1V9H5V8h1V7h1V6h1V5H5zm4 5h2v3H9v-3z"/>
          </svg>
          Exportar a Excel
        </button>
        <button className="btn-pdf" onClick={handleExportPDF}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M4 4v8h8V8H8V4H4zm0-1h5v3h3v5h-3v3H4V3zm1 6h1v1H5V9zm0 2h1v1H5v-1zm3-2h3v1H8V9zm0 2h2v1H8v-1zm-3-5h1v2H5V6zm3 0h1v2H8V6zm2 0h1v2h-1V6z"/>
          </svg>
          Exportar a PDF
        </button>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="products-table-container">
          <table className="products-table">
            <thead>
              <tr>
                <th>Código de Barras</th>
                <th>Descripción</th>
                <th>Cantidad</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>{product.barcode || 'N/A'}</td>
                  <td>{product.description || 'N/A'}</td>
                  <td>{product.quantity || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="no-products">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="#bdc3c7">
            <path d="M0 0h24v24H0zm0 0h24v24H0zm0 0h24v24H0zm0 0h24v24H0z" fill="none"/>
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
          </svg>
          <p>{searchTerm ? 'No se encontraron productos que coincidan con la búsqueda' : 'No hay productos para mostrar'}</p>
        </div>
      )}
    </div>
  );
}

export default ProductsReport;
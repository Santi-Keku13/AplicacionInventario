// src/services/products.js
import { api } from './api';

export const productsService = {
  // Obtener todos los productos
  getProducts: async () => {
    return await api.get('/api/products');
  },

  // Obtener producto por ID
  getProduct: async (id) => {
    return await api.get(`/api/products/${id}`);
  },

  // Crear nuevo producto
  createProduct: async (productData) => {
    return await api.post('/api/products', productData);
  },

  // Actualizar producto
  updateProduct: async (id, productData) => {
    return await api.put(`/api/products/${id}`, productData);
  },

  // Eliminar producto
  deleteProduct: async (id) => {
    return await api.delete(`/api/products/${id}`);
  },

  // Buscar producto por código de barras
  searchByBarcode: async (barcode) => {
    const products = await api.get('/api/products');
    return products.find(product => product.barcode === barcode);
  }
};

export default productsService;
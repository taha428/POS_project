import api from './api';

const productService = {
  getAllProducts: (filters = {}) =>
    api.get('/products', { params: filters }),

  getProductById: (id) =>
    api.get(`/products/${id}`),

  createProduct: (productData) =>
    api.post('/products', productData),

  updateProduct: (id, productData) =>
    api.put(`/products/${id}`, productData),

  deleteProduct: (id) =>
    api.delete(`/products/${id}`),

  getLowStockProducts: () =>
    api.get('/products/alerts/low-stock'),
};

export default productService;

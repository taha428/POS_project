import api from './api';

const saleService = {
  getAllSales: (filters = {}) =>
    api.get('/sales', { params: filters }),

  getSaleById: (id) =>
    api.get(`/sales/${id}`),

  createSale: (saleData) =>
    api.post('/sales', saleData),

  getSalesReport: (filters = {}) =>
    api.get('/sales/report/summary', { params: filters }),
};

export default saleService;

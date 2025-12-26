import api from './api';

const dashboardService = {
  getDashboardStats: () =>
    api.get('/dashboard/stats'),

  getBestSellingProducts: (params = {}) =>
    api.get('/dashboard/best-selling', { params }),

  getRevenueByDate: (params = {}) =>
    api.get('/dashboard/revenue', { params }),

  getInventoryStatus: () =>
    api.get('/dashboard/inventory'),
};

export default dashboardService;

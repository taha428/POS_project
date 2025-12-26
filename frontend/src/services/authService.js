import api from './api';

const authService = {
  register: (name, email, password, role = 'cashier') =>
    api.post('/auth/register', { name, email, password, role }),

  login: (email, password) =>
    api.post('/auth/login', { email, password }),

  getProfile: () =>
    api.get('/auth/profile'),

  getAllUsers: () =>
    api.get('/auth/users'),

  updateUser: (userId, data) =>
    api.put(`/auth/users/${userId}`, data),

  deleteUser: (userId) =>
    api.delete(`/auth/users/${userId}`),

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  setToken: (token) => {
    localStorage.setItem('token', token);
  },

  getToken: () => localStorage.getItem('token'),

  setUser: (user) => {
    localStorage.setItem('user', JSON.stringify(user));
  },

  getUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated: () => {
    return localStorage.getItem('token') !== null;
  },
};

export default authService;

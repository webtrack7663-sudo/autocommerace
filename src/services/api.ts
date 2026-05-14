import axios from 'axios';

const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || '/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const vehicleService = {
  getVehicles: (filters?: Record<string, any>) =>
    apiClient.get('/vehicles', { params: filters }),
  getVehicleById: (id: number) =>
    apiClient.get(`/vehicles/${id}`),
  getFeaturedVehicles: () =>
    apiClient.get('/vehicles/featured'),
  createVehicle: (data: any) =>
    apiClient.post('/vehicles', data),
  updateVehicle: (id: number, data: any) =>
    apiClient.put(`/vehicles/${id}`, data),
  deleteVehicle: (id: number) =>
    apiClient.delete(`/vehicles/${id}`),
};

export const authService = {
  register: (email: string, password: string, firstName?: string, lastName?: string) =>
    apiClient.post('/auth/register', { email, password, first_name: firstName, last_name: lastName }),
  login: (email: string, password: string) =>
    apiClient.post('/auth/login', { email, password }),
  logout: () =>
    apiClient.post('/auth/logout'),
  refreshToken: (refreshToken: string) =>
    apiClient.post('/auth/refresh-token', { refresh_token: refreshToken }),
};

export const userService = {
  getCurrentUser: () =>
    apiClient.get('/users/me'),
  updateProfile: (data: any) =>
    apiClient.put('/users/me', data),
  getFavorites: () =>
    apiClient.get('/users/favorites'),
  addFavorite: (vehicleId: number) =>
    apiClient.post(`/users/favorites/${vehicleId}`),
  removeFavorite: (vehicleId: number) =>
    apiClient.delete(`/users/favorites/${vehicleId}`),
  getInquiries: () =>
    apiClient.get('/users/inquiries'),
  createInquiry: (data: any) =>
    apiClient.post('/users/inquiries', data),
};

export const adminService = {
  getDashboardStats: () =>
    apiClient.get('/admin/dashboard/stats'),
  getAllVehicles: () =>
    apiClient.get('/admin/vehicles/all'),
  getAllInquiries: (skip: number = 0, limit: number = 1000) =>
    apiClient.get('/admin/inquiries/all', { params: { skip, limit } }),
  getAllUsers: () =>
    apiClient.get('/admin/users/all'),
  updateInquiryStatus: (inquiryId: number, status: string) =>
    apiClient.put(`/admin/inquiries/${inquiryId}/status`, { status }),
};

export const purchaseService = {
  createPurchase: (data: any) =>
    apiClient.post('/purchases', data),
  getPurchases: () =>
    apiClient.get('/purchases'),
  getPurchase: (id: number) =>
    apiClient.get(`/purchases/${id}`),
  updatePurchase: (id: number, data: any) =>
    apiClient.put(`/purchases/${id}`, data),
  getSalesSummary: () =>
    apiClient.get('/purchases/reports/summary'),
};

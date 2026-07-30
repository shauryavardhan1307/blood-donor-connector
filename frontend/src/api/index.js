import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const auth = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  googleLogin: (data) => api.post('/auth/google', data),
  firebaseAuth: (data) => api.post('/auth/firebase', data),
  getProfile: () => api.get('/auth/profile'),
};

export const donors = {
  searchDonors: (params) => api.get('/donors/search', { params }),
  registerDonor: (data) => api.post('/donors', data),
  toggleAvailability: () => api.patch('/donors/availability'),
  getDonorProfile: (id) => api.get(`/donors/${id}`),
};

export const requests = {
  createRequest: (data) => api.post('/requests', data),
  getRequests: (params) => api.get('/requests', { params }),
  respondToRequest: (id) => api.post(`/requests/${id}/respond`),
  updateStatus: (id, status) => api.put(`/requests/${id}/status`, { status }),
};

export const notifications = {
  getNotifications: () => api.get('/notifications'),
  markAsRead: (id) => api.patch(`/notifications/${id}/read`),
  getUnreadCount: () => api.get('/notifications/unread-count'),
};

export default api;

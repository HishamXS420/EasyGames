import axios from "axios";

const API_BASE_URL = "http://localhost:5021/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: async (userData) => {
    const response = await api.post("/auth/register", userData);
    return response.data;
  },
  login: async (credentials) => {
    const response = await api.post("/auth/login", credentials);
    return response.data;
  },
  getCurrentUser: async () => {
    const response = await api.get("/auth/user");
    return response.data;
  },
};

export const productAPI = {
  getAll: async () => {
    const response = await api.get("/products");
    return response.data;
  },
  getById: async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },
  getByCategory: async (category) => {
    const response = await api.get(`/products/category/${category}`);
    return response.data;
  },
  search: async (searchTerm) => {
    const response = await api.get(`/products/search/${searchTerm}`);
    return response.data;
  },
  getCategories: async () => {
    const response = await api.get("/products/categories");
    return response.data;
  },
  create: async (productData) => {
    const response = await api.post("/products", productData);
    return response.data;
  },
  update: async (id, productData) => {
    const response = await api.put(`/products/${id}`, productData);
    return response.data;
  },
  delete: async (id) => {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  },
};

export const cartAPI = {
  get: async () => {
    const response = await api.get("/cart");
    return response.data;
  },
  addItem: async (item) => {
    const response = await api.post("/cart/items", item);
    return response.data;
  },
  updateItem: async (itemId, quantity) => {
    const response = await api.put(`/cart/items/${itemId}`, { quantity });
    return response.data;
  },
  removeItem: async (itemId) => {
    const response = await api.delete(`/cart/items/${itemId}`);
    return response.data;
  },
  clear: async () => {
    const response = await api.delete("/cart");
    return response.data;
  },
};

export const orderAPI = {
  getAll: async () => {
    const response = await api.get("/orders");
    return response.data;
  },
  getById: async (id) => {
    const response = await api.get(`/orders/${id}`);
    return response.data;
  },
  create: async (orderData) => {
    const response = await api.post("/orders", orderData);
    return response.data;
  },
  updateStatus: async (id, status) => {
    const response = await api.put(`/orders/${id}/status`, { status });
    return response.data;
  },
  processPayment: async (orderId, paymentData) => {
    const response = await api.post(`/orders/${orderId}/payment`, paymentData);
    return response.data;
  },
  cancel: async (id) => {
    const response = await api.post(`/orders/${id}/cancel`);
    return response.data;
  },
};

export const dashboardAPI = {
  getStats: async () => {
    const response = await api.get("/dashboard/stats");
    return response.data;
  },
  getRecentOrders: async () => {
    const response = await api.get("/dashboard/recent-orders");
    return response.data;
  },
  getTopProducts: async () => {
    const response = await api.get("/dashboard/top-products");
    return response.data;
  },
};

export const usersAPI = {
  getAll: async () => {
    const response = await api.get("/users");
    return response.data;
  },
  getById: async (id) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },
  update: async (id, userData) => {
    const response = await api.put(`/users/${id}`, userData);
    return response.data;
  },
  delete: async (id) => {
    const response = await api.delete(`/users/${id}`);
    return response.data;
  },
  getStats: async () => {
    const response = await api.get("/users/stats");
    return response.data;
  },
};

export default api;

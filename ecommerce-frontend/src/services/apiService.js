import axios from "axios";

const API_URL = "http://localhost:5021/api";

const api = axios.create({
  baseURL: API_URL,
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

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (userData) => api.post("/auth/register", userData),
  login: (credentials) => api.post("/auth/login", credentials),
  getUsers: () => api.get("/auth/users"),
  deleteUser: (id) => api.delete(`/auth/users/${id}`),
};

export const productsAPI = {
  getAll: () => api.get("/products"),
  getById: (id) => api.get(`/products/${id}`),
  getByCategory: (category) => api.get(`/products/category/${category}`),
  search: (term) => api.get(`/products/search/${term}`),
  getCategories: () => api.get("/products/categories"),
  create: (product) => api.post("/products", product),
  update: (id, product) => api.put(`/products/${id}`, product),
  delete: (id) => api.delete(`/products/${id}`),
};

export const cartAPI = {
  get: () => api.get("/cart"),
  addItem: (item) => api.post("/cart/items", item),
  updateItem: (itemId, data) => api.put(`/cart/items/${itemId}`, data),
  removeItem: (itemId) => api.delete(`/cart/items/${itemId}`),
  clear: () => api.delete("/cart"),
};

export const ordersAPI = {
  getAll: () => api.get("/orders"),
  getById: (id) => api.get(`/orders/${id}`),
  create: (order) => api.post("/orders", order),
  updateStatus: (id, status) => api.put(`/orders/${id}/status`, { status }),
  cancel: (id) => api.post(`/orders/${id}/cancel`),
  processPayment: (id, payment) => api.post(`/orders/${id}/payment`, payment),
};

export const dashboardAPI = {
  getStats: () => api.get("/dashboard/stats"),
  getRecentOrders: () => api.get("/dashboard/recent-orders"),
  getTopProducts: () => api.get("/dashboard/top-products"),
  getOverview: () => api.get("/dashboard/overview"),
};

export const authService = {
  register: async (userData) => {
    const response = await authAPI.register(userData);
    return response.data;
  },
  login: async (credentials) => {
    const response = await authAPI.login(credentials);
    return response.data;
  },
  getUsers: async () => {
    const response = await authAPI.getUsers();
    return response.data;
  },
  deleteUser: async (id) => {
    const response = await authAPI.deleteUser(id);
    return response.data;
  },
};

export const productService = {
  getProducts: async () => {
    const response = await productsAPI.getAll();
    return response.data;
  },
  getProduct: async (id) => {
    const response = await productsAPI.getById(id);
    return response.data;
  },
  getProductsByCategory: async (category) => {
    const response = await productsAPI.getByCategory(category);
    return response.data;
  },
  searchProducts: async (term) => {
    const response = await productsAPI.search(term);
    return response.data;
  },
  getCategories: async () => {
    const response = await productsAPI.getCategories();
    return response.data;
  },
  createProduct: async (product) => {
    const response = await productsAPI.create(product);
    return response.data;
  },
  updateProduct: async (id, product) => {
    const response = await productsAPI.update(id, product);
    return response.data;
  },
  deleteProduct: async (id) => {
    const response = await productsAPI.delete(id);
    return response.data;
  },
};

export const cartService = {
  getCart: async () => {
    const response = await cartAPI.get();
    return response.data;
  },
  addToCart: async (item) => {
    const response = await cartAPI.addItem(item);
    return response.data;
  },
  updateCartItem: async (itemId, data) => {
    const response = await cartAPI.updateItem(itemId, data);
    return response.data;
  },
  removeFromCart: async (itemId) => {
    const response = await cartAPI.removeItem(itemId);
    return response.data;
  },
  clearCart: async () => {
    const response = await cartAPI.clear();
    return response.data;
  },
};

export const orderService = {
  getOrders: async () => {
    const response = await ordersAPI.getAll();
    return response.data;
  },
  getOrder: async (id) => {
    const response = await ordersAPI.getById(id);
    return response.data;
  },
  createOrder: async (order) => {
    const response = await ordersAPI.create(order);
    return response.data;
  },
  updateOrderStatus: async (id, status) => {
    const response = await ordersAPI.updateStatus(id, status);
    return response.data;
  },
  cancelOrder: async (id) => {
    const response = await ordersAPI.cancel(id);
    return response.data;
  },
  processPayment: async (id, payment) => {
    const response = await ordersAPI.processPayment(id, payment);
    return response.data;
  },
};

export const dashboardService = {
  getStats: async () => {
    const response = await dashboardAPI.getStats();
    return response.data;
  },
  getRecentOrders: async () => {
    const response = await dashboardAPI.getRecentOrders();
    return response.data;
  },
  getTopProducts: async () => {
    const response = await dashboardAPI.getTopProducts();
    return response.data;
  },
  getOverview: async () => {
    const response = await dashboardAPI.getOverview();
    return response.data;
  },
};

export default api;

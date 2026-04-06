const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

interface ApiOptions {
  method?: string;
  body?: unknown;
  token?: string;
}

export async function apiRequest(endpoint: string, options: ApiOptions = {}) {
  const { method = 'GET', body, token } = options;
  const headers: HeadersInit = { 'Content-Type': 'application/json' };
  const activeToken = token || (typeof window !== 'undefined' ? localStorage.getItem('token') : null);
  if (activeToken) headers['Authorization'] = `Bearer ${activeToken}`;
  const config: RequestInit = { method, headers };
  if (body) config.body = JSON.stringify(body);
  const response = await fetch(`${API_URL}${endpoint}`, config);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Something went wrong');
  return data;
}

export const authApi = {
  register: (userData: { name: string; email: string; password: string; phone: string }) =>
    apiRequest('/auth/register', { method: 'POST', body: userData }),
  login: (credentials: { email: string; password: string }) =>
    apiRequest('/auth/login', { method: 'POST', body: credentials }),
  getProfile: (token: string) => apiRequest('/auth/profile', { token }),
  updateProfile: (token: string, data: unknown) =>
    apiRequest('/auth/profile', { method: 'PUT', body: data, token }),
  addAddress: (token: string, address: unknown) =>
    apiRequest('/auth/address', { method: 'POST', body: address, token }),
  updateAddress: (token: string, addressId: string, address: unknown) =>
    apiRequest(`/auth/address/${addressId}`, { method: 'PUT', body: address, token }),
};

export const productApi = {
  getAll: (params?: string) => apiRequest(`/products${params ? `?${params}` : ''}`),
  getById: (id: string) => apiRequest(`/products/${id}`),
};

export const categoryApi = {
  getAll: () => apiRequest('/categories'),
};

export const cartApi = {
  get: (token: string) => apiRequest('/cart', { token }),
  add: (token: string, productId: string, quantity = 1) =>
    apiRequest('/cart/add', { method: 'POST', body: { productId, quantity }, token }),
  update: (token: string, productId: string, quantity: number) =>
    apiRequest('/cart/update', { method: 'PUT', body: { productId, quantity }, token }),
  remove: (token: string, productId: string) =>
    apiRequest('/cart/remove', { method: 'DELETE', body: { productId }, token }),
  clear: (token: string) => apiRequest('/cart/clear', { method: 'DELETE', token }),
};

export const orderApi = {
  create: (token: string, orderData: unknown) =>
    apiRequest('/orders', { method: 'POST', body: orderData, token }),
  getMyOrders: (token: string) => apiRequest('/orders/my-orders', { token }),
  getById: (token: string, id: string) => apiRequest(`/orders/${id}`, { token }),
  cancel: (token: string, id: string) =>
    apiRequest(`/orders/${id}/cancel`, { method: 'PUT', token }),
};

export const customApi = {
  calculatePrice: (config: unknown) =>
    apiRequest('/customize/calculate', { method: 'POST', body: config }),
  createOrder: (token: string, orderData: unknown) =>
    apiRequest('/customize/order', { method: 'POST', body: orderData, token }),
  getMyOrders: (token: string) => apiRequest('/customize/my-orders', { token }),
};

export const paymentApi = {
  getKey: () => apiRequest('/payment/key'),
  createOrder: (token: string, orderId: string) =>
    apiRequest('/payment/create-order', { method: 'POST', body: { orderId }, token }),
  createAdvanceOrder: (token: string, customOrderId: string) =>
    apiRequest('/payment/create-advance-order', { method: 'POST', body: { customOrderId }, token }),
  verify: (token: string, data: unknown) =>
    apiRequest('/payment/verify', { method: 'POST', body: data, token }),
  cod: (token: string, orderId: string) =>
    apiRequest('/payment/cod', { method: 'POST', body: { orderId }, token }),
};

export const pricingApi = {
  getAll: () => apiRequest('/pricing'),
};

export const adminApi = {
  login: (credentials: { email: string; password: string }) =>
    apiRequest('/admin/login', { method: 'POST', body: credentials }),
  getAllOrders: (token: string) => apiRequest('/admin/orders', { token }),
  updateOrderStatus: (token: string, id: string, status: string) =>
    apiRequest(`/admin/orders/${id}/status`, { method: 'PUT', body: { status }, token }),
  getAllCustomOrders: (token: string) => apiRequest('/customize/admin/orders', { token }),
  getPricing: () => apiRequest('/pricing'),
  updatePricing: (token: string, id: string, data: unknown) =>
    apiRequest(`/pricing/${id}`, { method: 'PUT', body: data, token }),
  createProduct: (token: string, data: unknown) =>
    apiRequest('/admin/products', { method: 'POST', body: data, token }),
  updateProduct: (token: string, id: string, data: unknown) =>
    apiRequest(`/admin/products/${id}`, { method: 'PUT', body: data, token }),
  deleteProduct: (token: string, id: string) =>
    apiRequest(`/admin/products/${id}`, { method: 'DELETE', token }),
};

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', maximumFractionDigits: 0,
  }).format(price);
}

import api from '@/lib/axios'
import type { Product, Category, Order } from '@/types'

// Auth
export const authApi = {
  register: (data: { name: string; email: string; password: string }) =>
    api.post<{ token: string; user: any }>('/auth/register', data).then(r => r.data),
  login: (data: { email: string; password: string }) =>
    api.post<{ token: string; user: any }>('/auth/login', data).then(r => r.data),
  me: () => api.get('/auth/me').then(r => r.data),
}

// Products
export const productsApi = {
  getAll: (params?: { categoryId?: string; search?: string }) =>
    api.get<Product[]>('/products', { params }).then(r => r.data),
  getOne: (id: string) => api.get<Product>(`/products/${id}`).then(r => r.data),
  create: (data: any) => api.post<Product>('/products', data).then(r => r.data),
  update: (id: string, data: any) => api.put<Product>(`/products/${id}`, data).then(r => r.data),
  remove: (id: string) => api.delete(`/products/${id}`).then(r => r.data),
}

// Categories
export const categoriesApi = {
  getAll: () => api.get<Category[]>('/categories').then(r => r.data),
  create: (data: { name: string; slug: string }) =>
    api.post<Category>('/categories', data).then(r => r.data),
  remove: (id: string) => api.delete(`/categories/${id}`).then(r => r.data),
}

// Orders
export const ordersApi = {
  create: (items: { productId: string; quantity: number }[]) =>
    api.post<Order>('/orders', { items }).then(r => r.data),
  myOrders: () => api.get<Order[]>('/orders/my').then(r => r.data),
  allOrders: () => api.get<Order[]>('/orders').then(r => r.data),
  updateStatus: (id: string, status: string) =>
    api.patch(`/orders/${id}/status`, { status }).then(r => r.data),
}

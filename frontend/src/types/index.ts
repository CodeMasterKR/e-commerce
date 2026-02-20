export interface User {
  id: string
  name: string
  email: string
  role: 'USER' | 'ADMIN'
  createdAt: string
}

export interface Category {
  id: string
  name: string
  slug: string
}

export interface Product {
  id: string
  name: string
  description?: string
  price: number
  stock: number
  imageUrl?: string
  categoryId: string
  category: Category
  createdAt: string
}

export interface OrderItem {
  id: string
  productId: string
  quantity: number
  price: number
  product: { id: string; name: string; imageUrl?: string; price?: number }
}

export interface Order {
  id: string
  userId: string
  status: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED'
  total: number
  items: OrderItem[]
  createdAt: string
  user?: { id: string; name: string; email: string }
}

export interface CartItem {
  product: Product
  quantity: number
}

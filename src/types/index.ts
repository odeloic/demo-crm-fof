export type OrderStatus = 'pending' | 'processing' | 'completed' | 'cancelled'

export interface Customer {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  district: string
  createdAt: string
}

export interface Product {
  id: string
  name: string
  category: string
  price: number
}

export interface OrderItem {
  productId: string
  quantity: number
  unitPrice: number
}

export interface Order {
  id: string
  customerId: string
  items: OrderItem[]
  total: number
  status: OrderStatus
  createdAt: string
  note?: string
}

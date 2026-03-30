import { customers as seedCustomers } from './customers'
import { orders as seedOrders } from './orders'
import { products as seedProducts } from './products'
import type { Customer, Order, Product } from '../types'

export { seedCustomers, seedOrders, seedProducts }

export function getCustomerById(customers: Customer[], id: string): Customer | undefined {
  return customers.find((c) => c.id === id)
}

export function getOrdersByCustomerId(orders: Order[], customerId: string): Order[] {
  return orders.filter((o) => o.customerId === customerId)
}

export function getProductById(id: string): Product | undefined {
  return seedProducts.find((p) => p.id === id)
}

export function getRecentOrders(orders: Order[], count: number): Order[] {
  return [...orders]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, count)
}

export function getStats(customers: Customer[], orders: Order[]) {
  const totalRevenue = orders
    .filter((o) => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.total, 0)

  return {
    customerCount: customers.length,
    orderCount: orders.length,
    totalRevenue,
    averageOrderValue: orders.length > 0 ? Math.round(totalRevenue / orders.filter((o) => o.status !== 'cancelled').length) : 0,
  }
}

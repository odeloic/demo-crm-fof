import { useState } from 'react'
import type { Order, OrderItem } from '../types'
import { seedOrders } from '../data'

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>(seedOrders)

  function addOrder(data: { customerId: string; items: OrderItem[]; note?: string }) {
    const total = data.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0)
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      customerId: data.customerId,
      items: data.items,
      total,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0],
      note: data.note,
    }
    setOrders((prev) => [newOrder, ...prev])
    return newOrder
  }

  return { orders, addOrder }
}

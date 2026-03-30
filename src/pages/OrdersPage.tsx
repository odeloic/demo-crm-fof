import { useState, useCallback } from 'react'
import { Plus } from 'lucide-react'
import type { Order } from '../types'
import { PageHeader } from '../components/layout/PageHeader'
import { SearchInput } from '../components/ui/SearchInput'
import { Table } from '../components/ui/Table'
import { Button } from '../components/ui/Button'
import { SlidePanel } from '../components/ui/SlidePanel'
import { OrderLineItem } from '../components/orders/OrderLineItem'
import { OrderForm } from '../components/orders/OrderForm'
import { useCustomers } from '../hooks/useCustomers'
import { useOrders } from '../hooks/useOrders'
import { useSearch } from '../hooks/useSearch'
import { getCustomerById } from '../data'
import './OrdersPage.css'

export function OrdersPage() {
  const { customers } = useCustomers()
  const { orders, addOrder } = useOrders()
  const [panelOpen, setPanelOpen] = useState(false)

  const searchOrder = useCallback(
    (o: Order, q: string) => {
      const customer = getCustomerById(customers, o.customerId)
      const customerName = customer ? `${customer.firstName} ${customer.lastName}`.toLowerCase() : ''
      return (
        o.id.toLowerCase().includes(q) ||
        customerName.includes(q) ||
        o.status.includes(q)
      )
    },
    [customers]
  )

  const { query, setQuery, filtered } = useSearch(orders, searchOrder)

  const sortedOrders = [...filtered].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )

  function handleSave(data: { customerId: string; items: { productId: string; quantity: number; unitPrice: number }[]; note?: string }) {
    addOrder(data)
    setPanelOpen(false)
  }

  return (
    <div>
      <PageHeader
        title="Orders"
        action={
          <Button icon={<Plus />} onClick={() => setPanelOpen(true)}>
            New Order
          </Button>
        }
      />

      <div className="orders-toolbar">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search orders..."
        />
        <span className="orders-count">{filtered.length} orders</span>
      </div>

      <Table headers={['Order ID', 'Customer', 'Items', 'Total', 'Status', 'Date']}>
        {sortedOrders.map((order) => (
          <OrderLineItem
            key={order.id}
            order={order}
            customer={getCustomerById(customers, order.customerId)}
          />
        ))}
      </Table>

      <SlidePanel
        isOpen={panelOpen}
        onClose={() => setPanelOpen(false)}
        title="New Order"
      >
        <OrderForm
          customers={customers}
          onSave={handleSave}
          onCancel={() => setPanelOpen(false)}
        />
      </SlidePanel>
    </div>
  )
}

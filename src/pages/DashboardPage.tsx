import { useCallback } from 'react'
import { Users, ShoppingCart, DollarSign, TrendingUp } from 'lucide-react'
import { PageHeader } from '../components/layout/PageHeader'
import { Card } from '../components/ui/Card'
import { Table } from '../components/ui/Table'
import { OrderLineItem } from '../components/orders/OrderLineItem'
import { useCustomers } from '../hooks/useCustomers'
import { useOrders } from '../hooks/useOrders'
import { getStats, getRecentOrders, getCustomerById } from '../data'
import { formatCurrency } from '../utils/format'
import './DashboardPage.css'

export function DashboardPage() {
  const { customers } = useCustomers()
  const { orders } = useOrders()
  const stats = getStats(customers, orders)
  const recentOrders = getRecentOrders(orders, 8)

  const findCustomer = useCallback(
    (id: string) => getCustomerById(customers, id),
    [customers]
  )

  return (
    <div>
      <PageHeader title="Dashboard" />

      <div className="dashboard-cards">
        <Card
          icon={<Users />}
          label="Total Customers"
          value={stats.customerCount}
        />
        <Card
          icon={<ShoppingCart />}
          label="Total Orders"
          value={stats.orderCount}
        />
        <Card
          icon={<DollarSign />}
          label="Total Revenue"
          value={formatCurrency(stats.totalRevenue)}
        />
        <Card
          icon={<TrendingUp />}
          label="Avg. Order Value"
          value={formatCurrency(stats.averageOrderValue)}
        />
      </div>

      <div className="dashboard-section">
        <h2 className="dashboard-section-title">Recent Orders</h2>
        <Table headers={['Order ID', 'Customer', 'Items', 'Total', 'Status', 'Date']}>
          {recentOrders.map((order) => (
            <OrderLineItem
              key={order.id}
              order={order}
              customer={findCustomer(order.customerId)}
            />
          ))}
        </Table>
      </div>
    </div>
  )
}

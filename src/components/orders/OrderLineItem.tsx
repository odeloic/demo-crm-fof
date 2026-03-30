import type { Order, Customer } from '../../types'
import { Badge } from '../ui/Badge'
import { formatCurrency, formatDate } from '../../utils/format'

interface OrderLineItemProps {
  order: Order
  customer?: Customer
}

export function OrderLineItem({ order, customer }: OrderLineItemProps) {
  return (
    <tr>
      <td className="cell-mono">{order.id}</td>
      <td className="cell-primary">
        {customer ? `${customer.firstName} ${customer.lastName}` : '—'}
      </td>
      <td>{order.items.length} {order.items.length === 1 ? 'item' : 'items'}</td>
      <td className="cell-primary">{formatCurrency(order.total)}</td>
      <td><Badge status={order.status} /></td>
      <td className="cell-muted">{formatDate(order.createdAt)}</td>
    </tr>
  )
}

import type { Customer } from '../../types'
import { formatDate } from '../../utils/format'

interface CustomerLineItemProps {
  customer: Customer
  orderCount: number
  onClick: () => void
}

export function CustomerLineItem({ customer, orderCount, onClick }: CustomerLineItemProps) {
  return (
    <tr onClick={onClick} style={{ cursor: 'pointer' }}>
      <td className="cell-primary">
        {customer.firstName} {customer.lastName}
      </td>
      <td>{customer.email}</td>
      <td>{customer.phone}</td>
      <td>{customer.district}</td>
      <td>{orderCount}</td>
      <td className="cell-muted">{formatDate(customer.createdAt)}</td>
    </tr>
  )
}

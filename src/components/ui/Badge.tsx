import type { OrderStatus } from '../../types'
import './Badge.css'

interface BadgeProps {
  status: OrderStatus
}

export function Badge({ status }: BadgeProps) {
  return (
    <span className={`badge badge-${status}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

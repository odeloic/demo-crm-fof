import type { ReactNode } from 'react'
import './Card.css'

interface CardProps {
  icon: ReactNode
  label: string
  value: string | number
  subtext?: string
}

export function Card({ icon, label, value, subtext }: CardProps) {
  return (
    <div className="stat-card">
      <div className="stat-card-icon">{icon}</div>
      <div className="stat-card-content">
        <span className="stat-card-label">{label}</span>
        <span className="stat-card-value">{value}</span>
        {subtext && <span className="stat-card-subtext">{subtext}</span>}
      </div>
    </div>
  )
}

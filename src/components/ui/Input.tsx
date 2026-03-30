import type { InputHTMLAttributes } from 'react'
import './Input.css'

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label: string
  value: string
  onChange: (value: string) => void
}

export function Input({ label, value, onChange, className = '', ...props }: InputProps) {
  return (
    <div className={`input-group ${className}`}>
      <label className="input-label">{label}</label>
      <input
        className="input-field"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        {...props}
      />
    </div>
  )
}

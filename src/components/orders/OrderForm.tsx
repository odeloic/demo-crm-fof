import { useState } from 'react'
import type { Customer, OrderItem } from '../../types'
import { seedProducts, getProductById } from '../../data'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { Button } from '../ui/Button'
import { formatCurrency } from '../../utils/format'
import { Plus, Trash2 } from 'lucide-react'

interface OrderFormProps {
  customers: Customer[]
  onSave: (data: { customerId: string; items: OrderItem[]; note?: string }) => void
  onCancel: () => void
}

const productOptions = seedProducts.map((p) => ({
  value: p.id,
  label: `${p.name} — ${formatCurrency(p.price)}`,
}))

export function OrderForm({ customers, onSave, onCancel }: OrderFormProps) {
  const [customerId, setCustomerId] = useState('')
  const [note, setNote] = useState('')
  const [items, setItems] = useState<{ productId: string; quantity: number }[]>([
    { productId: seedProducts[0].id, quantity: 1 },
  ])

  const customerOptions = customers.map((c) => ({
    value: c.id,
    label: `${c.firstName} ${c.lastName}`,
  }))

  function addItem() {
    setItems([...items, { productId: seedProducts[0].id, quantity: 1 }])
  }

  function removeItem(index: number) {
    setItems(items.filter((_, i) => i !== index))
  }

  function updateItem(index: number, field: 'productId' | 'quantity', value: string | number) {
    setItems(items.map((item, i) => (i === index ? { ...item, [field]: value } : item)))
  }

  const total = items.reduce((sum, item) => {
    const product = getProductById(item.productId)
    return sum + (product ? product.price * item.quantity : 0)
  }, 0)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!customerId) return
    const orderItems: OrderItem[] = items.map((item) => {
      const product = getProductById(item.productId)!
      return { productId: item.productId, quantity: item.quantity, unitPrice: product.price }
    })
    onSave({ customerId, items: orderItems, note: note || undefined })
  }

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Select
          label="Customer"
          options={customerOptions}
          value={customerId}
          onChange={setCustomerId}
          placeholder="Select a customer"
        />

        <div>
          <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--text)', letterSpacing: '0.01em', display: 'block', marginBottom: 8 }}>
            Items
          </label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {items.map((item, index) => (
              <div key={index} style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
                <div style={{ flex: 1 }}>
                  <Select
                    label=""
                    options={productOptions}
                    value={item.productId}
                    onChange={(v) => updateItem(index, 'productId', v)}
                  />
                </div>
                <div style={{ width: 70 }}>
                  <Input
                    label=""
                    type="number"
                    value={String(item.quantity)}
                    onChange={(v) => updateItem(index, 'quantity', Math.max(1, Number(v)))}
                    placeholder="Qty"
                  />
                </div>
                {items.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 34,
                      height: 36,
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-md)',
                      background: 'transparent',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                    }}
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={addItem}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              marginTop: 8,
              padding: '4px 0',
              border: 'none',
              background: 'transparent',
              color: 'var(--text-muted)',
              fontSize: 12,
              cursor: 'pointer',
            }}
          >
            <Plus size={13} /> Add item
          </button>
        </div>

        <Input label="Note (optional)" value={note} onChange={setNote} placeholder="Any special instructions..." />

        <div style={{
          padding: '12px 0',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 14,
          fontWeight: 600,
          color: 'var(--text-primary)',
        }}>
          <span>Total</span>
          <span>{formatCurrency(total)}</span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
        <Button type="submit">Create Order</Button>
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  )
}

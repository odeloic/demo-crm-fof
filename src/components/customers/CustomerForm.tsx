import { useState, useEffect } from 'react'
import type { Customer } from '../../types'
import { Input } from '../ui/Input'
import { Select } from '../ui/Select'
import { Button } from '../ui/Button'

interface CustomerFormProps {
  customer?: Customer | null
  onSave: (data: Omit<Customer, 'id' | 'createdAt'>) => void
  onCancel: () => void
}

const districtOptions = [
  { value: 'Gasabo', label: 'Gasabo' },
  { value: 'Kicukiro', label: 'Kicukiro' },
  { value: 'Nyarugenge', label: 'Nyarugenge' },
]

export function CustomerForm({ customer, onSave, onCancel }: CustomerFormProps) {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [district, setDistrict] = useState('Gasabo')

  useEffect(() => {
    if (customer) {
      setFirstName(customer.firstName)
      setLastName(customer.lastName)
      setEmail(customer.email)
      setPhone(customer.phone)
      setAddress(customer.address)
      setDistrict(customer.district)
    } else {
      setFirstName('')
      setLastName('')
      setEmail('')
      setPhone('')
      setAddress('')
      setDistrict('Gasabo')
    }
  }, [customer])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    onSave({ firstName, lastName, email, phone, address, district })
  }

  return (
    <form className="customer-form" onSubmit={handleSubmit}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Input label="First Name" value={firstName} onChange={setFirstName} placeholder="e.g. Diane" required />
        <Input label="Last Name" value={lastName} onChange={setLastName} placeholder="e.g. Mutoni" required />
        <Input label="Email" type="email" value={email} onChange={setEmail} placeholder="e.g. diane@gmail.com" required />
        <Input label="Phone" value={phone} onChange={setPhone} placeholder="+250 7XX XXX XXX" required />
        <Input label="Address" value={address} onChange={setAddress} placeholder="e.g. KG 11 Ave, Kimihurura" required />
        <Select label="District" options={districtOptions} value={district} onChange={setDistrict} />
      </div>

      <div style={{ display: 'flex', gap: 8, marginTop: 24 }}>
        <Button type="submit">
          {customer ? 'Update Customer' : 'Add Customer'}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  )
}

import { useState } from 'react'
import type { Customer } from '../types'
import { seedCustomers } from '../data'

export function useCustomers() {
  const [customers, setCustomers] = useState<Customer[]>(seedCustomers)

  function addCustomer(data: Omit<Customer, 'id' | 'createdAt'>) {
    const newCustomer: Customer = {
      ...data,
      id: `cust-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    }
    setCustomers((prev) => [newCustomer, ...prev])
    return newCustomer
  }

  function updateCustomer(id: string, data: Omit<Customer, 'id' | 'createdAt'>) {
    setCustomers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...data } : c))
    )
  }

  function deleteCustomer(id: string) {
    setCustomers((prev) => prev.filter((c) => c.id !== id))
  }

  return { customers, addCustomer, updateCustomer, deleteCustomer }
}

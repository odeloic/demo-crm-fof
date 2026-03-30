import { useState, useCallback } from 'react'
import { Plus } from 'lucide-react'
import type { Customer } from '../types'
import { PageHeader } from '../components/layout/PageHeader'
import { SearchInput } from '../components/ui/SearchInput'
import { Table } from '../components/ui/Table'
import { Button } from '../components/ui/Button'
import { SlidePanel } from '../components/ui/SlidePanel'
import { CustomerLineItem } from '../components/customers/CustomerLineItem'
import { CustomerForm } from '../components/customers/CustomerForm'
import { useCustomers } from '../hooks/useCustomers'
import { useOrders } from '../hooks/useOrders'
import { useSearch } from '../hooks/useSearch'
import { getOrdersByCustomerId } from '../data'
import './CustomersPage.css'

const searchCustomer = (c: Customer, q: string) =>
  `${c.firstName} ${c.lastName}`.toLowerCase().includes(q) ||
  c.email.toLowerCase().includes(q) ||
  c.phone.includes(q) ||
  c.district.toLowerCase().includes(q)

export function CustomersPage() {
  const { customers, addCustomer, updateCustomer } = useCustomers()
  const { orders } = useOrders()
  const { query, setQuery, filtered } = useSearch(customers, searchCustomer)
  const [panelOpen, setPanelOpen] = useState(false)
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null)

  const openAdd = useCallback(() => {
    setEditingCustomer(null)
    setPanelOpen(true)
  }, [])

  const openEdit = useCallback((customer: Customer) => {
    setEditingCustomer(customer)
    setPanelOpen(true)
  }, [])

  const closePanel = useCallback(() => {
    setPanelOpen(false)
    setEditingCustomer(null)
  }, [])

  function handleSave(data: Omit<Customer, 'id' | 'createdAt'>) {
    if (editingCustomer) {
      updateCustomer(editingCustomer.id, data)
    } else {
      addCustomer(data)
    }
    closePanel()
  }

  return (
    <div>
      <PageHeader
        title="Customers"
        action={
          <Button icon={<Plus />} onClick={openAdd}>
            Add Customer
          </Button>
        }
      />

      <div className="customers-toolbar">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search customers..."
        />
        <span className="customers-count">{filtered.length} customers</span>
      </div>

      <Table headers={['Name', 'Email', 'Phone', 'District', 'Orders', 'Joined']}>
        {filtered.map((customer) => (
          <CustomerLineItem
            key={customer.id}
            customer={customer}
            orderCount={getOrdersByCustomerId(orders, customer.id).length}
            onClick={() => openEdit(customer)}
          />
        ))}
      </Table>

      <SlidePanel
        isOpen={panelOpen}
        onClose={closePanel}
        title={editingCustomer ? 'Edit Customer' : 'New Customer'}
      >
        <CustomerForm
          customer={editingCustomer}
          onSave={handleSave}
          onCancel={closePanel}
        />
      </SlidePanel>
    </div>
  )
}

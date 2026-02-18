import React from 'react'
import CustomerItem from '../CustomerItem/CustomerItem'
import './CustomerList.css'

function CustomerList({ customers, deleteCustomer }) {
  return (
    <ul className="customer-list">
      {customers.map((customer) => (
        <CustomerItem 
          customer={customer} 
          deleteCustomer={deleteCustomer} 
        />
      ))}
    </ul>
  )
}

export default CustomerList;
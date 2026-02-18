import React, { useState } from 'react';
import './CustomerForm.css';

const CustomerForm = ({ addNewCustomer }) => {
  const [customerName, setCustomerName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!customerName.trim()) return; // Boş girişi engelle
    addNewCustomer(customerName);
    setCustomerName(""); // Inputu temizle
  };

  return (
    <form className='customer-form' onSubmit={handleSubmit}>
      <input 
        type="text" 
        className="customer-input" 
        placeholder="Yeni Müşteri Ekle" 
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
      />
      <button type="submit">
        <i className="bi bi-plus-lg"></i> 
      </button> 
    </form>
  );
};

export default CustomerForm;
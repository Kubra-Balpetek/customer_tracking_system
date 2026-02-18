import React from 'react';
import './CustomerItem.css';

const CustomerItem = ({ customer, deleteCustomer }) => {
return (
     <li className="customer-item">
        <div className="customer-info">
             <img 
          src={`https://i.pravatar.cc/150?u=${customer.id}`} 
          alt="" 
          className="customer-avatar" 
        />
        <span className="customer-name">{customer.name}</span>
        </div>
        <button 
        className="delete-button" 
        onClick={() => deleteCustomer(customer.id)} // Silme fonksiyonunu tetikler
      >
        <i className="bi bi-trash3"></i>
        </button>
        </li>
  );
};

export default CustomerItem;
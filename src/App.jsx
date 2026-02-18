import { useState } from 'react';
import CustomerForm from './components/CustomerForm/CustomerForm';
import CustomerList from './components/CustomerList/CustomerList';
import './App.css';

function App() {
  const [customers, setCustomers] = useState([]);

  const addNewCustomer = (newName) => {
    const newCustomer = {
      id: Math.random(),
      name: newName
    };
    setCustomers((prev) => [...prev, newCustomer]);
  };

  const deleteCustomer = (id) => {
    setCustomers(customers.filter((c) => c.id !== id));
  };

  return (
    <div className="App">
      {/* Başlığı buraya tekrar ekledik */}
      <h1 className="main-title">Müşteri Takip Sistemi</h1>
      <CustomerForm addNewCustomer={addNewCustomer} />
      {customers.length > 0 ? (
        <CustomerList customers={customers} deleteCustomer={deleteCustomer} />
      ) : (
        <p className="empty-message">Henüz kayıtlı müşteri bulunmuyor.</p>
      )}
    </div>
  );
}

export default App;
import React, { useEffect, useState } from 'react';
import './Orders.css';

const Orders = () => {
  const [medicines, setMedicines] = useState([]);
  const [customerOrders, setCustomerOrders] = useState([]);
  const [form, setForm] = useState({
    customerName: '',
    address: '',
    phone: '',
    medicineName: '',
    dateAvailable: '',
    quantity: '',
  });

  useEffect(() => {
    fetch('http://localhost:8080/api/medicines')
      .then(response => response.json())
      .then(data => {
        const outOfStock = data.filter(med => med.quantity <= 0);
        setMedicines(outOfStock);
      });

    fetch('http://localhost:8080/api/orders')
      .then(response => response.json())
      .then(data => setCustomerOrders(data));
  }, []);

  const handleOrder = (medicineId) => {
    const collectionDate = new Date();
    collectionDate.setDate(collectionDate.getDate() + 3);

    const orderData = {
      customerName: form.customerName,
      address: form.address,
      phoneNumber: form.phone,
      medicineName: form.medicineName,
      availabilityDate: collectionDate.toLocaleDateString(),
      quantity: form.quantity,
      collected: false,
    };

    fetch('http://localhost:8080/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    })
      .then(response => response.json())
      .then(newOrder => {
        setCustomerOrders([...customerOrders, newOrder]);
        setForm({
          customerName: '',
          address: '',
          phone: '',
          medicineName: '',
          dateAvailable: '',
          quantity: '',
        });
      })
      .catch(error => {
        console.error("Error saving order:", error);
        alert("Failed to save order to backend.");
      });
  };

  const markAsCollected = (id) => {
    fetch(`http://localhost:8080/api/orders/collected/${id}`, {
      method: 'PUT',
    })
      .then(() => {
        const updatedOrders = customerOrders.map(order => {
          if (order.id === id) {
            order.collected = true;
          }
          return order;
        });
        setCustomerOrders(updatedOrders);
      })
      .catch(error => {
        console.error("Error marking order as collected:", error);
        alert("Failed to update the order status.");
      });
  };

  const handleDone = (id) => {
    // OPTIONAL: Delete from backend too
    fetch(`http://localhost:8080/api/orders/${id}`, {
      method: 'DELETE',
    })
      .then(() => {
        // Remove from frontend list
        const updatedOrders = customerOrders.filter(order => order.id !== id);
        setCustomerOrders(updatedOrders);
      })
      .catch(error => {
        console.error("Error deleting order:", error);
        alert("Failed to delete the order.");
      });
  };

  const isOverdue = (dateAvailable, collected) => {
    const today = new Date().toISOString().split('T')[0];
    return !collected && dateAvailable < today;
  };

  return (
    <div className="orders-page">
      <h2>Out of Stock - Place Order</h2>
      {medicines.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Manufacturer</th>
              <th>Action</th>
              <th>Collection Date</th>
            </tr>
          </thead>
          <tbody>
            {medicines.map(med => (
              <tr key={med.id}>
                <td>{med.name}</td>
                <td>{med.manufacturer}</td>
                <td>
                  <button onClick={() => handleOrder(med.id)}>
                    Order
                  </button>
                </td>
                <td>{form.dateAvailable || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <h2 style={{ marginTop: '40px' }}>Customer Order Entry</h2>
      <div className="form-grid">
        <input type="text" name="customerName" placeholder="Customer Name" value={form.customerName} onChange={e => setForm({ ...form, customerName: e.target.value })} />
        <input type="text" name="address" placeholder="Address" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
        <input type="text" name="phone" placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
        <input type="text" name="medicineName" placeholder="Medicine Name" value={form.medicineName} onChange={e => setForm({ ...form, medicineName: e.target.value })} />
        <input type="date" name="dateAvailable" value={form.dateAvailable} onChange={e => setForm({ ...form, dateAvailable: e.target.value })} />
        <input type="number" name="quantity" placeholder="Quantity" value={form.quantity} onChange={e => setForm({ ...form, quantity: e.target.value })} />

        <button onClick={handleOrder}>Add Order</button>
      </div>

      <table className="orders-table">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Address</th>
            <th>Phone</th>
            <th>Medicine</th>
            <th>Available Date</th>
            <th>Qty</th>
            <th>Status</th>
            <th>Mark Collected</th>
          </tr>
        </thead>
        <tbody>
          {customerOrders.map(order => (
            <tr key={order.id} className={isOverdue(order.availabilityDate, order.collected) ? 'overdue' : ''}>
              <td>{order.customerName}</td>
              <td>{order.address}</td>
              <td>{order.phoneNumber}</td>
              <td>{order.medicineName}</td>
              <td>{order.availabilityDate}</td>
              <td>{order.quantity}</td>
              <td>{order.collected ? 'Collected' : 'Pending'}</td>
              <td>
                {!order.collected ? (
                  <button onClick={() => markAsCollected(order.id)}>Mark as Collected</button>
                ) : (
                  <button onClick={() => handleDone(order.id)}>Done</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;

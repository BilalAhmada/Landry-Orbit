import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './ProfilePage.css';

const ProfilePage = () => {
  const [currentOrders, setCurrentOrders] = useState([]);
  const [previousOrders, setPreviousOrders] = useState([]);
  const [donationOrders, setDonationOrders] = useState([]);

 useEffect(() => {
  const fetchOrders = async () => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    if (!userInfo) return;

    try {
      const response = await axios.get('http://localhost:5050/api/orders/myorders', {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      });

      const allOrders = response.data || [];

     const donations = allOrders.filter(order => Number(order.totalAmount) === 0);
const current = allOrders.filter(order =>
  Number(order.totalAmount) > 0 &&
  order.status !== 'cancelled' &&
  order.status !== 'delivered'
);
const previous = allOrders.filter(order =>
  order.status === 'cancelled' || order.status === 'delivered'
);


      setDonationOrders(donations);
      setCurrentOrders(current);
      setPreviousOrders(previous);
    } catch (error) {
      console.error("Failed to fetch orders", error);
    }
  };

  fetchOrders();
}, []);


  const renderCurrentOrder = (order) => (
  <div className="order-card" key={order._id}>
    <h4>Order ID: {order._id}</h4>
    <p><strong>Date:</strong> {order.date}</p>
    <p><strong>Status:</strong> {order.status}</p>
    <p><strong>Area:</strong> {order.area}</p>
    <p><strong>Clothes:</strong> {order.clothesAmount}</p>
    <p><strong>Total Amount:</strong> {order.totalAmount === 0 ? "Donation" : `Rs. ${order.totalAmount}`}</p>
  </div>
);

  const renderPreviousOrder = (order) => (
    <div className="order-card" key={order._id}>
      <h4>Order ID: {order._id}</h4>
      <p><strong>Date:</strong> {order.date}</p>
      <p><strong>Status:</strong> {order.status}</p>
    </div>
  );

  const renderDonationOrder = (order) => (
    <div className="order-card" key={order._id}>
      <h4>Donation ID: {order._id}</h4>
      <p><strong>Date:</strong> {order.date}</p>
      {/* <p><strong>Status:</strong> {order}</p> */}
      <p><strong>Note:</strong> {order.donationNote || "None"}</p>
    </div>
  );

  return (
    <div className="profile-page">
      <div className="profile-header">
        <h2>Welcome to Your Profile</h2>
        <p>Here’s your order history and settings:</p>
      </div>

      {/* Current Orders */}
      <div className="current-order-section">
        <h3>Current Orders</h3>
        {currentOrders.length === 0 ? (
          <p>No current orders.</p>
        ) : (
          <div className="orders-list">
            {currentOrders.map(renderCurrentOrder)}
          </div>
        )}
      </div>

      {/* Previous Orders */}
      <div className="previous-orders-section">
        <h3>Previous Orders</h3>
        {previousOrders.length === 0 ? (
          <p>No previous orders.</p>
        ) : (
          <div className="orders-list">
            {previousOrders.map(renderPreviousOrder)}
          </div>
        )}
      </div>

      {/* Donation Orders */}
      <div className="donation-orders-section">
        <h3>Donations</h3>
        {donationOrders.length === 0 ? (
          <p>No donations made yet.</p>
        ) : (
          <div className="orders-list">
            {donationOrders.map(renderDonationOrder)}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;

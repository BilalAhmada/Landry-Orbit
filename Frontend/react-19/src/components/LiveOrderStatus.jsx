import React, { useEffect, useState } from "react";
import axios from "axios";
import "./LiveOrderStatus.css";

const LiveOrderStatus = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = async () => {
    try {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));
      if (!userInfo || !userInfo.token) {
        setError("Please login to view your order status.");
        setLoading(false);
        return;
      }

      const response = await axios.get(
        "http://localhost:5050/api/orders/user/latest",
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      if (Array.isArray(response.data)) {
        setOrders(response.data);
      } else {
        setOrders([]);
      }

      setLoading(false);
    } catch (err) {
      if (err.response && err.response.status === 404) {
        setOrders([]);
      } else {
        setError("Failed to fetch order status.");
      }
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 10000); // Refresh every 10s
    return () => clearInterval(interval);
  }, []);

  // ✅ Filter out delivered and cancelled orders
  const filteredOrders = orders.filter((order) =>
    ["pending", "in-progress", "ready"].includes(order.status)
  );

  return (
    <div className="live-status-container">
      <h2 className="status-heading">Live Order Status</h2>

      {loading ? (
        <p className="status-loading">Loading...</p>
      ) : error ? (
        <p className="status-error">{error}</p>
      ) : filteredOrders.length > 0 ? (
        filteredOrders.map((order) => (
          <div className="status-card" key={order._id}>
            <p>
              <strong>Order ID:</strong> {order._id}
            </p>
            <p>
              <strong>Status:</strong>{" "}
              <span className="status-highlight">{order.status}</span>
            </p>
            {order.totalAmount !== undefined && (
              <p>
                <strong>Total Amount:</strong> PKR {order.totalAmount}
              </p>
            )}
            <p>
              <strong>Placed on:</strong>{" "}
              {new Date(order.createdAt).toLocaleString()}
            </p>
          </div>
        ))
      ) : (
        <p className="no-orders">No current orders found.</p>
      )}
    </div>
  );
};

export default LiveOrderStatus;

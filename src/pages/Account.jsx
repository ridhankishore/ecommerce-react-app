import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Account = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const storedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(storedOrders);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>My Account</h1>
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <div>
          {orders.map((order) => (
            <div key={order.id} style={{ border: "1px solid #ccc", padding: 10, marginBottom: 10 }}>
              <h2>Order ID: {order.id}</h2>
              <p>Total: ₹{order.total}</p>
              <p>Date: {order.date}</p>
              <p>
                Shipping: {order.shipping?.name}, {order.shipping?.address}, {order.shipping?.city}
              </p>
              <Link to={`/account/order/${order.id}`}>View Order Details</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Account;

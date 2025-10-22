// src/pages/OrderDetails.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const OrderDetails = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const latestOrder = JSON.parse(localStorage.getItem("latestOrder"));
    if (latestOrder && latestOrder.id === orderId) setOrder(latestOrder);
  }, [orderId]);

  const cancelOrder = () => {
    localStorage.removeItem("latestOrder");
    alert("Order canceled successfully!");
    navigate("/account");
  };

  if (!order) return <p>Order not found.</p>;

  return (
    <div>
      <h1>Order Details</h1>
      <p>Order ID: {order.id}</p>
      <p>Total: ₹{order.total}</p>
      <p>Shipping: {order.shipping.name}, {order.shipping.address}, {order.shipping.city}</p>
      <h3>Items:</h3>
      <ul>
        {order.items.map((item) => (
          <li key={item.id}>{item.name} x {item.qty} - ₹{item.price * item.qty}</li>
        ))}
      </ul>
      <button onClick={cancelOrder} style={{ marginTop: 10 }}>Cancel Order</button>
    </div>
  );
};

export default OrderDetails;

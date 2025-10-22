import React from "react";
import { useLocation, Link } from "react-router-dom";

export default function OrderConfirmation() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) return <p>No order details available.</p>;

  return (
    <div className="order-container">
      <h1>Order Confirmed!</h1>
      <p>Thank you, {order.name}.</p>
      <p>Total Amount Paid: ₹{order.total}</p>
      <p>A confirmation email has been sent to: {order.email}</p>
      <p>Shipping Address: {order.address}</p>
      <Link to="/shop"><button className="checkout-btn">Back to Shop</button></Link>
    </div>
  );
}

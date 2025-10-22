import React, { useState } from "react";
import { useCart } from "../context/CartContext.jsx";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const {  total, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", address: "", email: "" });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    // Normally here you would send order to backend
    clearCart();
    navigate("/order-confirmation", { state: { order: { ...form, total } } });
  };

  return (
    <div className="checkout-container">
      <h1>Checkout</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input type="text" name="address" placeholder="Shipping Address" value={form.address} onChange={handleChange} required />
        <div className="checkout-summary">
          <h3>Total: ₹{total}</h3>
        </div>
        <button type="submit" className="checkout-btn">Place Order</button>
      </form>
    </div>
  );
}

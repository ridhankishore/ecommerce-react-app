// src/pages/Cart.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

const Cart = () => {
  const { cartItems, removeFromCart, updateQty, total } = useCart();
  const navigate = useNavigate();

  return (
    <div className="cart-container">
      {cartItems.map(item => (
        <div key={item.id} className="cart-item">
          <div>{item.name}</div>
          <div>
            <input type="number" value={item.qty} onChange={e => updateQty(item.id, Number(e.target.value))} />
            <button onClick={() => removeFromCart(item.id)}>Remove</button>
          </div>
          <div>₹{item.price * item.qty}</div>
        </div>
      ))}
      <div className="cart-total">Total: ₹{total}</div>
      <button className="checkout-btn" onClick={() => navigate("/checkout")}>Proceed to Checkout</button>
    </div>
  );
};

export default Cart;

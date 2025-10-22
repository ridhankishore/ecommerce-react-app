import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function Shop() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/products.json")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="shop-grid">
     {products.map(p => (
      <div key={p.id} className="product-card">
        <img src={p.image} alt={p.name} />
        <h3>{p.name}</h3>
        <p>₹{p.price.toFixed(2)}</p>
      <div>
        <button onClick={() => addToCart(p)}>Add to Cart</button>
        <Link to={`/product/${p.id}`}><button>View</button></Link>
      </div>
    </div>
  ))}
</div>
  );
}

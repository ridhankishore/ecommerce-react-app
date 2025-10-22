import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(undefined); // undefined = loading

  useEffect(() => {
    fetch("/products.json")
      .then(res => res.json())
      .then(data => {
        const found = data.find(p => String(p.id) === String(id));
        setProduct(found || null);
      })
      .catch(err => {
        console.error(err);
        setProduct(null);
      });
  }, [id]);

  if (product === undefined) return <div style={{ padding: 20 }}>Loading...</div>;
  if (product === null) return <div style={{ padding: 20 }}>Product not found.</div>;

  return (
    <div style={{ padding: 20 }}>
      <h1>{product.name}</h1>
      <img src={product.image} alt={product.name} style={{ width: 300, height: 300, objectFit: "cover" }} />
      <p>{product.description}</p>
      <p>Price: ₹{product.price.toFixed(2)}</p>
      <button onClick={() => addToCart(product)}>Add to cart</button>
    </div>
  );
}

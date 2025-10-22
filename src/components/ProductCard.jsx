import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div style={{ border: "1px solid #ccc", padding: "1rem", marginBottom: "1rem", display: "flex", gap: 12 }}>
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.name} width="120" style={{ objectFit: "cover" }} />
      </Link>

      <div style={{ flex: 1 }}>
        <h3 style={{ margin: "0 0 0.5rem 0" }}>
          <Link to={`/product/${product.id}`} style={{ textDecoration: "none", color: "inherit" }}>
            {product.name}
          </Link>
        </h3>

        <p style={{ margin: "0.25rem 0" }}>${product.price}</p>
        <p style={{ margin: "0.25rem 0", color: "#555" }}>{product.description}</p>
        <p style={{ margin: "0.25rem 0" }}>Rating: {product.rating} ⭐</p>

        <div style={{ marginTop: 8 }}>
          <button
            onClick={() => addToCart(product, 1)}
            style={{
              padding: "0.4rem 0.8rem",
              background: "#007bff",
              color: "white",
              border: "none",
              borderRadius: 6,
              cursor: "pointer"
            }}
          >
            Add to Cart
          </button>

          <Link to={`/product/${product.id}`} style={{ marginLeft: 8, textDecoration: "none" }}>
            <button style={{ padding: "0.4rem 0.8rem", borderRadius: 6 }}>View</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;

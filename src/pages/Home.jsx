// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-container">
      <h1>Welcome to Our E-Commerce Store!</h1>
      <p>Browse our products and shop easily.</p>
      <div style={{ marginTop: "1.5rem" }}>
        <Link to="/shop"><button>Shop</button></Link>
        <Link to="/cart"><button>Cart</button></Link>
      </div>
    </div>
  );
};

export default Home;
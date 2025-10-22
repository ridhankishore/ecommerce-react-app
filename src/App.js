import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import Cart from "./pages/Cart.jsx";
import Account from "./pages/Account.jsx";
import Checkout from "./pages/Checkout.jsx";
import OrderConfirmation from "./pages/OrderConfirmation.jsx";
import OrderDetails from "./pages/OrderDetails.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { useAuth } from "./context/AuthContext.jsx";
import { useCart } from "./context/CartContext.jsx";

function App() {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();

  return (
    <Router>
      <nav style={{ padding: "1rem", display: "flex", justifyContent: "space-between", borderBottom: "1px solid #ccc" }}>
        <div>
          <Link to="/" style={{ marginRight: 12 }}>Home</Link>
          <Link to="/shop" style={{ marginRight: 12 }}>Shop</Link>
        </div>
        <div>
          <Link to="/cart" style={{ marginRight: 12 }}>Cart ({cartItems.length})</Link>
          {user ? (
            <>
              <Link to="/account" style={{ marginRight: 8 }}>{user.email}</Link>
              <button onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ marginRight: 8 }}>Login</Link>
              <Link to="/signup">Sign up</Link>
            </>
          )}
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/account" element={<ProtectedRoute><Account /></ProtectedRoute>} />
        <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/account/order/:orderId" element={<OrderDetails />} />
      </Routes>
    </Router>
  );
}

export default App;

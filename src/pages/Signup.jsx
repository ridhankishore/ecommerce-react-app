// src/pages/Signup.jsx
import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await signup(email, password, name);
      navigate("/account");
    } catch (err) {
      setError(err.message || "Failed to sign up");
    }
  }

  return (
    <div style={{ maxWidth: 420, margin: "2rem auto" }}>
      <h1>Create account</h1>
      {error && <div style={{ color: "red" }}>{error}</div>}
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 8 }}>
        <input placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit" style={{ padding: "0.5rem" }}>Sign up</button>
      </form>
      <div style={{ marginTop: 8 }}>
        Already have an account? <Link to="/login">Login</Link>
      </div>
    </div>
  );
}

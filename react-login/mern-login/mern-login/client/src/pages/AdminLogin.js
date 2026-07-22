// pages/AdminLogin.js
// This page shows a login form for Admins.
// It works exactly like UserLogin.js, but it calls the /api/admin/login endpoint
// and navigates to /admin-dashboard on success.

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function AdminLogin() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Notice the endpoint here is "/admin/login" instead of "/user/login"
      const response = await api.post("/admin/login", { name, password });

      if (response.data.success) {
        navigate("/admin-dashboard");
      } else {
        setError(response.data.message);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="page-container">
      <div className="login-box">
        <h2>Admin Login</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn">
            Login
          </button>
        </form>

        {error && <p className="error-message">{error}</p>}
      </div>
    </div>
  );
}

export default AdminLogin;

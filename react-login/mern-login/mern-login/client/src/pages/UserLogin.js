// pages/UserLogin.js
// This page shows a login form for regular Users.
// On successful login, it navigates to /user-dashboard.

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

function UserLogin() {
  // State variables to store what the user types into the form
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  // State variable to store an error message if login fails
  const [error, setError] = useState("");

  const navigate = useNavigate();

  // This function runs when the form is submitted (Login button clicked)
  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent the page from refreshing on form submit

    try {
      // Send a POST request to our backend with the entered username and password
      const response = await api.post("/user/login", { name, password });

      if (response.data.success) {
        // Login successful -> go to the User Dashboard page
        navigate("/user-dashboard");
      } else {
        // Login failed -> show the error message returned by the backend
        setError(response.data.message);
      }
    } catch (err) {
      // This runs if the server is down or there is a network error
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="page-container">
      <div className="login-box">
        <h2>User Login</h2>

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

        {/* Only show this paragraph if there is an error message */}
        {error && <p className="error-message">{error}</p>}
      </div>
    </div>
  );
}

export default UserLogin;

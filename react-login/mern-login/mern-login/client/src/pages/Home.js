// pages/Home.js
// This is the landing page of the app.
// It shows two buttons that navigate to the User Login and Admin Login pages.

import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  // useNavigate() gives us a function to programmatically change the URL/page
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <h1>Welcome to MERN Login App</h1>

      <div className="button-group">
        {/* Clicking this button takes the user to the /user-login page */}
        <button className="btn" onClick={() => navigate("/user-login")}>
          User Login
        </button>

        {/* Clicking this button takes the user to the /admin-login page */}
        <button className="btn" onClick={() => navigate("/admin-login")}>
          Admin Login
        </button>
      </div>
    </div>
  );
}

export default Home;

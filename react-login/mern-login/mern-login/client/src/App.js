// App.js
// This is the main component of our React app.
// It sets up React Router so different URLs show different pages (components).

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Import all our page components
import Home from "./pages/Home";
import UserLogin from "./pages/UserLogin";
import AdminLogin from "./pages/AdminLogin";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    // BrowserRouter enables client-side routing (changing pages without reloading)
    <BrowserRouter>
      <Routes>
        {/* Each Route maps a URL path to a specific page component */}
        <Route path="/" element={<Home />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

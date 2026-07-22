// index.js
// This is the entry point of our React application.
// It takes the App component and renders it inside the "root" div in index.html.

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./App.css"; // global styles used across the app

// Find the "root" div from public/index.html
const root = ReactDOM.createRoot(document.getElementById("root"));

// Render our App component inside that div
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// api.js
// This file creates a single, reusable Axios instance for talking to our backend.
// Instead of writing "http://localhost:5000" in every component, we set it up once here.

import axios from "axios";

// baseURL points to our Express backend server
const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Export this instance so pages like UserLogin.js and AdminLogin.js can import and use it
export default api;

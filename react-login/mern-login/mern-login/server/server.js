// server.js
// This is the main entry point of our backend application.
// It sets up the Express server, connects to MongoDB, and registers our API routes.

const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

// Import our route files
const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");

// Create the Express application
const app = express();

// ----- MIDDLEWARE -----
// cors() allows our React frontend (running on a different port, e.g. 3000)
// to make requests to this backend (running on port 5000).
app.use(cors());

// express.json() lets our server understand JSON data sent in request bodies
// (this is needed to read req.body.name and req.body.password from the frontend)
app.use(express.json());

// ----- CONNECT TO DATABASE -----
connectDB();

// ----- ROUTES -----
// Any request starting with "/api/user" will be handled by userRoutes.js
app.use("/api/user", userRoutes);

// Any request starting with "/api/admin" will be handled by adminRoutes.js
app.use("/api/admin", adminRoutes);

// A simple test route to check if the server is running
app.get("/", (req, res) => {
  res.send("MERN Login App Backend is running...");
});

// ----- START SERVER -----
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

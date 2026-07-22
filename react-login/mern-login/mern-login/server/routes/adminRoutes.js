// routes/adminRoutes.js
// This file contains all the API routes related to the "Admin" login.
// The logic is the same as userRoutes.js, but it checks the "admins" collection instead.

const express = require("express");
const router = express.Router();
const Admin = require("../models/Admin"); // import the Admin model to talk to the "admins" collection

// POST /api/admin/login
router.post("/login", async (req, res) => {
  try {
    // Get username and password sent from the frontend
    const { name, password } = req.body;

    // Search the "admins" collection for a matching document
    const admin = await Admin.findOne({ name, password });

    if (admin) {
      // Matching admin found -> login successful
      res.json({ success: true, message: "Login Successful" });
    } else {
      // No match found -> login failed
      res.json({ success: false, message: "Invalid Username or Password" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

// Export the router so it can be used in server.js
module.exports = router;

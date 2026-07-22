// routes/userRoutes.js
// This file contains all the API routes related to the "User" login.

const express = require("express");
const router = express.Router();      // router lets us group related routes together
const User = require("../models/User"); // import the User model to talk to the "users" collection

// POST /api/user/login
// This route checks if the username and password match a document in the "users" collection.
router.post("/login", async (req, res) => {
  try {
    // Get username and password sent from the frontend (React) in the request body
    const { name, password } = req.body;

    // Search the "users" collection for a document with matching name AND password
    const user = await User.findOne({ name, password });

    if (user) {
      // If a matching user is found, login is successful
      res.json({ success: true, message: "Login Successful" });
    } else {
      // If no matching user is found, login fails
      res.json({ success: false, message: "Invalid Username or Password" });
    }
  } catch (error) {
    // If something goes wrong on the server (e.g. DB error), send a 500 response
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
});

// Export the router so it can be used in server.js
module.exports = router;

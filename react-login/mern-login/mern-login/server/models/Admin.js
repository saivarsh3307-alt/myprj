// models/Admin.js
// This file defines the structure (schema) of an "Admin" document in MongoDB.
// It is almost identical to User.js, but it maps to a separate "admins" collection.

const mongoose = require("mongoose");

// Define the fields for an admin document.
const adminSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
});

// This creates a Model named "Admin", which maps to the "admins" collection in MongoDB.
module.exports = mongoose.model("Admin", adminSchema);

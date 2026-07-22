// models/User.js
// This file defines the structure (schema) of a "User" document in MongoDB.
// Mongoose uses this schema to create, read, and validate documents in the "users" collection.

const mongoose = require("mongoose");

// Define the fields that every user document will have.
const userSchema = new mongoose.Schema({
  name: {
    type: String,       // name must be text
    required: true,     // name is compulsory
  },
  password: {
    type: String,       // password is stored as plain text (no bcrypt, as per requirements)
    required: true,
  },
});

// mongoose.model() creates a Model from the schema.
// "User" (singular, capitalized) will automatically map to the "users" collection in MongoDB.
module.exports = mongoose.model("User", userSchema);

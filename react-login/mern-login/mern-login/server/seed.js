// seed.js
// This is a helper script (NOT part of the running server) used to insert
// sample User and Admin documents into MongoDB, so you can test the login pages
// immediately without manually using MongoDB Compass or the mongo shell.
//
// Run it once with: npm run seed

const mongoose = require("mongoose");
const connectDB = require("./db");
const User = require("./models/User");
const Admin = require("./models/Admin");

const seedData = async () => {
  await connectDB();

  // Clear existing data first so we don't create duplicates if run multiple times
  await User.deleteMany({});
  await Admin.deleteMany({});

  // Insert sample users
  await User.insertMany([
    { name: "user1", password: "12345" },
    { name: "john", password: "john123" },
  ]);

  // Insert sample admin
  await Admin.insertMany([{ name: "admin", password: "admin123" }]);

  console.log("Sample Users and Admins added successfully!");

  // Close the database connection and exit the script
  mongoose.connection.close();
};

seedData();

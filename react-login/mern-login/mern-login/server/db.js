// db.js
// This file is responsible for connecting our backend to MongoDB.
// We keep this logic separate from server.js to keep the code clean and organized.

const mongoose = require("mongoose");

// This is the connection string for our local MongoDB database.
// "mern-login-app" is the name of the database that will be created automatically.
const MONGO_URI = "mongodb://127.0.0.1:27017/mern-login-app";

// This function connects to MongoDB using Mongoose.
const connectDB = async () => {
  try {
    // mongoose.connect() returns a promise, so we use async/await
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB Connected Successfully");
  } catch (error) {
    // If connection fails, log the error and stop the server
    console.error("MongoDB Connection Failed:", error.message);
    process.exit(1);
  }
};

// Export the function so it can be used in server.js
module.exports = connectDB;

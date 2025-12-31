// This file handles the MongoDB database connection

// Import mongoose library
const mongoose = require('mongoose');

// Function to connect to MongoDB
const connectDB = async () => {
  try {
    // Connect to MongoDB using the connection string from .env file
    const conn = await mongoose.connect(process.env.MONGO_URI);
    
    // Log success message
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // Log error message if connection fails
    console.error(`Error: ${error.message}`);
    // Exit the process with failure
    process.exit(1);
  }
};

// Export the function so we can use it in other files
module.exports = connectDB;

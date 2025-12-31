// Main server file - This is where our Express app starts

// Load environment variables from .env file
require('dotenv').config();

// Import required modules
const express = require('express');
const connectDB = require('./config/db');
const articleRoutes = require('./routes/articles');

// Create Express app
const app = express();

// Connect to MongoDB database
connectDB();

// Middleware to parse JSON request bodies
app.use(express.json());

// Basic route for testing if server is running
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to BeyondChats Web Scraping API',
    endpoints: {
      'GET /articles': 'Get all articles',
      'GET /articles/:id': 'Get single article',
      'POST /articles': 'Create new article',
      'PUT /articles/:id': 'Update article',
      'DELETE /articles/:id': 'Delete article',
      'GET /articles/scrape': 'Scrape and save articles'
    }
  });
});

// Mount article routes
app.use('/articles', articleRoutes);

// Get port from environment variable or use 5000 as default
const PORT = process.env.PORT || 5000;

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Visit http://localhost:${PORT} to see available endpoints`);
});

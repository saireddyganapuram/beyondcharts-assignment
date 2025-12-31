// This file defines the structure of our Article data in MongoDB

// Import mongoose library
const mongoose = require('mongoose');

// Create a schema (structure) for our articles
const articleSchema = new mongoose.Schema({
  // Article title - required field
  title: {
    type: String,
    required: true
  },
  // Article URL - required field
  url: {
    type: String,
    required: true
  },
  // Image URL - optional field
  imageUrl: {
    type: String
  },
  // Article excerpt/summary - optional field
  excerpt: {
    type: String
  },
  // Author name - optional field
  author: {
    type: String
  },
  // Publication date - optional field
  publicationDate: {
    type: Date
  },
  // When this record was created in our database
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Create a model from the schema
// This allows us to interact with the 'articles' collection in MongoDB
const Article = mongoose.model('Article', articleSchema);

// Export the model so we can use it in other files
module.exports = Article;

// This file contains all the API routes for articles

// Import required modules
const express = require('express');
const router = express.Router();
const Article = require('../models/Article');
const { scrapeOldestArticles } = require('../utils/scraper');

// GET /articles - Get all articles from database
router.get('/', async (req, res) => {
  try {
    // Find all articles in the database
    const articles = await Article.find();
    
    // Send the articles as JSON response
    res.json({
      success: true,
      count: articles.length,
      data: articles
    });
  } catch (error) {
    // Send error response
    console.error('Error fetching articles:', error.message);
    res.status(500).json({
      success: false,
      error: 'Server error while fetching articles'
    });
  }
});

// GET /scrape - Trigger scraping and save to database
// IMPORTANT: This route must come BEFORE /:id route
// Otherwise Express will treat "scrape" as an ID parameter
router.get('/scrape', async (req, res) => {
  try {
    console.log('Scraping triggered via API...');
    
    // Scrape the oldest 5 articles
    const scrapedArticles = await scrapeOldestArticles();
    
    // Save each article to database
    const savedArticles = [];
    
    for (const articleData of scrapedArticles) {
      // Check if article already exists (by URL)
      const existingArticle = await Article.findOne({ url: articleData.url });
      
      if (existingArticle) {
        console.log(`Article already exists: ${articleData.title}`);
        savedArticles.push(existingArticle);
      } else {
        // Create new article
        const newArticle = await Article.create(articleData);
        console.log(`Saved new article: ${articleData.title}`);
        savedArticles.push(newArticle);
      }
    }
    
    // Send success response
    res.json({
      success: true,
      message: `Scraped and saved ${savedArticles.length} articles`,
      data: savedArticles
    });
  } catch (error) {
    // Send error response
    console.error('Error during scraping:', error.message);
    res.status(500).json({
      success: false,
      error: 'Server error during scraping process'
    });
  }
});

// GET /articles/:id - Get a single article by ID
router.get('/:id', async (req, res) => {
  try {
    // Get the article ID from the URL parameter
    const articleId = req.params.id;
    
    // Find the article by ID
    const article = await Article.findById(articleId);
    
    // Check if article exists
    if (!article) {
      return res.status(404).json({
        success: false,
        error: 'Article not found'
      });
    }
    
    // Send the article as JSON response
    res.json({
      success: true,
      data: article
    });
  } catch (error) {
    // Send error response
    console.error('Error fetching article:', error.message);
    res.status(500).json({
      success: false,
      error: 'Server error while fetching article'
    });
  }
});

// POST /articles - Create a new article
router.post('/', async (req, res) => {
  try {
    // Get article data from request body
    const { title, url, imageUrl, excerpt, author, publicationDate } = req.body;
    
    // Validate required fields
    if (!title || !url) {
      return res.status(400).json({
        success: false,
        error: 'Please provide title and url'
      });
    }
    
    // Create new article
    const article = await Article.create({
      title,
      url,
      imageUrl,
      excerpt,
      author,
      publicationDate
    });
    
    // Send success response
    res.status(201).json({
      success: true,
      data: article
    });
  } catch (error) {
    // Send error response
    console.error('Error creating article:', error.message);
    res.status(500).json({
      success: false,
      error: 'Server error while creating article'
    });
  }
});

// PUT /articles/:id - Update an article
router.put('/:id', async (req, res) => {
  try {
    // Get the article ID from the URL parameter
    const articleId = req.params.id;
    
    // Find and update the article
    const article = await Article.findByIdAndUpdate(
      articleId,
      req.body,
      {
        new: true, // Return the updated document
        runValidators: true // Run validation on update
      }
    );
    
    // Check if article exists
    if (!article) {
      return res.status(404).json({
        success: false,
        error: 'Article not found'
      });
    }
    
    // Send success response
    res.json({
      success: true,
      data: article
    });
  } catch (error) {
    // Send error response
    console.error('Error updating article:', error.message);
    res.status(500).json({
      success: false,
      error: 'Server error while updating article'
    });
  }
});

// DELETE /articles/:id - Delete an article
router.delete('/:id', async (req, res) => {
  try {
    // Get the article ID from the URL parameter
    const articleId = req.params.id;
    
    // Find and delete the article
    const article = await Article.findByIdAndDelete(articleId);
    
    // Check if article exists
    if (!article) {
      return res.status(404).json({
        success: false,
        error: 'Article not found'
      });
    }
    
    // Send success response
    res.json({
      success: true,
      message: 'Article deleted successfully',
      data: article
    });
  } catch (error) {
    // Send error response
    console.error('Error deleting article:', error.message);
    res.status(500).json({
      success: false,
      error: 'Server error while deleting article'
    });
  }
});

// Export the router
module.exports = router;


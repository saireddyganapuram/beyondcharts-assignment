// This file contains functions to scrape articles from BeyondChats blog

// Import required libraries
const axios = require('axios');
const cheerio = require('cheerio');

// Base URL for the blog
const BASE_URL = 'https://beyondchats.com/blogs';

// Function to find the last page number
async function findLastPage() {
  try {
    console.log('Finding last page number...');
    
    // Fetch the first page
    const response = await axios.get(BASE_URL);
    const html = response.data;
    
    // Load HTML into cheerio
    const $ = cheerio.load(html);
    
    // Find all pagination links
    let lastPage = 1;
    
    // Look for pagination links (usually in <a> tags with page numbers)
    $('a').each((index, element) => {
      const href = $(element).attr('href');
      
      // Check if href contains '/blogs/page/'
      if (href && href.includes('/blogs/page/')) {
        // Extract page number from URL
        const match = href.match(/\/blogs\/page\/(\d+)/);
        if (match) {
          const pageNum = parseInt(match[1]);
          if (pageNum > lastPage) {
            lastPage = pageNum;
          }
        }
      }
    });
    
    console.log(`Last page found: ${lastPage}`);
    return lastPage;
    
  } catch (error) {
    console.error('Error finding last page:', error.message);
    throw error;
  }
}

// Function to scrape articles from a specific page
async function scrapeArticlesFromPage(pageNumber) {
  try {
    console.log(`Scraping page ${pageNumber}...`);
    
    // Build the URL for the specific page
    const url = `${BASE_URL}/page/${pageNumber}/`;
    
    // Fetch the page
    const response = await axios.get(url);
    const html = response.data;
    
    // Load HTML into cheerio
    const $ = cheerio.load(html);
    
    // Array to store articles
    const articles = [];
    
    // Find all article elements (adjust selector based on actual HTML structure)
    // Common selectors: article, .post, .blog-post, etc.
    $('article').each((index, element) => {
      const article = {};
      
      // Extract title
      const titleElement = $(element).find('h2 a, h3 a, .entry-title a, .post-title a').first();
      article.title = titleElement.text().trim();
      
      // Extract URL
      article.url = titleElement.attr('href');
      
      // Make sure URL is absolute
      if (article.url && !article.url.startsWith('http')) {
        article.url = `https://beyondchats.com${article.url}`;
      }
      
      // Extract image URL
      const imageElement = $(element).find('img').first();
      article.imageUrl = imageElement.attr('src') || imageElement.attr('data-src') || '';
      
      // Extract excerpt/summary
      const excerptElement = $(element).find('.excerpt, .entry-summary, .post-excerpt, p').first();
      article.excerpt = excerptElement.text().trim();
      
      // Extract author
      const authorElement = $(element).find('.author, .post-author, .entry-author').first();
      article.author = authorElement.text().trim() || 'Unknown';
      
      // Extract publication date from <time> tag
      const timeElement = $(element).find('time').first();
      const datetime = timeElement.attr('datetime');
      
      if (datetime) {
        article.publicationDate = new Date(datetime);
      } else {
        // Try to parse date from text if datetime attribute is not available
        const dateText = timeElement.text().trim();
        if (dateText) {
          article.publicationDate = new Date(dateText);
        }
      }
      
      // Only add article if it has at least a title and URL
      if (article.title && article.url) {
        articles.push(article);
      }
    });
    
    console.log(`Found ${articles.length} articles on page ${pageNumber}`);
    return articles;
    
  } catch (error) {
    console.error(`Error scraping page ${pageNumber}:`, error.message);
    throw error;
  }
}

// Main function to scrape the 5 oldest articles
async function scrapeOldestArticles() {
  try {
    console.log('Starting scraping process...');
    
    // Step 1: Find the last page number
    const lastPage = await findLastPage();
    
    // Step 2: Scrape articles from the last page (oldest articles)
    const articles = await scrapeArticlesFromPage(lastPage);
    
    // Step 3: Get only the first 5 articles
    const oldestArticles = articles.slice(0, 5);
    
    console.log(`Successfully scraped ${oldestArticles.length} oldest articles`);
    return oldestArticles;
    
  } catch (error) {
    console.error('Error in scraping process:', error.message);
    throw error;
  }
}

// Export the functions
module.exports = {
  scrapeOldestArticles,
  findLastPage,
  scrapeArticlesFromPage
};

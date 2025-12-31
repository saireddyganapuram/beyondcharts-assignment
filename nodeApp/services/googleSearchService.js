const puppeteer = require('puppeteer');
const config = require('../config/config');
const Logger = require('../utils/logger');
const { isArticleUrl, delay } = require('../utils/helpers');

/**
 * Search Google for a query and return top article URLs
 * @param {string} query - Search query (article title)
 * @returns {Promise<Array>} Array of URLs from search results
 */
async function searchGoogle(query) {
  let browser;
  
  try {
    Logger.info(`Searching Google for: "${query}"`);
    
    // Launch browser
    browser = await puppeteer.launch(config.puppeteer);
    const page = await browser.newPage();
    
    // Set user agent to avoid detection
    await page.setUserAgent(
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    );
    
    // Navigate to Google Search
    const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    await page.goto(searchUrl, { waitUntil: 'networkidle2', timeout: 30000 });
    
    // Wait a bit for results to load
    await delay(2000);
    
    // Extract search result links
    const results = await page.evaluate(() => {
      const links = [];
      
      // Get all search result links (excluding Google's own links)
      const searchResults = document.querySelectorAll('a[href]');
      
      searchResults.forEach(link => {
        const href = link.href;
        
        // Filter out Google's own links and ads
        if (
          href && 
          href.startsWith('http') && 
          !href.includes('google.com') &&
          !href.includes('youtube.com') &&
          !href.includes('webcache') &&
          !href.includes('/search?')
        ) {
          // Get the title from the link or nearby h3
          const h3 = link.querySelector('h3');
          const title = h3 ? h3.textContent : link.textContent;
          
          links.push({
            url: href,
            title: title.trim()
          });
        }
      });
      
      return links;
    });
    
    await browser.close();
    
    // Remove duplicates and filter for article URLs
    const uniqueResults = [];
    const seenUrls = new Set();
    
    for (const result of results) {
      // Clean URL (remove tracking parameters)
      const cleanUrl = result.url.split('&')[0];
      
      if (!seenUrls.has(cleanUrl) && isArticleUrl(cleanUrl)) {
        seenUrls.add(cleanUrl);
        uniqueResults.push({
          url: cleanUrl,
          title: result.title
        });
        
        // Stop when we have enough results
        if (uniqueResults.length >= config.script.searchResultsCount) {
          break;
        }
      }
    }
    
    Logger.success(`Found ${uniqueResults.length} article URLs from Google`);
    uniqueResults.forEach((result, index) => {
      Logger.info(`  ${index + 1}. ${result.title}`);
      Logger.info(`     ${result.url}`);
    });
    
    return uniqueResults;
    
  } catch (error) {
    if (browser) {
      await browser.close();
    }
    Logger.error('Failed to search Google', error);
    throw error;
  }
}

module.exports = {
  searchGoogle
};

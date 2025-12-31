const axios = require('axios');
const cheerio = require('cheerio');
const Logger = require('../utils/logger');
const { sanitizeText } = require('../utils/helpers');

/**
 * Scrape main content from an article URL
 * @param {string} url - URL to scrape
 * @returns {Promise<Object>} Scraped article data
 */
async function scrapeArticle(url) {
  try {
    Logger.info(`Scraping content from: ${url}`);
    
    // Fetch the HTML
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      },
      timeout: 15000
    });
    
    const html = response.data;
    const $ = cheerio.load(html);
    
    // Remove unwanted elements
    $('script, style, nav, header, footer, aside, iframe, .ad, .advertisement, .social-share').remove();
    
    // Try to extract the main content using common selectors
    let content = '';
    let title = '';
    
    // Extract title
    title = $('h1').first().text() || 
            $('title').text() || 
            $('meta[property="og:title"]').attr('content') || 
            'Untitled Article';
    
    // Try multiple content selectors (ordered by specificity)
    const contentSelectors = [
      'article',
      '[role="main"]',
      '.post-content',
      '.article-content',
      '.entry-content',
      '.content',
      'main',
      '.post-body',
      '.article-body'
    ];
    
    for (const selector of contentSelectors) {
      const element = $(selector);
      if (element.length > 0) {
        content = element.text();
        break;
      }
    }
    
    // Fallback: get all paragraphs if no main content found
    if (!content || content.length < 200) {
      const paragraphs = $('p').map((i, el) => $(el).text()).get();
      content = paragraphs.join('\n\n');
    }
    
    // Clean up the content
    content = sanitizeText(content);
    title = sanitizeText(title);
    
    // Validate content
    if (content.length < 100) {
      throw new Error('Scraped content is too short (less than 100 characters)');
    }
    
    Logger.success(`Successfully scraped ${content.length} characters from article`);
    
    return {
      url,
      title,
      content,
      scrapedAt: new Date().toISOString()
    };
    
  } catch (error) {
    Logger.error(`Failed to scrape article from ${url}`, error);
    throw error;
  }
}

/**
 * Scrape multiple articles
 * @param {Array} urls - Array of URL objects with url and title
 * @returns {Promise<Array>} Array of scraped articles
 */
async function scrapeMultipleArticles(urls) {
  const scrapedArticles = [];
  
  for (const urlObj of urls) {
    try {
      const article = await scrapeArticle(urlObj.url);
      scrapedArticles.push(article);
      
      // Add delay between requests to be respectful
      await new Promise(resolve => setTimeout(resolve, 1000));
    } catch (error) {
      Logger.warn(`Skipping article due to scraping error: ${urlObj.url}`);
      // Continue with other articles even if one fails
    }
  }
  
  return scrapedArticles;
}

module.exports = {
  scrapeArticle,
  scrapeMultipleArticles
};

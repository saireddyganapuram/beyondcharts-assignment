const axios = require('axios');
const config = require('../config/config');
const Logger = require('../utils/logger');

/**
 * Fetch all articles from the CRUD API
 * @returns {Promise<Array>} Array of articles
 */
async function fetchArticles() {
  try {
    const url = `${config.api.baseUrl}${config.api.articlesEndpoint}`;
    Logger.info(`Fetching articles from ${url}`);
    
    const response = await axios.get(url);
    
    if (response.data && Array.isArray(response.data)) {
      Logger.success(`Fetched ${response.data.length} articles`);
      return response.data;
    } else if (response.data && response.data.data && Array.isArray(response.data.data)) {
      // Handle case where articles are nested in a 'data' property
      Logger.success(`Fetched ${response.data.data.length} articles`);
      return response.data.data;
    } else {
      Logger.warn('Unexpected response format from API');
      return [];
    }
  } catch (error) {
    Logger.error('Failed to fetch articles from API', error);
    throw error;
  }
}

/**
 * Update an article via the CRUD API
 * @param {string} id - Article ID
 * @param {Object} data - Updated article data
 * @returns {Promise<Object>} Updated article
 */
async function updateArticle(id, data) {
  try {
    const url = `${config.api.baseUrl}${config.api.articlesEndpoint}/${id}`;
    Logger.info(`Updating article ${id}`);
    
    const response = await axios.put(url, data);
    
    Logger.success(`Successfully updated article ${id}`);
    return response.data;
  } catch (error) {
    Logger.error(`Failed to update article ${id}`, error);
    throw error;
  }
}

/**
 * Create a new article via the CRUD API
 * @param {Object} data - Article data
 * @returns {Promise<Object>} Created article
 */
async function createArticle(data) {
  try {
    const url = `${config.api.baseUrl}${config.api.articlesEndpoint}`;
    Logger.info('Creating new article');
    
    const response = await axios.post(url, data);
    
    Logger.success('Successfully created new article');
    return response.data;
  } catch (error) {
    Logger.error('Failed to create article', error);
    throw error;
  }
}

module.exports = {
  fetchArticles,
  updateArticle,
  createArticle
};

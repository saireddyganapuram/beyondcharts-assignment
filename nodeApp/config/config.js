require('dotenv').config();

const config = {
  // Gemini API Configuration
  gemini: {
    apiKey: process.env.GEMINI_API_KEY,
    model: 'gemini-pro'
  },

  // CRUD API Configuration
  api: {
    baseUrl: process.env.API_BASE_URL || 'http://localhost:3000',
    articlesEndpoint: process.env.API_ARTICLES_ENDPOINT || '/api/articles'
  },

  // Script Configuration
  script: {
    maxArticlesToProcess: parseInt(process.env.MAX_ARTICLES_TO_PROCESS) || 5,
    searchResultsCount: parseInt(process.env.SEARCH_RESULTS_COUNT) || 2,
    requestDelay: parseInt(process.env.REQUEST_DELAY_MS) || 2000
  },

  // Puppeteer Configuration
  puppeteer: {
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  }
};

// Validate required configuration
function validateConfig() {
  const errors = [];

  if (!config.gemini.apiKey) {
    errors.push('GEMINI_API_KEY is required in .env file');
  }

  if (!config.api.baseUrl) {
    errors.push('API_BASE_URL is required in .env file');
  }

  if (errors.length > 0) {
    console.error('Configuration errors:');
    errors.forEach(error => console.error(`  - ${error}`));
    process.exit(1);
  }
}

validateConfig();

module.exports = config;

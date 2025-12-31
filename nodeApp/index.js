const articleService = require('./services/articleService');
const googleSearchService = require('./services/googleSearchService');
const scraperService = require('./services/scraperService');
const llmService = require('./services/llmService');
const Logger = require('./utils/logger');
const { addCitations, delay } = require('./utils/helpers');
const config = require('./config/config');

/**
 * Main function to process and enhance articles
 */
async function main() {
  try {
    Logger.divider();
    Logger.info('🚀 Starting Article Enhancement Script');
    Logger.divider();
    
    // Step 1: Fetch articles from API
    Logger.step(1, 5, 'Fetching articles from CRUD API...');
    const articles = await articleService.fetchArticles();
    
    if (!articles || articles.length === 0) {
      Logger.warn('No articles found to process');
      return;
    }
    
    // Limit the number of articles to process
    const articlesToProcess = articles.slice(0, config.script.maxArticlesToProcess);
    Logger.info(`Processing ${articlesToProcess.length} out of ${articles.length} articles`);
    Logger.divider();
    
    // Process each article
    for (let i = 0; i < articlesToProcess.length; i++) {
      const article = articlesToProcess[i];
      const articleNum = i + 1;
      
      try {
        Logger.info(`\n📄 Processing Article ${articleNum}/${articlesToProcess.length}`);
        Logger.info(`Title: ${article.title || 'Untitled'}`);
        Logger.info(`ID: ${article._id || article.id}`);
        Logger.divider();
        
        // Step 2: Search Google for the article title
        Logger.step(2, 5, `Searching Google for: "${article.title}"`);
        const searchResults = await googleSearchService.searchGoogle(article.title);
        
        if (searchResults.length === 0) {
          Logger.warn('No search results found, skipping this article');
          continue;
        }
        
        // Add delay to avoid rate limiting
        await delay(config.script.requestDelay);
        
        // Step 3: Scrape content from top search results
        Logger.step(3, 5, `Scraping content from ${searchResults.length} articles...`);
        const scrapedArticles = await scraperService.scrapeMultipleArticles(searchResults);
        
        if (scrapedArticles.length === 0) {
          Logger.warn('Failed to scrape any reference articles, skipping this article');
          continue;
        }
        
        Logger.success(`Successfully scraped ${scrapedArticles.length} reference articles`);
        
        // Step 4: Enhance article using LLM
        Logger.step(4, 5, 'Enhancing article with Gemini AI...');
        const enhancedContent = await llmService.enhanceArticle(article, scrapedArticles);
        
        // Add citations to the enhanced content
        const references = searchResults.map(result => ({
          url: result.url,
          title: result.title
        }));
        
        const finalContent = addCitations(enhancedContent, references);
        
        // Step 5: Publish the enhanced article
        Logger.step(5, 5, 'Publishing enhanced article...');
        
        const updatedArticleData = {
          title: article.title,
          content: finalContent,
          updatedContent: finalContent,
          enhancedAt: new Date().toISOString(),
          references: references
        };
        
        await articleService.updateArticle(article._id || article.id, updatedArticleData);
        
        Logger.success(`✅ Successfully processed article ${articleNum}/${articlesToProcess.length}`);
        Logger.divider();
        
        // Add delay between articles to be respectful to APIs
        if (i < articlesToProcess.length - 1) {
          Logger.info(`Waiting ${config.script.requestDelay / 1000} seconds before next article...`);
          await delay(config.script.requestDelay);
        }
        
      } catch (error) {
        Logger.error(`Failed to process article ${articleNum}`, error);
        Logger.warn('Continuing with next article...');
        Logger.divider();
        continue;
      }
    }
    
    Logger.divider();
    Logger.success('🎉 Article enhancement process completed!');
    Logger.divider();
    
  } catch (error) {
    Logger.error('Fatal error in main process', error);
    process.exit(1);
  }
}

// Run the script
if (require.main === module) {
  main().catch(error => {
    Logger.error('Unhandled error', error);
    process.exit(1);
  });
}

module.exports = { main };

const { GoogleGenerativeAI } = require('@google/generative-ai');
const config = require('../config/config');
const Logger = require('../utils/logger');

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(config.gemini.apiKey);

/**
 * Enhance article content using Gemini AI
 * @param {Object} originalArticle - Original article object
 * @param {Array} referenceArticles - Array of scraped reference articles
 * @returns {Promise<string>} Enhanced article content
 */
async function enhanceArticle(originalArticle, referenceArticles) {
  try {
    Logger.info('Calling Gemini AI to enhance article...');
    
    // Get the generative model
    const model = genAI.getGenerativeModel({ model: config.gemini.model });
    
    // Prepare the prompt
    const prompt = buildEnhancementPrompt(originalArticle, referenceArticles);
    
    // Generate enhanced content
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const enhancedContent = response.text();
    
    Logger.success('Successfully enhanced article using Gemini AI');
    Logger.info(`Enhanced content length: ${enhancedContent.length} characters`);
    
    return enhancedContent;
    
  } catch (error) {
    Logger.error('Failed to enhance article with Gemini AI', error);
    throw error;
  }
}

/**
 * Build the prompt for Gemini AI
 * @param {Object} originalArticle - Original article
 * @param {Array} referenceArticles - Reference articles
 * @returns {string} Formatted prompt
 */
function buildEnhancementPrompt(originalArticle, referenceArticles) {
  let prompt = `You are an expert content writer and editor. Your task is to enhance and rewrite an article to make it more engaging, well-formatted, and similar in style to top-ranking articles on Google.

ORIGINAL ARTICLE:
Title: ${originalArticle.title || 'Untitled'}
Content:
${originalArticle.content || originalArticle.body || ''}

---

REFERENCE ARTICLES (Top Google Search Results):
`;

  // Add reference articles
  referenceArticles.forEach((ref, index) => {
    prompt += `
Reference ${index + 1}:
Title: ${ref.title}
URL: ${ref.url}
Content Preview:
${ref.content.substring(0, 1500)}...

---
`;
  });

  prompt += `

INSTRUCTIONS:
1. Rewrite the ORIGINAL ARTICLE to improve its quality, formatting, and readability
2. Analyze the REFERENCE ARTICLES to understand:
   - Writing style and tone used by top-ranking content
   - Content structure and formatting patterns
   - Key topics and depth of coverage
   - Use of headings, lists, and other formatting elements

3. Apply these improvements to the original article:
   - Enhance the writing style to match successful articles
   - Improve content structure with clear headings and subheadings
   - Add relevant details and context where needed
   - Use markdown formatting (headings, lists, bold, italic) appropriately
   - Maintain the core message and facts from the original article
   - Make the content more engaging and reader-friendly

4. IMPORTANT: 
   - Do NOT copy content from reference articles
   - Keep the original article's main ideas and facts
   - Only improve the presentation, structure, and writing quality
   - Write in a professional, informative tone
   - Use proper markdown formatting

OUTPUT FORMAT:
Return ONLY the enhanced article content in markdown format. Do not include any explanations, notes, or meta-commentary. Start directly with the article title as an H1 heading.
`;

  return prompt;
}

module.exports = {
  enhanceArticle
};

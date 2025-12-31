/**
 * Add a delay for rate limiting
 * @param {number} ms - Milliseconds to delay
 */
async function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Sanitize text by removing extra whitespace and special characters
 * @param {string} text - Text to sanitize
 * @returns {string} Sanitized text
 */
function sanitizeText(text) {
  if (!text) return '';
  
  return text
    .replace(/\s+/g, ' ')  // Replace multiple spaces with single space
    .replace(/\n+/g, '\n') // Replace multiple newlines with single newline
    .trim();
}

/**
 * Add citations to article content
 * @param {string} content - Article content
 * @param {Array} references - Array of reference objects with url and title
 * @returns {string} Content with citations appended
 */
function addCitations(content, references) {
  if (!references || references.length === 0) {
    return content;
  }

  let citations = '\n\n---\n\n## References\n\n';
  citations += 'This article was enhanced using insights from the following sources:\n\n';
  
  references.forEach((ref, index) => {
    citations += `${index + 1}. [${ref.title || 'Article ' + (index + 1)}](${ref.url})\n`;
  });

  return content + citations;
}

/**
 * Extract domain from URL
 * @param {string} url - URL to extract domain from
 * @returns {string} Domain name
 */
function extractDomain(url) {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname.replace('www.', '');
  } catch (error) {
    return url;
  }
}

/**
 * Check if URL is likely a blog or article
 * @param {string} url - URL to check
 * @returns {boolean} True if likely a blog/article
 */
function isArticleUrl(url) {
  const articleIndicators = [
    '/blog/', '/article/', '/post/', '/news/', 
    '/story/', '/guide/', '/tutorial/', '/learn/'
  ];
  
  const excludePatterns = [
    'youtube.com', 'facebook.com', 'twitter.com', 
    'instagram.com', 'linkedin.com', 'reddit.com',
    '.pdf', '.doc', '.ppt'
  ];

  const urlLower = url.toLowerCase();
  
  // Exclude social media and non-article formats
  if (excludePatterns.some(pattern => urlLower.includes(pattern))) {
    return false;
  }

  // Check for article indicators
  return articleIndicators.some(indicator => urlLower.includes(indicator)) || 
         urlLower.includes('/20') || // Year in URL (common in blogs)
         true; // Allow all other URLs by default
}

module.exports = {
  delay,
  sanitizeText,
  addCitations,
  extractDomain,
  isArticleUrl
};

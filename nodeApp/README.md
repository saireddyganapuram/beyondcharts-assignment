# Article Enhancement Script

An automated Node.js script that enhances articles by analyzing top-ranking Google search results and using Google's Gemini AI to improve content quality and formatting.

## 🌟 Features

- ✅ Fetches articles from your existing CRUD API
- 🔍 Searches Google for each article's title using Puppeteer
- 📰 Scrapes content from top 2 blog/article results
- 🤖 Uses Gemini AI to enhance article content and formatting
- 📝 Automatically adds citations to reference sources
- 🚀 Publishes enhanced articles back to your API
- 📊 Comprehensive logging with color-coded output
- ⚡ Rate limiting and error handling

## 📋 Prerequisites

- Node.js (v14 or higher)
- Your CRUD API running on `localhost:3000`
- Google Gemini API key ([Get one here](https://makersuite.google.com/app/apikey))

## 🚀 Installation

1. **Navigate to the project directory:**
   ```bash
   cd "c:/Users/Public/Desktop/23J41A12D8/MERN STACK/Internship/BeyondChats/nodeApp"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   
   Copy the `.env.example` file to `.env`:
   ```bash
   copy .env.example .env
   ```
   
   Edit the `.env` file and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_actual_gemini_api_key_here
   API_BASE_URL=http://localhost:3000
   API_ARTICLES_ENDPOINT=/api/articles
   MAX_ARTICLES_TO_PROCESS=5
   SEARCH_RESULTS_COUNT=2
   REQUEST_DELAY_MS=2000
   ```

## 🎯 Usage

1. **Make sure your CRUD API is running** on `http://localhost:3000`

2. **Run the script:**
   ```bash
   npm start
   ```
   
   Or directly with Node:
   ```bash
   node index.js
   ```

## 📁 Project Structure

```
nodeApp/
├── config/
│   └── config.js              # Configuration management
├── services/
│   ├── articleService.js      # CRUD API integration
│   ├── googleSearchService.js # Google Search with Puppeteer
│   ├── scraperService.js      # Web scraping with Cheerio
│   └── llmService.js          # Gemini AI integration
├── utils/
│   ├── logger.js              # Colored logging utility
│   └── helpers.js             # Helper functions
├── index.js                   # Main orchestration script
├── package.json               # Dependencies
├── .env                       # Environment variables (create this)
├── .env.example               # Environment template
└── README.md                  # This file
```

## 🔧 Configuration

Edit the `.env` file to customize the script behavior:

| Variable | Description | Default |
|----------|-------------|---------|
| `GEMINI_API_KEY` | Your Google Gemini API key | *Required* |
| `API_BASE_URL` | Base URL of your CRUD API | `http://localhost:3000` |
| `API_ARTICLES_ENDPOINT` | Endpoint to fetch/update articles | `/api/articles` |
| `MAX_ARTICLES_TO_PROCESS` | Maximum number of articles to process | `5` |
| `SEARCH_RESULTS_COUNT` | Number of Google results to scrape | `2` |
| `REQUEST_DELAY_MS` | Delay between requests (ms) | `2000` |

## 🔄 How It Works

1. **Fetch Articles**: Retrieves articles from your CRUD API
2. **Google Search**: For each article, searches Google using the article title
3. **Scrape Content**: Extracts main content from top 2 search results
4. **AI Enhancement**: Sends original article + reference articles to Gemini AI
5. **Add Citations**: Appends reference links at the bottom of enhanced content
6. **Publish**: Updates the article in your database via the CRUD API

## 📊 Expected API Format

### GET /api/articles
Expected response:
```json
[
  {
    "_id": "article_id",
    "title": "Article Title",
    "content": "Article content...",
    ...
  }
]
```

### PUT /api/articles/:id
Expected request body:
```json
{
  "title": "Article Title",
  "content": "Enhanced content...",
  "updatedContent": "Enhanced content...",
  "enhancedAt": "2025-12-31T16:37:21.000Z",
  "references": [
    {
      "url": "https://example.com/article1",
      "title": "Reference Article 1"
    }
  ]
}
```

## 🐛 Troubleshooting

### "GEMINI_API_KEY is required"
- Make sure you've created a `.env` file (copy from `.env.example`)
- Add your actual Gemini API key to the `.env` file

### "Failed to fetch articles from API"
- Ensure your CRUD API is running on `localhost:3000`
- Check that the `/api/articles` endpoint is accessible
- Verify the API returns an array of articles

### "Failed to search Google"
- Google may be blocking automated requests
- Try increasing `REQUEST_DELAY_MS` in `.env`
- Puppeteer may need additional setup on some systems

### Puppeteer Installation Issues
If Puppeteer fails to install, try:
```bash
npm install puppeteer --unsafe-perm=true --allow-root
```

## 📝 Example Output

```
────────────────────────────────────────────────────────────────────────────────
[22:07:21] ℹ INFO: 🚀 Starting Article Enhancement Script
────────────────────────────────────────────────────────────────────────────────
[22:07:21] [1/5] Fetching articles from CRUD API...
[22:07:22] ✓ SUCCESS: Fetched 10 articles
[22:07:22] ℹ INFO: Processing 5 out of 10 articles
────────────────────────────────────────────────────────────────────────────────

📄 Processing Article 1/5
[22:07:22] ℹ INFO: Title: How to Build a REST API
[22:07:22] ℹ INFO: ID: 507f1f77bcf86cd799439011
────────────────────────────────────────────────────────────────────────────────
[22:07:22] [2/5] Searching Google for: "How to Build a REST API"
[22:07:25] ✓ SUCCESS: Found 2 article URLs from Google
[22:07:27] [3/5] Scraping content from 2 articles...
[22:07:30] ✓ SUCCESS: Successfully scraped 2 reference articles
[22:07:30] [4/5] Enhancing article with Gemini AI...
[22:07:35] ✓ SUCCESS: Successfully enhanced article using Gemini AI
[22:07:35] [5/5] Publishing enhanced article...
[22:07:36] ✓ SUCCESS: ✅ Successfully processed article 1/5
```

## 🔐 Security Notes

- Never commit your `.env` file to version control
- Keep your Gemini API key secure
- Be respectful with web scraping (rate limiting is implemented)
- Google may block excessive automated searches

## 📄 License

ISC

## 🤝 Support

For issues or questions, please check:
1. Your `.env` configuration
2. CRUD API is running and accessible
3. Gemini API key is valid
4. Internet connection for Google Search and API calls

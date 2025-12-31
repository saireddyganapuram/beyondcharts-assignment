# Quick Start Guide

## Prerequisites Checklist
- [ ] Node.js installed (v14+)
- [ ] CRUD API running on localhost:3000
- [ ] Gemini API key obtained

## Setup Steps

### 1. Get Your Gemini API Key
Visit: https://makersuite.google.com/app/apikey
- Sign in with your Google account
- Click "Create API Key"
- Copy the generated key

### 2. Create Environment File
```bash
# Copy the example file
copy .env.example .env
```

Edit `.env` file:
```env
GEMINI_API_KEY=paste_your_api_key_here
API_BASE_URL=http://localhost:3000
API_ARTICLES_ENDPOINT=/api/articles
MAX_ARTICLES_TO_PROCESS=5
SEARCH_RESULTS_COUNT=2
REQUEST_DELAY_MS=2000
```

### 3. Verify CRUD API
Make sure your CRUD API is running and accessible:
```bash
# Test in browser or with curl
curl http://localhost:3000/api/articles
```

Expected response: Array of articles with `_id`, `title`, and `content` fields

### 4. Run the Script
```bash
npm start
```

## What Happens Next?

The script will:
1. ✅ Fetch articles from your API
2. 🔍 Search Google for each article title
3. 📰 Scrape top 2 blog results
4. 🤖 Enhance content with Gemini AI
5. 📝 Add citations
6. 🚀 Publish back to your API

## Expected Output

You'll see color-coded logs showing progress:
- 🔵 Blue = Info
- 🟢 Green = Success
- 🔴 Red = Error
- 🟡 Yellow = Warning

## Troubleshooting

### Script won't start?
- Check `.env` file exists and has your API key
- Verify GEMINI_API_KEY is not empty

### Can't fetch articles?
- Ensure CRUD API is running: `http://localhost:3000`
- Check endpoint returns articles array

### Google Search fails?
- This is normal occasionally (Google blocks bots)
- Try increasing REQUEST_DELAY_MS to 5000
- Script will continue with other articles

## Configuration Options

Edit `.env` to customize:

| Setting | Purpose | Default |
|---------|---------|---------|
| MAX_ARTICLES_TO_PROCESS | Limit articles per run | 5 |
| SEARCH_RESULTS_COUNT | Google results to scrape | 2 |
| REQUEST_DELAY_MS | Delay between requests | 2000 |

## Need Help?

Check the full documentation:
- [README.md](file:///c:/Users/Public/Desktop/23J41A12D8/MERN%20STACK/Internship/BeyondChats/nodeApp/README.md) - Complete guide
- [walkthrough.md](file:///C:/Users/gsair/.gemini/antigravity/brain/0e3ec31a-eecf-4a83-8009-a50563618ac3/walkthrough.md) - Implementation details

# Web Scraping & CRUD API Project

A simple Node.js backend application that scrapes articles from BeyondChats blog and provides REST API endpoints for CRUD operations.

## Features

✅ Scrapes articles from BeyondChats blog (https://beyondchats.com/blogs/)  
✅ Automatically detects the last page number  
✅ Scrapes the 5 oldest articles from the last page  
✅ Saves scraped data to MongoDB database  
✅ Full CRUD API for managing articles  
✅ Error handling and validation  

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB object modeling
- **Axios** - HTTP client for web scraping
- **Cheerio** - HTML parser for web scraping
- **dotenv** - Environment variable management

## Project Structure

```
web-scraping/
├── config/
│   └── db.js                 # MongoDB connection
├── models/
│   └── Article.js            # Mongoose schema for articles
├── routes/
│   └── articles.js           # API routes
├── utils/
│   └── scraper.js            # Web scraping logic
├── .env                      # Environment variables (not in git)
├── .gitignore               # Git ignore file
├── server.js                # Main Express server
├── package.json             # Dependencies and scripts
└── README.md                # This file
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)

### Steps

1. **Clone or download this project**

2. **Navigate to the project folder**
   ```bash
   cd web-scraping
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Setup MongoDB**

   **Option A: Local MongoDB**
   - Install MongoDB on your computer
   - Make sure MongoDB is running on `mongodb://localhost:27017`

   **Option B: MongoDB Atlas (Cloud)**
   - Create a free account at https://www.mongodb.com/cloud/atlas
   - Create a cluster and get your connection string
   - Replace the MONGO_URI in `.env` file

5. **Configure environment variables**
   
   The `.env` file is already created with default values:
   ```
   MONGO_URI=mongodb://localhost:27017/beyondchats
   PORT=5000
   ```
   
   If using MongoDB Atlas, update `MONGO_URI` with your connection string:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/beyondchats
   PORT=5000
   ```

## Running the Application

### Development Mode (with auto-restart)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will start on `http://localhost:5000`

You should see:
```
Server is running on port 5000
MongoDB Connected: localhost
```

## API Endpoints

### Base URL
```
http://localhost:5000
```

### 1. Get All Articles
- **Endpoint:** `GET /articles`
- **Description:** Fetch all articles from database
- **Response:**
  ```json
  {
    "success": true,
    "count": 5,
    "data": [...]
  }
  ```

### 2. Get Single Article
- **Endpoint:** `GET /articles/:id`
- **Description:** Fetch one article by ID
- **Example:** `GET /articles/65abc123def456789`
- **Response:**
  ```json
  {
    "success": true,
    "data": {
      "_id": "65abc123def456789",
      "title": "Article Title",
      "url": "https://beyondchats.com/blogs/article-url",
      "imageUrl": "https://example.com/image.jpg",
      "excerpt": "Article summary...",
      "author": "Author Name",
      "publicationDate": "2024-01-15T00:00:00.000Z",
      "createdAt": "2024-01-20T10:30:00.000Z"
    }
  }
  ```

### 3. Create New Article
- **Endpoint:** `POST /articles`
- **Description:** Create a new article manually
- **Headers:** `Content-Type: application/json`
- **Body:**
  ```json
  {
    "title": "My New Article",
    "url": "https://example.com/article",
    "imageUrl": "https://example.com/image.jpg",
    "excerpt": "This is a summary of the article",
    "author": "John Doe",
    "publicationDate": "2024-01-15"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "data": {
      "_id": "65abc123def456789",
      "title": "My New Article",
      ...
    }
  }
  ```

### 4. Update Article
- **Endpoint:** `PUT /articles/:id`
- **Description:** Update an existing article
- **Example:** `PUT /articles/65abc123def456789`
- **Headers:** `Content-Type: application/json`
- **Body:**
  ```json
  {
    "title": "Updated Title",
    "excerpt": "Updated excerpt"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "data": {
      "_id": "65abc123def456789",
      "title": "Updated Title",
      ...
    }
  }
  ```

### 5. Delete Article
- **Endpoint:** `DELETE /articles/:id`
- **Description:** Delete an article
- **Example:** `DELETE /articles/65abc123def456789`
- **Response:**
  ```json
  {
    "success": true,
    "message": "Article deleted successfully",
    "data": {...}
  }
  ```

### 6. Scrape Articles
- **Endpoint:** `GET /articles/scrape`
- **Description:** Trigger web scraping and save 5 oldest articles to database
- **Response:**
  ```json
  {
    "success": true,
    "message": "Scraped and saved 5 articles",
    "data": [...]
  }
  ```

## Testing with Postman

### Setup Postman

1. Download and install Postman from https://www.postman.com/downloads/
2. Open Postman and create a new request

### Test Examples

#### 1. Scrape Articles
```
Method: GET
URL: http://localhost:5000/articles/scrape
```
Click "Send" - This will scrape 5 articles and save them to database

#### 2. Get All Articles
```
Method: GET
URL: http://localhost:5000/articles
```
Click "Send" - You should see all scraped articles

#### 3. Get Single Article
```
Method: GET
URL: http://localhost:5000/articles/YOUR_ARTICLE_ID
```
Replace `YOUR_ARTICLE_ID` with an actual ID from the previous response

#### 4. Create Article
```
Method: POST
URL: http://localhost:5000/articles
Headers: Content-Type: application/json
Body (raw JSON):
{
  "title": "Test Article from Postman",
  "url": "https://example.com/test-article",
  "imageUrl": "https://example.com/test-image.jpg",
  "excerpt": "This is a test article created via Postman",
  "author": "Test Author",
  "publicationDate": "2024-01-20"
}
```
Click "Send"

#### 5. Update Article
```
Method: PUT
URL: http://localhost:5000/articles/YOUR_ARTICLE_ID
Headers: Content-Type: application/json
Body (raw JSON):
{
  "title": "Updated Title from Postman"
}
```
Click "Send"

#### 6. Delete Article
```
Method: DELETE
URL: http://localhost:5000/articles/YOUR_ARTICLE_ID
```
Click "Send"

## How It Works

### Scraping Process

1. **Find Last Page:** The scraper first visits the main blog page and looks for pagination links to find the last page number (currently page 15)

2. **Scrape Last Page:** It then visits the last page URL (`/blogs/page/15/`) to get the oldest articles

3. **Extract Data:** For each article on that page, it extracts:
   - Title (from `<h2>` or `<h3>` tags)
   - URL (from article links)
   - Image URL (from `<img>` tags)
   - Excerpt (from paragraph or summary elements)
   - Author (from author elements)
   - Publication Date (from `<time datetime="">` attribute)

4. **Save to Database:** The first 5 articles are saved to MongoDB

5. **Duplicate Check:** Before saving, it checks if an article with the same URL already exists to avoid duplicates

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Make sure MongoDB is running. Start MongoDB service or use MongoDB Atlas connection string.

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** Change the PORT in `.env` file to a different number (e.g., 5001)

### Scraping Returns Empty Array
**Solution:** The website structure might have changed. Check the HTML selectors in `utils/scraper.js` and update them if needed.

### Module Not Found Error
```
Error: Cannot find module 'express'
```
**Solution:** Run `npm install` to install all dependencies

## Notes for Beginners

- This code is written in a simple, easy-to-understand style
- Each file has comments explaining what the code does
- Error handling is basic but functional
- You can modify the scraping logic in `utils/scraper.js` if the website structure changes
- The database will be created automatically when you first run the app

## Future Improvements

- Add pagination to GET /articles endpoint
- Add search and filter functionality
- Add authentication for API endpoints
- Schedule automatic scraping with cron jobs
- Add more detailed error messages
- Add data validation with express-validator

## License

This project is open source and available for learning purposes.

## Contact

If you have questions or need help, feel free to reach out!

---

**Happy Coding! 🚀**

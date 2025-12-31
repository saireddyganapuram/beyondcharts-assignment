# Articles Frontend

A simple React app to display articles from Laravel backend API.

## Project Structure

```
articles-frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ArticlesList.jsx
│   │   └── UpdatedArticlesList.jsx
│   ├── App.jsx
│   ├── index.js
│   └── styles.css
├── package.json
└── README.md
```

## Setup Instructions

1. Install dependencies:
```
npm install
```

2. Update API URLs in components if needed:
   - ArticlesList.jsx - line 13
   - UpdatedArticlesList.jsx - line 13

3. Start the app:
```
npm start
```

4. Open browser at http://localhost:3000

## API Endpoints Expected

- GET https://jsonplaceholder.typicode.com/posts

## Features

- View original articles
- View updated article versions
- Tab navigation between views
- Responsive design
- Loading and error states

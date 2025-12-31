import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ArticlesList() {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchArticles();
    }, []);

    const fetchArticles = async () => {
        try {
            setLoading(true);
            const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
            setArticles(response.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch articles');
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="loading">Loading articles...</div>;
    }

    if (error) {
        return <div className="error">{error}</div>;
    }

    return (
        <div className="articles-container">
            <h2>Original Articles</h2>
            {articles.length === 0 ? (
                <p>No articles found</p>
            ) : (
                <div className="articles-grid">
                    {articles.map((article) => (
                        <div key={article.id} className="article-card">
                            <h3>{article.headline}</h3>
                            <p className="content">{article.content}</p>
                            <div className="timestamp">
                                <small>Created: {new Date(article.created_at).toLocaleDateString()}</small>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ArticlesList;

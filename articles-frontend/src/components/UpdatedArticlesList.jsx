import React, { useState, useEffect } from 'react';
import axios from 'axios';

function UpdatedArticlesList() {
    const [updatedArticles, setUpdatedArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchUpdatedArticles();
    }, []);

    const fetchUpdatedArticles = async () => {
        try {
            setLoading(true);
            const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
            setUpdatedArticles(response.data);
            setLoading(false);
        } catch (err) {
            setError('Failed to fetch updated articles');
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="loading">Loading updated articles...</div>;
    }

    if (error) {
        return <div className="error">{error}</div>;
    }

    return (
        <div className="articles-container">
            <h2>Updated Articles</h2>
            {updatedArticles.length === 0 ? (
                <p>No updated articles found</p>
            ) : (
                <div className="articles-grid">
                    {updatedArticles.map((article) => (
                        <div key={article.id} className="article-card updated">
                            <h3>{article.headline}</h3>
                            <p className="content">{article.content}</p>
                            <div className="timestamp">
                                <small>Updated: {new Date(article.updated_at).toLocaleDateString()}</small>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default UpdatedArticlesList;

import React, { useState } from 'react';
import ArticlesList from './components/ArticlesList';
import UpdatedArticlesList from './components/UpdatedArticlesList';

function App() {
    const [activeTab, setActiveTab] = useState('original');

    return (
        <div className="app">
            <header className="header">
                <h1>Articles Management</h1>
            </header>

            <div className="tabs">
                <button
                    className={activeTab === 'original' ? 'tab active' : 'tab'}
                    onClick={() => setActiveTab('original')}
                >
                    Original Articles
                </button>
                <button
                    className={activeTab === 'updated' ? 'tab active' : 'tab'}
                    onClick={() => setActiveTab('updated')}
                >
                    Updated Articles
                </button>
            </div>

            <div className="content">
                {activeTab === 'original' && <ArticlesList />}
                {activeTab === 'updated' && <UpdatedArticlesList />}
            </div>
        </div>
    );
}

export default App;

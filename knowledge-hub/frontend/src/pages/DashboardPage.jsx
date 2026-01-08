import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ArticleCard from '../components/ArticleCard';
import { Search, Loader } from 'lucide-react';

const DashboardPage = () => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchArticles = async () => {
            try {
                const { data } = await api.get('/articles');
                setArticles(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchArticles();
    }, []);

    const filteredArticles = articles.filter(article =>
        article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="container">
            <header style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h1 style={{ fontSize: '2rem' }}>Knowledge Library</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Discover and manage shared insights.</p>
                </div>
                <div style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
                    <Search style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={18} />
                    <input
                        type="text"
                        placeholder="Search articles or tags..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ marginBottom: 0, paddingLeft: '3rem' }}
                    />
                </div>
            </header>

            {loading ? (
                <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}>
                    <Loader className="animate-spin" size={32} color="var(--primary)" />
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                    {filteredArticles.length > 0 ? (
                        filteredArticles.map(article => (
                            <ArticleCard key={article._id} article={article} />
                        ))
                    ) : (
                        <p style={{ textAlign: 'center', gridColumn: '1/-1', padding: '4rem', color: 'var(--text-muted)' }}>
                            No articles found matching your search.
                        </p>
                    )}
                </div>
            )}
        </div>
    );
};

export default DashboardPage;

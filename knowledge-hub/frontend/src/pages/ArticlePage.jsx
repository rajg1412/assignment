import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import ReactMarkdown from 'react-markdown';
import { Edit, Trash2, Wand2, ArrowLeft, Tag, Calendar, User, Loader } from 'lucide-react';

const ArticlePage = () => {
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [summarizing, setSummarizing] = useState(false);
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchArticle = async () => {
            try {
                const { data } = await api.get(`/articles/${id}`);
                setArticle(data);
            } catch (err) {
                console.error(err);
                navigate('/dashboard');
            } finally {
                setLoading(false);
            }
        };
        fetchArticle();
    }, [id, navigate]);

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this article?')) {
            try {
                await api.delete(`/articles/${id}`);
                navigate('/dashboard');
            } catch (err) {
                alert('Failed to delete article');
            }
        }
    };

    const handleSummarize = async () => {
        try {
            setSummarizing(true);
            const { data } = await api.post(`/articles/${id}/summarize`);
            setArticle({ ...article, summary: data.summary });
        } catch (err) {
            alert('Failed to generate summary');
        } finally {
            setSummarizing(false);
        }
    };

    if (loading) return <div className="container" style={{ textAlign: 'center', padding: '4rem' }}><Loader className="animate-spin" /></div>;
    if (!article) return null;

    const isOwner = article.createdBy?._id === user?._id;
    const isAdmin = user?.role === 'admin';

    return (
        <div className="container" style={{ maxWidth: '800px' }}>
            <Link to="/dashboard" className="btn-ghost" style={{ marginBottom: '2rem', display: 'inline-flex' }}>
                <ArrowLeft size={18} /> Back to Dashboard
            </Link>

            <div className="glass-card">
                <header style={{ marginBottom: '2rem' }}>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{article.title}</h1>
                    <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><User size={16} /> {article.createdBy?.name}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Calendar size={16} /> {new Date(article.createdAt).toLocaleDateString()}</span>
                    </div>
                </header>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
                    {article.tags.map((tag, idx) => (
                        <span key={idx} style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', padding: '0.3rem 0.8rem', borderRadius: '1.5rem' }}>
                            <Tag size={14} style={{ marginRight: '0.3rem' }} /> {tag}
                        </span>
                    ))}
                </div>

                {article.summary && (
                    <div style={{ background: 'rgba(245, 158, 11, 0.05)', borderLeft: '4px solid var(--accent)', padding: '1.5rem', borderRadius: '0.5rem', marginBottom: '2rem' }}>
                        <h4 style={{ color: 'var(--accent)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Wand2 size={18} /> AI Summary
                        </h4>
                        <p style={{ fontStyle: 'italic', color: 'var(--text-main)' }}>{article.summary}</p>
                    </div>
                )}

                <div className="markdown-content" style={{ fontSize: '1.1rem', lineHeight: '1.7', marginBottom: '3rem' }}>
                    <ReactMarkdown>{article.content}</ReactMarkdown>
                </div>

                <div style={{ display: 'flex', gap: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem' }}>
                    {!article.summary && (
                        <button onClick={handleSummarize} className="btn" style={{ background: 'var(--accent)', color: 'white' }} disabled={summarizing}>
                            {summarizing ? <Loader className="animate-spin" size={18} /> : <Wand2 size={18} />}
                            {summarizing ? 'Summarizing...' : 'Summarize with AI'}
                        </button>
                    )}
                    {(isOwner || isAdmin) && (
                        <Link to={`/edit/${id}`} className="btn btn-primary">
                            <Edit size={18} /> Edit
                        </Link>
                    )}
                    {isAdmin && (
                        <button onClick={handleDelete} className="btn" style={{ background: 'var(--danger)', color: 'white' }}>
                            <Trash2 size={18} /> Delete
                        </button>
                    )}
                </div>
            </div>
        </div >
    );
};

export default ArticlePage;

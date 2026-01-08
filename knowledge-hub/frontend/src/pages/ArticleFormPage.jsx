import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import { Save, X, Plus } from 'lucide-react';

const ArticleFormPage = () => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [tags, setTags] = useState([]);
    const [tagInput, setTagInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [editLoading, setEditLoading] = useState(false);

    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = !!id;

    useEffect(() => {
        if (isEdit) {
            const fetchArticle = async () => {
                try {
                    setEditLoading(true);
                    const { data } = await api.get(`/articles/${id}`);
                    setTitle(data.title);
                    setContent(data.content);
                    setTags(data.tags);
                } catch (err) {
                    console.error(err);
                    navigate('/dashboard');
                } finally {
                    setEditLoading(false);
                }
            };
            fetchArticle();
        }
    }, [id, isEdit, navigate]);

    const handleAddTag = (e) => {
        if (e.key === 'Enter' && tagInput.trim()) {
            e.preventDefault();
            if (!tags.includes(tagInput.trim())) {
                setTags([...tags, tagInput.trim()]);
            }
            setTagInput('');
        }
    };

    const removeTag = (tagToRemove) => {
        setTags(tags.filter(t => t !== tagToRemove));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            const articleData = { title, content, tags };
            if (isEdit) {
                await api.put(`/articles/${id}`, articleData);
            } else {
                await api.post('/articles', articleData);
            }
            navigate('/dashboard');
        } catch (err) {
            alert('Failed to save article');
        } finally {
            setLoading(false);
        }
    };

    if (editLoading) return <div className="container">Loading...</div>;

    return (
        <div className="container" style={{ maxWidth: '800px' }}>
            <h1 style={{ marginBottom: '2rem' }}>{isEdit ? 'Edit Article' : 'Create New Article'}</h1>
            <form onSubmit={handleSubmit} className="glass-card">
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Title</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    placeholder="Enter a catchy title..."
                />

                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Tags (Press Enter to add)</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', background: '#0f172a', padding: '0.5rem', borderRadius: '0.5rem', border: '1px solid #334155', marginBottom: '1rem' }}>
                    {tags.map((tag, idx) => (
                        <span key={idx} style={{ background: 'var(--primary)', color: 'white', padding: '0.2rem 0.6rem', borderRadius: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.9rem' }}>
                            {tag} <X size={14} style={{ cursor: 'pointer' }} onClick={() => removeTag(tag)} />
                        </span>
                    ))}
                    <input
                        type="text"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyDown={handleAddTag}
                        placeholder="Add tag..."
                        style={{ border: 'none', background: 'transparent', margin: 0, padding: '0.2rem', width: 'auto', flex: 1 }}
                    />
                </div>

                <label style={{ display: 'block', marginBottom: '0.5rem' }}>Content (Markdown supported)</label>
                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    required
                    placeholder="Write your article content here..."
                    style={{ minHeight: '300px', resize: 'vertical' }}
                />

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <button type="submit" className="btn btn-primary" disabled={loading}>
                        <Save size={18} /> {loading ? 'Saving...' : 'Save Article'}
                    </button>
                    <button type="button" onClick={() => navigate(-1)} className="btn btn-ghost">Cancel</button>
                </div>
            </form>
        </div>
    );
};

export default ArticleFormPage;

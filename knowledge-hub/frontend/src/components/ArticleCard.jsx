import React from 'react';
import { Link } from 'react-router-dom';
import { Tag, Calendar, User, ChevronRight } from 'lucide-react';

const ArticleCard = ({ article }) => {
    return (
        <div className="glass-card" style={{ padding: '1.5rem', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ marginBottom: '0.75rem', color: 'var(--text-main)' }}>{article.title}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem', flex: 1 }}>
                {article.content.substring(0, 120)}...
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
                {article.tags.map((tag, idx) => (
                    <span key={idx} style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', padding: '0.2rem 0.6rem', borderRadius: '1rem', fontSize: '0.75rem' }}>
                        <Tag size={12} style={{ marginRight: '0.2rem' }} /> {tag}
                    </span>
                ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1rem', marginTop: 'auto' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <User size={14} /> {article.createdBy?.name || 'Unknown'}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Calendar size={14} /> {new Date(article.createdAt).toLocaleDateString()}
                    </span>
                </div>
                <Link to={`/article/${article._id}`} style={{ color: 'var(--primary)', fontWeight: '600', display: 'flex', alignItems: 'center' }}>
                    Read <ChevronRight size={16} />
                </Link>
            </div>
        </div>
    );
};

export default ArticleCard;

import React from 'react';
import { Link } from 'react-router-dom';

const RecipeCard = ({ id, title, image, time, difficulty }) => {
    return (
        <Link to={`/recipe/${id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div style={{
                backgroundColor: 'white',
                borderRadius: '1rem',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-md)',
                transition: 'transform 0.3s ease',
                cursor: 'pointer',
            }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
                <img src={image} alt={title} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                <div style={{ padding: '1rem' }}>
                    <h3 style={{ marginBottom: '0.5rem', color: 'var(--color-text)' }}>{title}</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: '#666' }}>
                        <span>⏱️ {time}</span>
                        <span>🔥 {difficulty}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default RecipeCard;

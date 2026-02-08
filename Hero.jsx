import React from 'react';

const Hero = () => {
    return (
        <section style={{
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(/hero-bg.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            color: 'white',
            textAlign: 'center',
            padding: '2rem',
        }}>
            <div style={{ maxWidth: '800px' }}>
                <h1 style={{ fontSize: '4rem', marginBottom: '1rem', color: 'var(--color-secondary)' }}>
                    Welcome to Bubu Ka Dhaba
                </h1>
                <p style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>
                    Authentic Indian Flavors, served with love directly to your plate.
                </p>
                <button style={{
                    padding: '1rem 2rem',
                    fontSize: '1.2rem',
                    backgroundColor: 'var(--color-primary)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '50px',
                    cursor: 'pointer',
                    transition: 'transform 0.2s',
                }}
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                >
                    View Menu
                </button>
            </div>
        </section>
    );
};

export default Hero;

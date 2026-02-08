import React from 'react';

const Navbar = () => {
    return (
        <nav style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '1rem 2rem',
            backgroundColor: 'var(--glass-bg)',
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid var(--glass-border)',
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 1000,
        }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                Bubu Ka Dhaba
            </div>
            <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none' }}>
                <li><a href="#" style={{ color: 'var(--color-text)', textDecoration: 'none', fontWeight: 600 }}>Home</a></li>
                <li><a href="#menu" style={{ color: 'var(--color-text)', textDecoration: 'none', fontWeight: 600 }}>Menu</a></li>
                <li><a href="#about" style={{ color: 'var(--color-text)', textDecoration: 'none', fontWeight: 600 }}>About</a></li>
            </ul>
        </nav>
    );
};

export default Navbar;

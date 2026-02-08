import React from 'react';
import RecipeCard from './RecipeCard';

const CuisineSection = () => {
    // Temporary mock data
    const recipes = [
        { id: 1, title: 'Butter Chicken', image: 'https://placehold.co/400x300?text=Butter+Chicken', time: '45m', difficulty: 'Medium' },
        { id: 2, title: 'Paneer Tikka', image: 'https://placehold.co/400x300?text=Paneer+Tikka', time: '30m', difficulty: 'Easy' },
        { id: 3, title: 'Masala Dosa', image: 'https://placehold.co/400x300?text=Masala+Dosa', time: '60m', difficulty: 'Hard' },
        { id: 4, title: 'Chole Bhature', image: 'https://placehold.co/400x300?text=Chole+Bhature', time: '50m', difficulty: 'Medium' },
    ];

    return (
        <section id="menu" style={{ padding: '4rem 2rem', backgroundColor: '#fff5e6' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '3rem', color: 'var(--color-primary)', fontSize: '2.5rem' }}>
                Our Specialties
            </h2>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '2rem',
                maxWidth: '1200px',
                margin: '0 auto',
            }}>
                {recipes.map(recipe => (
                    <RecipeCard key={recipe.id} {...recipe} />
                ))}
            </div>
        </section>
    );
};

export default CuisineSection;

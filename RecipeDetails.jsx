import React from 'react';
import { useParams, Link } from 'react-router-dom';

const RecipeDetails = () => {
    const { id } = useParams();

    // In a real app, this would fetch from an API or context
    const recipeData = {
        1: { title: 'Butter Chicken', description: 'Rich, creamy curry with tender chicken pieces.', ingredients: ['Chicken', 'Butter', 'Cream', 'Tomato Puree', 'Spices'], steps: ['Marinate chicken', 'Cook chicken', 'Make gravy', 'Mix and simmer'] },
        2: { title: 'Paneer Tikka', description: 'Grilled chunks of paneer marinated in spices.', ingredients: ['Paneer', 'Yogurt', 'Spices', 'Bell Peppers', 'Onion'], steps: ['Cut paneer', 'Marinate', 'Skewer', 'Grill'] },
        3: { title: 'Masala Dosa', description: 'Crispy rice crepes filled with spiced potato mix.', ingredients: ['Rice Batter', 'Potatoes', 'Mustard Seeds', 'Curry Leaves'], steps: ['Ferment batter', 'Prepare masala', 'Spread dosa', 'Fill and serve'] },
        4: { title: 'Chole Bhature', description: 'Spicy chickpea curry served with fried bread.', ingredients: ['Chickpeas', 'Flour', 'Onions', 'Tomatoes', 'Spices'], steps: ['Soak chickpeas', 'Pressure cook', 'Make gravy', 'Fry bhature'] },
    };

    const recipe = recipeData[id];

    if (!recipe) {
        return <div style={{ padding: '8rem 2rem', textAlign: 'center' }}><h2>Recipe not found!</h2></div>;
    }

    return (
        <div style={{ paddingTop: '8rem', paddingBottom: '4rem', paddingLeft: '2rem', paddingRight: '2rem', maxWidth: '800px', margin: '0 auto' }}>
            <Link to="/" style={{ color: 'var(--color-primary)', textDecoration: 'none', marginBottom: '1rem', display: 'inline-block' }}>&larr; Back to Menu</Link>
            <h1 style={{ color: 'var(--color-primary)', fontSize: '3rem', marginBottom: '1rem' }}>{recipe.title}</h1>
            <p style={{ fontSize: '1.2rem', color: '#555', marginBottom: '2rem' }}>{recipe.description}</p>

            <div style={{ backgroundColor: '#fff', padding: '2rem', borderRadius: '1rem', boxShadow: 'var(--shadow-md)' }}>
                <h3 style={{ borderBottom: '2px solid var(--color-secondary)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Ingredients</h3>
                <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', marginBottom: '2rem' }}>
                    {recipe.ingredients.map((ing, index) => (
                        <li key={index} style={{ marginBottom: '0.5rem' }}>{ing}</li>
                    ))}
                </ul>

                <h3 style={{ borderBottom: '2px solid var(--color-secondary)', paddingBottom: '0.5rem', marginBottom: '1rem' }}>Steps</h3>
                <ol style={{ paddingLeft: '1.5rem' }}>
                    {recipe.steps.map((step, index) => (
                        <li key={index} style={{ marginBottom: '0.5rem' }}>{step}</li>
                    ))}
                </ol>
            </div>
        </div>
    );
};

export default RecipeDetails;

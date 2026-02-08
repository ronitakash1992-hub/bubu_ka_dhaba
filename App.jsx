import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import RecipeDetails from './pages/RecipeDetails'

function App() {
    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/recipe/:id" element={<RecipeDetails />} />
            </Routes>

            {/* Footer Placeholder */}
            <footer style={{
                backgroundColor: '#333',
                color: 'white',
                textAlign: 'center',
                padding: '2rem',
                marginTop: 'auto'
            }}>
                <p>&copy; 2024 Bubu Ka Dhaba. All rights reserved.</p>
            </footer>
        </Router>
    )
}

export default App

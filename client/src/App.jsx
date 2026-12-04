import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import { apiRequest } from './api/api';
import './App.css';

// Main application component
function App() {

    // Store the database connection message
    const [message, setMessage] = useState('Connecting...');

    // Store the total number of articles
    const [totalArticles, setTotalArticles] = useState(null);

    // Check the database when the application loads
    useEffect(() => {

        async function checkDatabase() {
            try {
                const data = await apiRequest('/api/database-test');

                setMessage(data.message);
                setTotalArticles(data.total_articles);

            } catch (error) {
                setMessage(error.message);
            }
        }

        checkDatabase();

    }, []);

    return (
        <div className="app">

            <Header />

            <main className="main-content">

                <h2>Welcome to the Learning Resource Portal</h2>

                <p>
                    Browse educational articles and learn about
                    different subjects.
                </p>

                {/* Display the database connection result */}
                <h3>{message}</h3>

                {totalArticles !== null && (
                    <p>Total Articles: {totalArticles}</p>
                )}

                <div className="categories">

                    <div className="category-card">
                        <h3>Arts</h3>
                        <p>Explore artists and famous artworks.</p>
                    </div>

                    <div className="category-card">
                        <h3>Mathematics</h3>
                        <p>Learn mathematical concepts and theories.</p>
                    </div>

                    <div className="category-card">
                        <h3>Technology</h3>
                        <p>Discover technology and programming.</p>
                    </div>

                </div>

            </main>

            <Footer />

        </div>
    );
}

export default App;
import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Login from './components/Login';
import { apiRequest } from './api/api';
import './App.css';

// Main application component
function App() {

    // Store current user information
    const [user, setUser] = useState(null);

    // Store loading and error status
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Check whether a user is already logged in
    useEffect(() => {

        async function checkSession() {

            try {
                const data = await apiRequest('/api/me');

                setUser(data.user);

            } catch (error) {

                setError(error.message);

            } finally {

                setLoading(false);
            }
        }

        checkSession();

    }, []);

    // Handle successful login
    function handleLogin(loggedInUser) {

        setUser(loggedInUser);
        setError('');
    }

    // Handle user logout
    async function handleLogout() {

        try {
            await apiRequest('/api/logout', {
                method: 'POST'
            });

            setUser(null);
            setError('');

        } catch (error) {

            setError(error.message);
        }
    }

    return (
        <div className="app">

            <Header
                user={user}
                onLogout={handleLogout}
            />

            <main className="main-content">

                {error && (
                    <p className="error-message">{error}</p>
                )}

                {/* Check session before displaying the application */}
                {loading ? (

                    <p>Loading application...</p>

                ) : !user ? (

                    <Login onLogin={handleLogin} />

                ) : (

                    <div>

                        <h2>Welcome, {user.username}</h2>

                        <p>
                            You are logged in as {user.role}.
                        </p>

                        {/* Display subject categories */}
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

                        {/* Display available features by role */}
                        <div className="access-panel">

                            <h3>Your Available Features</h3>

                            <p>Browse and search articles</p>

                            {/* Tutor and Administrator permissions */}
                            {(user.role === 'Tutor' ||
                              user.role === 'Administrator') && (

                                <p>Add and modify articles</p>

                            )}

                            {/* Administrator permission */}
                            {user.role === 'Administrator' && (

                                <p>Delete articles</p>

                            )}

                        </div>

                    </div>

                )}

            </main>

            <Footer />

        </div>
    );
}

export default App;
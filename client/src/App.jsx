import { useState, useEffect } from 'react';

import Header from './components/Header';
import Footer from './components/Footer';
import Login from './components/Login';
import ArticleList from './components/ArticleList';

import { apiRequest } from './api/api';
import './App.css';

// Main application component
function App() {

    // Store current user information
    const [user, setUser] = useState(null);

    // Store loading and error messages
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Check the current user session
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

                        {/* Display articles with user permissions */}
                        <ArticleList
                            key={user.user_id}
                            user={user}
                        />

                    </div>

                )}

            </main>

            <Footer />

        </div>
    );
}

export default App;
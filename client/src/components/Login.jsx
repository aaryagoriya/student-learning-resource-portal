import { useState } from 'react';
import { apiRequest } from '../api/api';

// Login component
function Login({ onLogin }) {

    // Store email and password
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Store error and loading status
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    // Handle login form submission
    async function handleLogin(event) {

        event.preventDefault();

        setError('');
        setLoading(true);

        try {
            // Send login details to Express
            const data = await apiRequest('/api/login', {
                method: 'POST',
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            });

            // Send logged-in user information to App
            onLogin(data.user);

        } catch (error) {

            // Display login error
            setError(error.message);

        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="login-container">

            <form className="login-form" onSubmit={handleLogin}>

                <h2>Login</h2>

                <p>Enter your email and password to continue.</p>

                <label htmlFor="email">Email Address</label>

                <input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                    required
                />

                <label htmlFor="password">Password</label>

                <input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="current-password"
                    required
                />

                {error && (
                    <p className="error-message">{error}</p>
                )}

                <button type="submit" disabled={loading}>
                    {loading ? 'Logging in...' : 'Login'}
                </button>

            </form>

        </div>
    );
}

export default Login;
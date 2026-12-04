// Header component for the application
function Header({ user, onLogout }) {

    return (
        <header className="header">

            <h1>Student Learning Resource Portal</h1>

            <p>Explore Arts, Mathematics and Technology</p>

            {/* Display user information after login */}
            {user && (
                <div className="user-info">

                    <span>
                        Welcome, {user.username}
                    </span>

                    <span className="role-label">
                        {user.role}
                    </span>

                    <button
                        className="logout-button"
                        onClick={onLogout}
                    >
                        Logout
                    </button>

                </div>
            )}

        </header>
    );
}

export default Header;
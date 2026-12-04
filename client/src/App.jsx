import Header from './components/Header';
import Footer from './components/Footer';
import './App.css';

// Main component of the application
function App() {
    return (
        <div className="app">

            <Header />

            <main className="main-content">
                <h2>Welcome to the Learning Resource Portal</h2>

                <p>
                    Browse educational articles and learn about
                    different subjects.
                </p>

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
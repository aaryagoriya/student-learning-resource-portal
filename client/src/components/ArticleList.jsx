import { useState, useEffect } from 'react';
import { apiRequest } from '../api/api';

import SearchBar from './SearchBar';
import CategoryFilter from './CategoryFilter';
import ArticleCard from './ArticleCard';
import ArticleDetails from './ArticleDetails';

// Main article browsing component
function ArticleList() {

    // Store articles and categories
    const [articles, setArticles] = useState([]);
    const [categories, setCategories] = useState([]);

    // Store search and filter values
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');

    // Store the selected article
    const [selectedArticle, setSelectedArticle] = useState(null);

    // Store loading and error messages
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [categoryError, setCategoryError] = useState('');

    // Load categories when the component opens
    useEffect(() => {

        async function loadCategories() {

            try {
                const data = await apiRequest('/api/categories');

                setCategories(data);

            } catch (error) {

                setCategoryError(error.message);
            }
        }

        loadCategories();

    }, []);

    // Load articles whenever search or category changes
    useEffect(() => {

        let active = true;

        async function loadArticles() {

            setLoading(true);
            setError('');

            try {

                // Create the search and filter API URL
                const url =
                    '/api/articles?search=' +
                    encodeURIComponent(search) +
                    '&category_id=' +
                    encodeURIComponent(selectedCategory);

                // Retrieve matching articles
                const data = await apiRequest(url);

                if (active) {
                    setArticles(data);
                }

            } catch (error) {

                if (active) {
                    setError(error.message);
                }

            } finally {

                if (active) {
                    setLoading(false);
                }
            }
        }

        loadArticles();

        // Ignore old requests when the search changes
        return () => {
            active = false;
        };

    }, [search, selectedCategory]);

    // Open the selected article
    function handleView(articleId) {
        setSelectedArticle(articleId);
    }

    // Return to the article list
    function handleBack() {
        setSelectedArticle(null);
    }

    // Clear search and category filters
    function handleClear() {
        setSearch('');
        setSelectedCategory('');
    }

    return (
        <div className="article-section">

            {selectedArticle !== null ? (

                <ArticleDetails
                    key={selectedArticle}
                    articleId={selectedArticle}
                    onBack={handleBack}
                />

            ) : (

                <div>

                    <h2>Browse Educational Articles</h2>

                    <div className="article-filters">

                        <SearchBar
                            search={search}
                            onSearchChange={setSearch}
                        />

                        <CategoryFilter
                            categories={categories}
                            selectedCategory={selectedCategory}
                            onCategoryChange={setSelectedCategory}
                        />

                        <button
                            className="clear-button"
                            onClick={handleClear}
                        >
                            Clear Filters
                        </button>

                    </div>

                    {categoryError && (
                        <p className="error-message">
                            {categoryError}
                        </p>
                    )}

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    {loading ? (

                        <p>Loading articles...</p>

                    ) : !error && (

                        <div>

                            <p className="article-count">
                                Total Articles: {articles.length}
                            </p>

                            {articles.length === 0 ? (

                                <p>No matching articles found.</p>

                            ) : (

                                <div className="article-grid">

                                    {articles.map((article) => (

                                        <ArticleCard
                                            key={article.article_id}
                                            article={article}
                                            onView={handleView}
                                        />

                                    ))}

                                </div>

                            )}

                        </div>

                    )}

                </div>

            )}

        </div>
    );
}

export default ArticleList;
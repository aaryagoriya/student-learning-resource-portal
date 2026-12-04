import { useState, useEffect } from 'react';
import { apiRequest } from '../api/api';

import SearchBar from './SearchBar';
import CategoryFilter from './CategoryFilter';
import ArticleCard from './ArticleCard';
import ArticleDetails from './ArticleDetails';
import ArticleForm from './ArticleForm';
import DeleteConfirmation from './DeleteConfirmation';

// Main article browsing component
function ArticleList({ user }) {

    // Store articles and categories
    const [articles, setArticles] = useState([]);
    const [categories, setCategories] = useState([]);

    // Search and filter values
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');

    // Selected article
    const [selectedArticle, setSelectedArticle] = useState(null);

    // Add and edit form information
    const [showForm, setShowForm] = useState(false);
    const [editingArticle, setEditingArticle] = useState(null);

    // Store the article selected for deletion
    const [deletingArticle, setDeletingArticle] = useState(null);

    // Store deletion status and error
    const [deleting, setDeleting] = useState(false);
    const [deleteError, setDeleteError] = useState('');

    // Reload articles after saving or deleting
    const [refresh, setRefresh] = useState(0);

    // Loading and messages
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [categoryError, setCategoryError] = useState('');
    const [success, setSuccess] = useState('');

    // Tutor and Administrator can add and edit
    const canEdit =
        user.role === 'Tutor' ||
        user.role === 'Administrator';

    // Only Administrator can delete
    const canDelete = user.role === 'Administrator';

    // Load categories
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

    // Load articles when search, category or refresh changes
    useEffect(() => {

        let active = true;

        async function loadArticles() {

            setLoading(true);
            setError('');

            try {

                const url =
                    '/api/articles?search=' +
                    encodeURIComponent(search) +
                    '&category_id=' +
                    encodeURIComponent(selectedCategory);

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

        return () => {
            active = false;
        };

    }, [search, selectedCategory, refresh]);

    // View an article
    function handleView(articleId) {

        setSelectedArticle(articleId);
    }

    // Return to article list
    function handleBack() {

        setSelectedArticle(null);
    }

    // Clear search and category filters
    function handleClear() {

        setSearch('');
        setSelectedCategory('');
    }

    // Open the form to add a new article
    function handleAdd() {

        setEditingArticle(null);
        setShowForm(true);
        setSuccess('');
    }

    // Open the form to edit an existing article
    function handleEdit(articleId) {

        setEditingArticle(articleId);
        setShowForm(true);
        setSuccess('');
    }

    // Return to the list after saving
    function handleSave(message) {

        setShowForm(false);
        setEditingArticle(null);

        setSuccess(message);

        // Clear filters and reload the latest articles
        setSearch('');
        setSelectedCategory('');
        setRefresh(previous => previous + 1);
    }

    // Close form without saving
    function handleCancel() {

        setShowForm(false);
        setEditingArticle(null);
    }

    // Open the delete confirmation component
    function handleDelete(article) {

        // Check whether the user can delete
        if (!canDelete) {
            return;
        }

        setDeletingArticle(article);
        setDeleteError('');
        setSuccess('');
    }

    // Cancel article deletion
    function handleCancelDelete() {

        setDeletingArticle(null);
        setDeleteError('');
    }

    // Delete the selected article
    async function handleConfirmDelete() {

        // Check permission and selected article
        if (!canDelete || !deletingArticle || deleting) {
            return;
        }

        setDeleting(true);
        setDeleteError('');

        try {

            // Send DELETE request to the backend
            const data = await apiRequest(
                '/api/articles/' + deletingArticle.article_id,
                {
                    method: 'DELETE'
                }
            );

            // Close the confirmation component
            setDeletingArticle(null);

            // Display success message
            setSuccess(data.message);

            // Reload articles from the database
            setRefresh(previous => previous + 1);

        } catch (error) {

            // Display deletion error
            setDeleteError(error.message);

        } finally {

            setDeleting(false);
        }
    }

    return (
        <div className="article-section">

            {/* Display delete confirmation */}
            {deletingArticle !== null && canDelete ? (

                <DeleteConfirmation
                    article={deletingArticle}
                    onConfirm={handleConfirmDelete}
                    onCancel={handleCancelDelete}
                    deleting={deleting}
                    error={deleteError}
                />

            ) : showForm && canEdit ? (

                /* Display Add or Edit form */
                <ArticleForm
                    key={editingArticle ?? 'new'}
                    articleId={editingArticle}
                    onSave={handleSave}
                    onCancel={handleCancel}
                />

            ) : selectedArticle !== null ? (

                /* Display complete article details */
                <ArticleDetails
                    key={selectedArticle}
                    articleId={selectedArticle}
                    onBack={handleBack}
                />

            ) : (

                <div>

                    <h2>Browse Educational Articles</h2>

                    {/* Display Add button for authorised users */}
                    {canEdit && (

                        <div className="management-actions">

                            <button
                                className="add-button"
                                onClick={handleAdd}
                            >
                                + Add New Article
                            </button>

                        </div>

                    )}

                    {/* Display successful operation message */}
                    {success && (

                        <p className="success-message">
                            {success}
                        </p>

                    )}

                    {/* Search and category filters */}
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

                    {/* Display category errors */}
                    {categoryError && (
                        <p className="error-message">
                            {categoryError}
                        </p>
                    )}

                    {/* Display article errors */}
                    {error && (
                        <p className="error-message">
                            {error}
                        </p>
                    )}

                    {/* Display loading message */}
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

                                    {/* Display all matching articles */}
                                    {articles.map(article => (

                                        <ArticleCard
                                            key={article.article_id}
                                            article={article}
                                            user={user}
                                            onView={handleView}
                                            onEdit={handleEdit}
                                            onDelete={handleDelete}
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
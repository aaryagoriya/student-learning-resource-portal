import { useState, useEffect } from 'react';
import { apiRequest } from '../api/api';

// Initial empty article information
const emptyArticle = {
    category_id: '',
    article_type_id: '',
    title: '',
    about: '',
    born: '',
    died: '',
    nationality: '',
    known_for: '',
    notable_work: '',
    year: '',
    medium: '',
    dimensions: '',
    location: '',
    designed_by: '',
    developer: ''
};

// Form for adding and editing articles
function ArticleForm({ articleId, onSave, onCancel }) {

    const [article, setArticle] = useState(emptyArticle);

    const [categories, setCategories] = useState([]);
    const [articleTypes, setArticleTypes] = useState([]);

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [ready, setReady] = useState(false);

    // Check whether we are editing an existing article
    const isEditing = articleId !== null;

    // Load information required by the form
    useEffect(() => {

        let active = true;

        async function loadForm() {

            try {

                // Retrieve categories and article types
                const categoryData = await apiRequest(
                    '/api/categories'
                );

                const typeData = await apiRequest(
                    '/api/article-types'
                );

                let formData = { ...emptyArticle };

                // Load existing information when editing
                if (articleId !== null) {

                    const data = await apiRequest(
                        '/api/articles/' + articleId
                    );

                    // Convert NULL values into empty fields
                    for (const field of Object.keys(emptyArticle)) {
                        formData[field] = data[field] ?? '';
                    }
                }

                if (active) {
                    setCategories(categoryData);
                    setArticleTypes(typeData);
                    setArticle(formData);
                    setReady(true);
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

        loadForm();

        return () => {
            active = false;
        };

    }, [articleId]);

    // Update information when the user enters a value
    function handleChange(event) {

        const name = event.target.name;
        const value = event.target.value;

        setArticle(previous => ({
            ...previous,
            [name]: value
        }));
    }

    // Save a new or existing article
    async function handleSubmit(event) {

        event.preventDefault();

        setError('');
        setSaving(true);

        try {

            // Select the correct API and HTTP method
            const url = isEditing
                ? '/api/articles/' + articleId
                : '/api/articles';

            const method = isEditing ? 'PUT' : 'POST';

            // Send article information to the backend
            const data = await apiRequest(url, {
                method: method,
                body: JSON.stringify(article)
            });

            // Return to the article list after saving
            onSave(data.message);

        } catch (error) {

            setError(error.message);

        } finally {

            setSaving(false);
        }
    }

    return (
        <div className="article-form-container">

            <h2>
                {isEditing ? 'Edit Article' : 'Add New Article'}
            </h2>

            {error && (
                <p className="error-message">{error}</p>
            )}

            {loading ? (

                <p>Loading form...</p>

            ) : !ready ? (

                <button
                    className="clear-button"
                    onClick={onCancel}
                >
                    Back to Articles
                </button>

            ) : (

                <form
                    className="article-form"
                    onSubmit={handleSubmit}
                >

                    <h3>Required Information</h3>

                    <label htmlFor="title">Article Title *</label>

                    <input
                        id="title"
                        name="title"
                        value={article.title}
                        onChange={handleChange}
                        maxLength={255}
                        required
                    />

                    <label htmlFor="category_id">
                        Category *
                    </label>

                    <select
                        id="category_id"
                        name="category_id"
                        value={article.category_id}
                        onChange={handleChange}
                        required
                    >
                        <option value="">
                            Select Category
                        </option>

                        {categories.map(category => (
                            <option
                                key={category.category_id}
                                value={category.category_id}
                            >
                                {category.category_name}
                            </option>
                        ))}
                    </select>

                    <label htmlFor="article_type_id">
                        Article Type *
                    </label>

                    <select
                        id="article_type_id"
                        name="article_type_id"
                        value={article.article_type_id}
                        onChange={handleChange}
                        required
                    >
                        <option value="">
                            Select Article Type
                        </option>

                        {articleTypes.map(type => (
                            <option
                                key={type.article_type_id}
                                value={type.article_type_id}
                            >
                                {type.type_name}
                            </option>
                        ))}
                    </select>

                    <label htmlFor="about">
                        About *
                    </label>

                    <textarea
                        id="about"
                        name="about"
                        value={article.about}
                        onChange={handleChange}
                        rows="6"
                        required
                    />

                    <h3>Optional Information</h3>

                    <p>
                        Complete only the fields relevant to
                        this article.
                    </p>

                    <div className="optional-fields">

                        <div>
                            <label htmlFor="born">Born</label>
                            <input
                                id="born"
                                name="born"
                                value={article.born}
                                onChange={handleChange}
                                maxLength={50}
                            />
                        </div>

                        <div>
                            <label htmlFor="died">Died</label>
                            <input
                                id="died"
                                name="died"
                                value={article.died}
                                onChange={handleChange}
                                maxLength={50}
                            />
                        </div>

                        <div>
                            <label htmlFor="nationality">
                                Nationality
                            </label>
                            <input
                                id="nationality"
                                name="nationality"
                                value={article.nationality}
                                onChange={handleChange}
                                maxLength={100}
                            />
                        </div>

                        <div>
                            <label htmlFor="known_for">
                                Known For
                            </label>
                            <input
                                id="known_for"
                                name="known_for"
                                value={article.known_for}
                                onChange={handleChange}
                                maxLength={255}
                            />
                        </div>

                        <div>
                            <label htmlFor="year">Year</label>
                            <input
                                id="year"
                                name="year"
                                value={article.year}
                                onChange={handleChange}
                                maxLength={50}
                            />
                        </div>

                        <div>
                            <label htmlFor="medium">
                                Medium
                            </label>
                            <input
                                id="medium"
                                name="medium"
                                value={article.medium}
                                onChange={handleChange}
                                maxLength={150}
                            />
                        </div>

                        <div>
                            <label htmlFor="dimensions">
                                Dimensions
                            </label>
                            <input
                                id="dimensions"
                                name="dimensions"
                                value={article.dimensions}
                                onChange={handleChange}
                                maxLength={100}
                            />
                        </div>

                        <div>
                            <label htmlFor="location">
                                Location
                            </label>
                            <input
                                id="location"
                                name="location"
                                value={article.location}
                                onChange={handleChange}
                                maxLength={255}
                            />
                        </div>

                        <div>
                            <label htmlFor="designed_by">
                                Designed By
                            </label>
                            <input
                                id="designed_by"
                                name="designed_by"
                                value={article.designed_by}
                                onChange={handleChange}
                                maxLength={150}
                            />
                        </div>

                        <div>
                            <label htmlFor="developer">
                                Developer
                            </label>
                            <input
                                id="developer"
                                name="developer"
                                value={article.developer}
                                onChange={handleChange}
                                maxLength={150}
                            />
                        </div>

                    </div>

                    <label htmlFor="notable_work">
                        Notable Work
                    </label>

                    <textarea
                        id="notable_work"
                        name="notable_work"
                        value={article.notable_work}
                        onChange={handleChange}
                        rows="3"
                    />

                    <div className="form-buttons">

                        <button
                            type="submit"
                            className="primary-button"
                            disabled={saving}
                        >
                            {saving
                                ? 'Saving...'
                                : isEditing
                                    ? 'Update Article'
                                    : 'Save Article'}
                        </button>

                        <button
                            type="button"
                            className="clear-button"
                            onClick={onCancel}
                            disabled={saving}
                        >
                            Cancel
                        </button>

                    </div>

                </form>

            )}

        </div>
    );
}

export default ArticleForm;
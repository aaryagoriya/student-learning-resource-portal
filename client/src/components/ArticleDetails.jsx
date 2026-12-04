import { useState, useEffect } from 'react';
import { apiRequest } from '../api/api';

// Display complete article information
function ArticleDetails({ articleId, onBack }) {

    const [article, setArticle] = useState(null);
    const [error, setError] = useState('');

    // Retrieve the selected article
    useEffect(() => {

        let active = true;

        async function loadArticle() {

            try {
                const data = await apiRequest(
                    '/api/articles/' + articleId
                );

                if (active) {
                    setArticle(data);
                }

            } catch (error) {

                if (active) {
                    setError(error.message);
                }
            }
        }

        loadArticle();

        return () => {
            active = false;
        };

    }, [articleId]);

    return (
        <div className="article-details">

            <button
                className="primary-button"
                onClick={onBack}
            >
                Back to Articles
            </button>

            {error && (
                <p className="error-message">{error}</p>
            )}

            {!article && !error && (
                <p>Loading article...</p>
            )}

            {article && (

                <div>

                    <h2>{article.title}</h2>

                    <p>
                        <strong>Category: </strong>
                        {article.category_name}
                    </p>

                    <p>
                        <strong>Article Type: </strong>
                        {article.type_name}
                    </p>

                    {/* Display optional fields when available */}

                    {article.born && (
                        <p>
                            <strong>Born: </strong>
                            {article.born}
                        </p>
                    )}

                    {article.died && (
                        <p>
                            <strong>Died: </strong>
                            {article.died}
                        </p>
                    )}

                    {article.nationality && (
                        <p>
                            <strong>Nationality: </strong>
                            {article.nationality}
                        </p>
                    )}

                    {article.known_for && (
                        <p>
                            <strong>Known For: </strong>
                            {article.known_for}
                        </p>
                    )}

                    {article.notable_work && (
                        <p>
                            <strong>Notable Work: </strong>
                            {article.notable_work}
                        </p>
                    )}

                    {article.year && (
                        <p>
                            <strong>Year: </strong>
                            {article.year}
                        </p>
                    )}

                    {article.medium && (
                        <p>
                            <strong>Medium: </strong>
                            {article.medium}
                        </p>
                    )}

                    {article.dimensions && (
                        <p>
                            <strong>Dimensions: </strong>
                            {article.dimensions}
                        </p>
                    )}

                    {article.location && (
                        <p>
                            <strong>Location: </strong>
                            {article.location}
                        </p>
                    )}

                    {article.designed_by && (
                        <p>
                            <strong>Designed By: </strong>
                            {article.designed_by}
                        </p>
                    )}

                    {article.developer && (
                        <p>
                            <strong>Developer: </strong>
                            {article.developer}
                        </p>
                    )}

                    <h3>About</h3>

                    <p className="article-description">
                        {article.about}
                    </p>

                </div>

            )}

        </div>
    );
}

export default ArticleDetails;
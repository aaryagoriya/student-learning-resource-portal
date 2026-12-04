// Display a single article
function ArticleCard({ article, onView, onEdit, user }) {

    // Check whether the user can edit articles
    const canEdit =
        user.role === 'Tutor' ||
        user.role === 'Administrator';

    return (
        <div className="article-card">

            <span className="category-label">
                {article.category_name}
            </span>

            <h3>{article.title}</h3>

            <p>
                Article Type: {article.type_name}
            </p>

            <div className="article-buttons">

                <button
                    className="primary-button"
                    onClick={() => onView(article.article_id)}
                >
                    View Article
                </button>

                {/* Only tutors and administrators can edit */}
                {canEdit && (

                    <button
                        className="edit-button"
                        onClick={() => onEdit(article.article_id)}
                    >
                        Edit
                    </button>

                )}

            </div>

        </div>
    );
}

export default ArticleCard;
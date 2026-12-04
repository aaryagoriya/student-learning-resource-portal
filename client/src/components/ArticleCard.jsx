// Display a single article
function ArticleCard({
    article,
    onView,
    onEdit,
    onDelete,
    user
}) {

    // Tutor and Administrator can edit
    const canEdit =
        user.role === 'Tutor' ||
        user.role === 'Administrator';

    // Only Administrator can delete
    const canDelete =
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

                {/* Edit permission */}
                {canEdit && (

                    <button
                        className="edit-button"
                        onClick={() => onEdit(article.article_id)}
                    >
                        Edit
                    </button>

                )}

                {/* Delete permission */}
                {canDelete && (

                    <button
                        className="delete-button"
                        onClick={() => onDelete(article)}
                    >
                        Delete
                    </button>

                )}

            </div>

        </div>
    );
}

export default ArticleCard;
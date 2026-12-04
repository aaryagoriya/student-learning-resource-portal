// Display a single article
function ArticleCard({ article, onView }) {

    return (
        <div className="article-card">

            <span className="category-label">
                {article.category_name}
            </span>

            <h3>{article.title}</h3>

            <p>
                Article Type: {article.type_name}
            </p>

            <button
                className="primary-button"
                onClick={() => onView(article.article_id)}
            >
                View Article
            </button>

        </div>
    );
}

export default ArticleCard;
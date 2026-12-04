// Confirm before deleting an article
function DeleteConfirmation({
    article,
    onConfirm,
    onCancel,
    deleting,
    error
}) {

    return (
        <div className="delete-container">

            <div className="delete-confirmation">

                <h2>Delete Article</h2>

                <p>
                    Are you sure you want to delete this article?
                </p>

                <h3>{article.title}</h3>

                <p className="delete-warning">
                    This action cannot be undone.
                </p>

                {error && (
                    <p className="error-message">{error}</p>
                )}

                <div className="confirmation-buttons">

                    <button
                        className="delete-button"
                        onClick={onConfirm}
                        disabled={deleting}
                    >
                        {deleting ? 'Deleting...' : 'Yes, Delete'}
                    </button>

                    <button
                        className="clear-button"
                        onClick={onCancel}
                        disabled={deleting}
                    >
                        Cancel
                    </button>

                </div>

            </div>

        </div>
    );
}

export default DeleteConfirmation;
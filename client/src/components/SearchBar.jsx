// Search articles by title
function SearchBar({ search, onSearchChange }) {

    return (
        <div className="search-section">

            <label htmlFor="search">
                Search Articles
            </label>

            <input
                id="search"
                type="text"
                placeholder="Enter article title..."
                value={search}
                onChange={(event) =>
                    onSearchChange(event.target.value)
                }
            />

        </div>
    );
}

export default SearchBar;
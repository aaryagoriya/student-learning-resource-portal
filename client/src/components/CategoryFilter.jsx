// Filter articles by category
function CategoryFilter({
    categories,
    selectedCategory,
    onCategoryChange
}) {

    return (
        <div className="filter-section">

            <label htmlFor="category">
                Select Category
            </label>

            <select
                id="category"
                value={selectedCategory}
                onChange={(event) =>
                    onCategoryChange(event.target.value)
                }
            >

                <option value="">All Categories</option>

                {/* Display categories from the database */}
                {categories.map((category) => (

                    <option
                        key={category.category_id}
                        value={category.category_id}
                    >
                        {category.category_name}
                    </option>

                ))}

            </select>

        </div>
    );
}

export default CategoryFilter;
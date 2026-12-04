-- IT6037 Data Access and Management | Team Seven
-- Iteration 3: Search, filter and article details
-- Assigned developer: Aarya
-- Run after database scripts 01, 02 and 03.
-- These read-only queries can be used by all three application roles.
-- The Express backend will use parameterised values instead of fixed examples.

USE data_management;

-- Q02: Browse articles by category.
-- Expected: Pythagorean theorem, Euclid and Quicksort (three articles).
SELECT articles.article_id, articles.title, categories.category_name
FROM articles
JOIN categories ON articles.category_id = categories.category_id
WHERE categories.category_id = 2
ORDER BY articles.article_id;

-- Q03: Search for a keyword anywhere in the article title.
-- The percent sign allows characters before or after the keyword.
-- Expected: Mona Lisa (one article).
SELECT article_id, title FROM articles
WHERE title LIKE '%Mona%'
ORDER BY article_id;

-- Q03 additional test: a keyword that does not exist.
-- Expected: zero rows.
SELECT article_id, title FROM articles
WHERE title LIKE '%NoMatchingArticle123%';

-- Q04: Display the complete details of the selected article.
-- Expected: Java, with all its stored details and category/type names.
SELECT articles.*, categories.category_name, article_types.type_name
FROM articles
JOIN categories ON articles.category_id = categories.category_id
JOIN article_types ON articles.article_type_id = article_types.article_type_id
WHERE articles.article_id = 9;

-- Q04 additional test: an article ID that does not exist in the sample data.
-- Expected: zero rows.
SELECT * FROM articles WHERE article_id = 0;

-- Q08: Display categories for the category dropdown.
-- Expected: Arts, Mathematics and Technology.
SELECT category_id, category_name FROM categories
ORDER BY category_id;

-- Q09: Display article types for the add and edit forms.
-- Expected: five article types.
SELECT article_type_id, type_name FROM article_types
ORDER BY article_type_id;

-- IT6037 Data Access and Management | Team Seven
-- Iteration 3: Read and delete articles
-- Assigned developer: Krishkumar
-- Run after database scripts 01, 02 and 03.
-- Use a local test database. Stop if an unexpected error occurs and run ROLLBACK.
-- The Express backend will check user roles and use parameterised queries.

USE data_management;

-- Q01: Display all articles with their category and article type.
-- Expected: nine articles on the original sample database.
SELECT articles.article_id, articles.title,
       categories.category_name, article_types.type_name
FROM articles
JOIN categories ON articles.category_id = categories.category_id
JOIN article_types ON articles.article_type_id = article_types.article_type_id
ORDER BY articles.article_id;

-- Q07: Delete an article (Administrator only in the future web app).
-- Create a temporary test record so no original article is deleted.
START TRANSACTION;

INSERT INTO articles (category_id, article_type_id, title, about)
VALUES (1, 1, 'Iteration 3 Delete Test', 'Temporary article for delete testing.');

-- Remember the ID of the newly inserted article.
SET @delete_test_id = LAST_INSERT_ID();

-- Before deleting: expected one temporary article.
SELECT article_id, title FROM articles
WHERE article_id = @delete_test_id;

-- Delete only the temporary article using its primary key.
DELETE FROM articles
WHERE article_id = @delete_test_id
  AND title = 'Iteration 3 Delete Test';

-- Expected: 1 deleted row.
SELECT ROW_COUNT() AS deleted_rows;

-- After deleting: expected zero matching records.
SELECT article_id, title FROM articles
WHERE article_id = @delete_test_id;

-- Undo any temporary changes.
ROLLBACK;

-- Expected: the original nine articles remain.
SELECT COUNT(*) AS total_articles FROM articles;

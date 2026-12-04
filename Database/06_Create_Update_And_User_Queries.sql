-- IT6037 Data Access and Management | Team Seven
-- Iteration 3: Add, update and user account queries
-- Assigned developer: Shaan
-- Run after database scripts 01, 02 and 03.
-- Use a local test database. Stop if an unexpected error occurs and run ROLLBACK.
-- Tutor and Administrator can add and update articles in the future web app.
-- The Express backend will enforce roles and use parameterised queries.

USE data_management;

-- Q05: Add a new article using the required fields and its creator.
-- The test uses the Tutor account (user_id 2 in our fresh sample database).
START TRANSACTION;

INSERT INTO articles (category_id, article_type_id, title, about, created_by)
VALUES (3, 5, 'Iteration 3 Create Test', 'Temporary article for insert testing.', 2);

-- Expected: one inserted row.
SELECT ROW_COUNT() AS inserted_rows;

-- Remember the new article ID for the update test.
SET @write_test_id = LAST_INSERT_ID();

-- Check the new article. Expected: one matching record.
SELECT article_id, title, about, created_by FROM articles
WHERE article_id = @write_test_id;

-- Q06: Update the temporary article using its primary key.
-- The full web form can also update the other optional article fields.
UPDATE articles
SET title = 'Iteration 3 Updated Test',
    about = 'Temporary article updated successfully.',
    developer = 'Test developer'
WHERE article_id = @write_test_id
  AND title = 'Iteration 3 Create Test';

-- Expected: one updated row.
SELECT ROW_COUNT() AS updated_rows;

-- Check the updated information.
SELECT article_id, title, about, developer FROM articles
WHERE article_id = @write_test_id;

-- Undo the insert and update to keep the original sample data.
ROLLBACK;

-- Expected: nine original articles.
SELECT COUNT(*) AS total_articles FROM articles;

-- Q10: Retrieve an application account by its unique email address.
-- Check the bcrypt hash length without displaying the actual hash.
-- Expected: student account, hash length 60.
SELECT user_id, username, email, role_id,
       CHAR_LENGTH(password_hash) AS hash_length
FROM users
WHERE email = 'student@example.test';

-- Q10 additional test: unknown email. Expected: zero rows.
SELECT user_id, username, email FROM users
WHERE email = 'unknown@example.test';

-- Q11: Retrieve the role of the selected user.
-- Expected: Tutor.
SELECT users.user_id, users.username, roles.role_name
FROM users
JOIN roles ON users.role_id = roles.role_id
WHERE users.email = 'tutor@example.test';

-- Additional role test. Expected: Student, Tutor and Administrator.
SELECT users.username, roles.role_name
FROM users
JOIN roles ON users.role_id = roles.role_id
ORDER BY users.user_id;

-- Iteration 4 backend login query (example only, do not run in Workbench):
-- SELECT users.user_id, users.username, users.email, users.password_hash,
--        roles.role_name
-- FROM users JOIN roles ON users.role_id = roles.role_id
-- WHERE users.email = ?;
-- The backend will bind the email parameter and verify the password with bcrypt.
-- Never return password_hash to React or expose it in screenshots.

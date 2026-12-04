-- IT6037 Data Access and Management | Team Seven
-- MySQL service account for the future Express backend.
-- Run after scripts 01 and 02 using an administrative MySQL connection.
-- IMPORTANT: replace the placeholder in BOTH statements in a local copy.
-- Upload only this unchanged template to GitHub, never your real password.
-- This is a MySQL account, not a Student, Tutor or Administrator login.

CREATE USER IF NOT EXISTS 'learning_portal_app'@'localhost'
    IDENTIFIED BY 'REPLACE_WITH_A_STRONG_MYSQL_PASSWORD';

-- Set the selected password (resets it if the account already exists).
ALTER USER 'learning_portal_app'@'localhost'
    IDENTIFIED BY 'REPLACE_WITH_A_STRONG_MYSQL_PASSWORD';

-- Allow the backend to read the database, including login information.
GRANT SELECT ON data_management.*
    TO 'learning_portal_app'@'localhost';

-- Only articles need to be created, updated or deleted by the application.
GRANT INSERT, UPDATE, DELETE ON data_management.articles
    TO 'learning_portal_app'@'localhost';

-- Verify the service account permissions.
SHOW GRANTS FOR 'learning_portal_app'@'localhost';

-- The backend must still check the logged-in user's role for each request.
-- Save the actual service password locally in server/.env in Iteration 4.

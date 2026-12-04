-- IT6037 Data Access and Management | Team Seven
-- Iteration 2: Application login accounts
-- Run once after script 01 using an administrative MySQL connection.
-- The approved users table already includes password_hash.
-- Store only bcrypt hashes; these accounts are for local demonstrations only.
-- Never reuse these demo credentials for a deployed application.

USE data_management;

-- Create one demonstration account for each application role.
-- Role IDs: 1 = Student, 2 = Tutor, 3 = Administrator.
INSERT INTO users (username, email, password_hash, role_id)
VALUES
    ('student', 'student@example.test', '$2y$12$8qDRgt81wlJyFQtnqv2DhOAdLAf1yiHPpSfwfj57jMCNAsPjigmiy', 1),
    ('tutor', 'tutor@example.test', '$2y$12$ZA2kAi56Fl2PtoPCOTVLX.7lcAlnvkweOvbLM8aiX/Qj9M6jkbV7m', 2),
    ('admin', 'admin@example.test', '$2y$12$J5p8cJD/0vAZT/FY1F2ICeISTix0.ulbaz9xXT/YEJ3DXuQV3egl.', 3);

-- Verify the accounts without displaying password hashes.
SELECT users.user_id, users.username, users.email, roles.role_name
FROM users
JOIN roles ON users.role_id = roles.role_id
ORDER BY users.user_id;

-- Expected: three users, one for each role, on a fresh database.

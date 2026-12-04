// Import required packages
import express from 'express';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import session from 'express-session';
import { canPerform } from './permissions.js';

// Load environment settings
dotenv.config();

// Create the Express application
const app = express();

// Set the server port
const PORT = process.env.PORT || 4000;

// Check the session secret
if (!process.env.SESSION_SECRET ||
    process.env.SESSION_SECRET.length < 32 ||
    process.env.SESSION_SECRET.startsWith('REPLACE_') ||
    process.env.SESSION_SECRET.startsWith('PASTE_')) {
    throw new Error('Please set a valid SESSION_SECRET in .env');
}

// Allow Express to receive JSON data
app.use(express.json());

// Create the database connection pool
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// Configure user sessions
app.use(session({
    name: 'learningportal.sid',
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 2 * 60 * 60 * 1000
    }
}));

// Check whether a user is logged in
function requireLogin(req, res, next) {
    if (!req.session.user) {
        return res.status(401).json({
            message: 'Please log in first'
        });
    }

    next();
}

// Check whether a user has permission
function requireAction(action) {
    return (req, res, next) => {
        if (!req.session.user) {
            return res.status(401).json({
                message: 'Please log in first'
            });
        }

        if (!canPerform(req.session.user.role, action)) {
            return res.status(403).json({
                message: 'Permission denied'
            });
        }

        next();
    };
}

// Test the Express server
app.get('/api/health', (req, res) => {
    res.json({
        message: 'Student Learning Resource Portal API is working'
    });
});

// Test the database connection
app.get('/api/database-test', async (req, res) => {
    try {
        const [rows] = await pool.query(
            'SELECT COUNT(*) AS total_articles FROM articles'
        );

        res.json({
            message: 'Database connected successfully',
            total_articles: rows[0].total_articles
        });

    } catch (error) {
        console.log(error.message);

        res.status(500).json({
            message: 'Database connection failed'
        });
    }
});

// Login API
app.post('/api/login', async (req, res) => {
    try {
        // Retrieve email and password from the request
        const { email, password } = req.body || {};

        // Check that both fields contain valid input
        if (typeof email !== 'string' ||
            typeof password !== 'string' ||
            !email.trim() || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        // Find the user and their assigned role
        const [rows] = await pool.execute(`
            SELECT users.user_id,
                   users.username,
                   users.email,
                   users.password_hash,
                   roles.role_name
            FROM users
            JOIN roles
            ON users.role_id = roles.role_id
            WHERE users.email = ?
        `, [email.trim()]);

        // Check whether the account exists
        if (rows.length === 0) {
            return res.status(401).json({
                message: 'Incorrect email or password'
            });
        }

        const user = rows[0];

        // Compare the password with the stored hash
        const validPassword = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!validPassword) {
            return res.status(401).json({
                message: 'Incorrect email or password'
            });
        }

        // Create a new session after successful login
        await new Promise((resolve, reject) => {
            req.session.regenerate(error => {
                if (error) {
                    reject(error);
                } else {
                    resolve();
                }
            });
        });

        // Store user information in the session
        req.session.user = {
            user_id: user.user_id,
            username: user.username,
            email: user.email,
            role: user.role_name
        };

        // Return the logged-in user's information
        res.json({
            message: 'Login successful',
            user: req.session.user
        });

    } catch (error) {
        console.log(error.message);

        res.status(500).json({
            message: 'Login failed'
        });
    }
});

// Display the currently logged-in user
app.get('/api/me', (req, res) => {
    res.json({
        user: req.session.user || null
    });
});

// Logout API
app.post('/api/logout', (req, res) => {

    // Remove the user's session
    req.session.destroy(error => {
        if (error) {
            return res.status(500).json({
                message: 'Logout failed'
            });
        }

        // Remove the session cookie
        res.clearCookie('learningportal.sid');

        res.json({
            message: 'Logout successful'
        });
    });
});

// Display, search and filter educational articles
app.get('/api/articles', requireAction('browse'), async (req, res) => {
    try {
        // Get search and category values from the request
        const search = req.query.search || '';
        const categoryId = req.query.category_id || '';

        // Validate the filter values
        if (typeof search !== 'string' ||
            typeof categoryId !== 'string') {
            return res.status(400).json({
                message: 'Invalid search or category'
            });
        }

        // Main query to retrieve articles
        let sql = `
            SELECT articles.article_id,
                   articles.title,
                   articles.category_id,
                   articles.article_type_id,
                   categories.category_name,
                   article_types.type_name
            FROM articles
            JOIN categories
            ON articles.category_id = categories.category_id
            JOIN article_types
            ON articles.article_type_id = article_types.article_type_id
            WHERE 1 = 1
        `;

        const values = [];

        // Search articles by title
        if (search.trim() !== '') {
            sql += ' AND articles.title LIKE ?';
            values.push('%' + search.trim() + '%');
        }

        // Filter articles by category
        if (categoryId !== '') {

            const id = Number(categoryId);

            if (!Number.isInteger(id) || id <= 0) {
                return res.status(400).json({
                    message: 'Invalid category ID'
                });
            }

            sql += ' AND articles.category_id = ?';
            values.push(id);
        }

        // Sort articles by ID
        sql += ' ORDER BY articles.article_id';

        // Execute the query
        const [rows] = await pool.execute(sql, values);

        // Return matching articles
        res.json(rows);

    } catch (error) {
        console.log(error.message);

        res.status(500).json({
            message: 'Unable to retrieve articles'
        });
    }
});
// Delete an article - Administrator only
app.delete('/api/articles/:id', requireAction('delete'), async (req, res) => {
    try {
        // Get the article ID from the request
        const articleId = Number(req.params.id);

        // Check whether the article ID is valid
        if (!Number.isInteger(articleId) || articleId <= 0) {
            return res.status(400).json({
                message: 'Invalid article ID'
            });
        }

        // Delete the selected article
        const [result] = await pool.execute(
            'DELETE FROM articles WHERE article_id = ?',
            [articleId]
        );

        // Check whether the article exists
        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Article not found'
            });
        }

        // Display a success message
        res.json({
            message: 'Article deleted successfully'
        });

    } catch (error) {
        console.log(error.message);

        res.status(500).json({
            message: 'Unable to delete article'
        });
    }
});
// Display complete details of a selected article
app.get('/api/articles/:id', requireAction('view'), async (req, res) => {
    try {
        // Get the article ID
        const articleId = Number(req.params.id);

        // Validate the article ID
        if (!Number.isInteger(articleId) || articleId <= 0) {
            return res.status(400).json({
                message: 'Invalid article ID'
            });
        }

        // Retrieve article details
        const [rows] = await pool.execute(`
            SELECT articles.*,
                   categories.category_name,
                   article_types.type_name
            FROM articles
            JOIN categories
            ON articles.category_id = categories.category_id
            JOIN article_types
            ON articles.article_type_id = article_types.article_type_id
            WHERE articles.article_id = ?
        `, [articleId]);

        // Check whether the article exists
        if (rows.length === 0) {
            return res.status(404).json({
                message: 'Article not found'
            });
        }

        // Return the selected article
        res.json(rows[0]);

    } catch (error) {
        console.log(error.message);

        res.status(500).json({
            message: 'Unable to retrieve article details'
        });
    }
});
// Retrieve all article categories
app.get('/api/categories', requireLogin, async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT category_id, category_name
            FROM categories
            ORDER BY category_id
        `);

        res.json(rows);

    } catch (error) {
        console.log(error.message);

        res.status(500).json({
            message: 'Unable to retrieve categories'
        });
    }
});
// Retrieve all article types
app.get('/api/article-types', requireLogin, async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT article_type_id, type_name
            FROM article_types
            ORDER BY article_type_id
        `);

        res.json(rows);

    } catch (error) {
        console.log(error.message);

        res.status(500).json({
            message: 'Unable to retrieve article types'
        });
    }
});

// Validate article information before saving it
function validateArticle(body) {
    const categoryId = Number(body.category_id);
    const articleTypeId = Number(body.article_type_id);

    // Check category and article type
    if (!Number.isInteger(categoryId) || categoryId <= 0 ||
        !Number.isInteger(articleTypeId) || articleTypeId <= 0) {
        return {
            error: 'Category and article type are required'
        };
    }

    // Check required article title
    if (typeof body.title !== 'string' ||
        body.title.trim() === '' ||
        body.title.trim().length > 255) {
        return {
            error: 'A valid article title is required'
        };
    }

    // Check required article description
    if (typeof body.about !== 'string' ||
        body.about.trim() === '') {
        return {
            error: 'Article description is required'
        };
    }

    // Optional fields and their maximum lengths
    const optionalFields = {
        born: 50,
        died: 50,
        nationality: 100,
        known_for: 255,
        notable_work: 65535,
        year: 50,
        medium: 150,
        dimensions: 100,
        location: 255,
        designed_by: 150,
        developer: 150
    };

    const optionalValues = [];

    // Check each optional field
    for (const [field, maxLength] of Object.entries(optionalFields)) {
        const value = body[field];

        // Store empty optional fields as NULL
        if (value === undefined || value === null || value === '') {
            optionalValues.push(null);
        } else {
            // Check the field value and length
            if (typeof value !== 'string' || value.length > maxLength) {
                return {
                    error: 'Invalid value for ' + field
                };
            }

            optionalValues.push(value.trim() || null);
        }
    }

    // Return validated article values in SQL column order
    return {
        values: [
            categoryId,
            articleTypeId,
            body.title.trim(),
            body.about.trim(),
            ...optionalValues
        ]
    };
}

// Create an article - Tutor and Administrator only
app.post('/api/articles', requireAction('add'), async (req, res) => {
    try {
        // Validate article information
        const article = validateArticle(req.body || {});

        if (article.error) {
            return res.status(400).json({
                message: article.error
            });
        }

        // Use the logged-in user's ID as the article creator
        const createdBy = req.session.user.user_id;

        // Insert the new article using a parameterised query
        const [result] = await pool.execute(`
            INSERT INTO articles (
                category_id,
                article_type_id,
                title,
                about,
                born,
                died,
                nationality,
                known_for,
                notable_work,
                year,
                medium,
                dimensions,
                location,
                designed_by,
                developer,
                created_by
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [...article.values, createdBy]);

        // Return the newly created article ID
        res.status(201).json({
            message: 'Article created successfully',
            article_id: result.insertId
        });

    } catch (error) {
        console.log(error.message);

        // Handle invalid foreign keys
        if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(400).json({
                message: 'Invalid category, article type or user'
            });
        }

        if (error.code === 'ER_DATA_TOO_LONG') {
            return res.status(400).json({
                message: 'Article information is too long'
            });
        }

        res.status(500).json({
            message: 'Unable to create article'
        });
    }
});

// Update an article - Tutor and Administrator only
app.put('/api/articles/:id', requireAction('edit'), async (req, res) => {
    try {
        // Get the selected article ID
        const articleId = Number(req.params.id);

        // Validate article ID
        if (!Number.isInteger(articleId) || articleId <= 0) {
            return res.status(400).json({
                message: 'Invalid article ID'
            });
        }

        // Validate the updated article information
        const article = validateArticle(req.body || {});

        if (article.error) {
            return res.status(400).json({
                message: article.error
            });
        }

        // Update the article without changing its original creator
        const [result] = await pool.execute(`
            UPDATE articles
            SET category_id = ?,
                article_type_id = ?,
                title = ?,
                about = ?,
                born = ?,
                died = ?,
                nationality = ?,
                known_for = ?,
                notable_work = ?,
                year = ?,
                medium = ?,
                dimensions = ?,
                location = ?,
                designed_by = ?,
                developer = ?
            WHERE article_id = ?
        `, [...article.values, articleId]);

        // Check whether the article exists if no rows were affected
        if (result.affectedRows === 0) {
            const [rows] = await pool.execute(
                'SELECT article_id FROM articles WHERE article_id = ?',
                [articleId]
            );

            if (rows.length === 0) {
                return res.status(404).json({
                    message: 'Article not found'
                });
            }
        }

        // Return success message
        res.json({
            message: 'Article updated successfully'
        });

    } catch (error) {
        console.log(error.message);

        // Handle invalid foreign keys
        if (error.code === 'ER_NO_REFERENCED_ROW_2') {
            return res.status(400).json({
                message: 'Invalid category or article type'
            });
        }

        if (error.code === 'ER_DATA_TOO_LONG') {
            return res.status(400).json({
                message: 'Article information is too long'
            });
        }

        res.status(500).json({
            message: 'Unable to update article'
        });
    }
});

// Start the Express server
app.listen(PORT, 'localhost', () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

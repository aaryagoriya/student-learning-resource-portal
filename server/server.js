// Import required packages
import express from 'express';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

// Load settings from the .env file
dotenv.config();

// Create the Express application
const app = express();

// Set the server port
const PORT = process.env.PORT || 4000;

// Allow the server to receive JSON data
app.use(express.json());

// Create the MySQL database connection pool
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// Test the Express server
app.get('/api/health', (req, res) => {
    res.json({
        message: 'Student Learning Resource Portal API is working'
    });
});

// Test the MySQL database connection
app.get('/api/database-test', async (req, res) => {
    try {
        // Count the articles in the database
        const [rows] = await pool.query(
            'SELECT COUNT(*) AS total_articles FROM articles'
        );

        // Return the database result
        res.json({
            message: 'Database connected successfully',
            total_articles: rows[0].total_articles
        });

    } catch (error) {
        // Display the error in the server terminal
        console.log(error.message);

        // Return a simple error message
        res.status(500).json({
            message: 'Database connection failed'
        });
    }
});

// Start the Express server
app.listen(PORT, 'localhost', () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
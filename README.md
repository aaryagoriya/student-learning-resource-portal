# Student Learning Resource Portal

## Project Description

This project is developed for IT6037 Data Access and Management.

The application stores educational articles for Art, Mathematics and Technology.

Students can browse and search articles. Tutors can add and update articles. Administrators can add, update and delete articles.

## Team Seven

* Krishkumar Jogani - Team Leader and Database Developer
* Aarya Goriya - Frontend Developer
* Shaan Italiya - Security and Application Developer

## Technologies

* React.js
* HTML
* CSS
* JavaScript
* Node.js
* Express.js
* MySQL
* MySQL Workbench
* GitHub

## Project Iterations

1. **System Design** - Design approved by the client. ERD added after client feedback.
2. **Database Development** - Database, sample articles, test accounts and a restricted MySQL service account created (scripts 01 to 03).
3. **Database Queries** - Queries Q01 to Q11 written with test cases (scripts 04 to 06).
4. **Web Application Development** - In progress. The backend API is built with login, role permissions and article search, view, add, update and delete. The React frontend has not been added yet.

## Database Tables

The database is called `data_management`.

* roles
* users
* categories
* article_types
* articles

## Database Setup

1. Open MySQL Workbench and connect as your administrator (root) account.
2. Open and run the SQL files in the `Database` folder in numerical order, one at a time.
3. In `03_Create_MySQL_Service_Account.sql`, replace the password in both statements with your own password before running it. Do not commit this change.

Scripts 01 to 03 set up the database. Scripts 04 to 06 contain the Iteration 3 queries and their tests.

Test accounts (one per role): `student@example.test`, `tutor@example.test` and `admin@example.test`. Only password hashes are stored in the repository.

## Backend Setup

You need Node.js 18 or newer. Run these commands in PowerShell from the project root folder:

```
cd server
npm install
```

Open `server/.env` and set `DB_PASSWORD` to the password you chose in script 03. Set `SESSION_SECRET` to a new value generated with:

```
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Start the server from the `server` folder:

```
npm start
```

The API runs at `http://localhost:4000`. Open `http://localhost:4000/api/database-test` in your browser to check the database connection.

If the connection fails and the terminal mentions `caching_sha2_password`, log in once as the service account (`mysql -h 127.0.0.1 -u learning_portal_app -p`) and restart the server.

## Backend API

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/login` | Anyone | Log in |
| POST | `/api/logout` | Anyone | Log out |
| GET | `/api/articles` | All roles | List articles, with optional `search` and `category_id` |
| GET | `/api/articles/:id` | All roles | View one article |
| GET | `/api/categories` | Logged in | List categories |
| GET | `/api/article-types` | Logged in | List article types |
| POST | `/api/articles` | Tutor, Administrator | Add an article |
| PUT | `/api/articles/:id` | Tutor, Administrator | Update an article |
| DELETE | `/api/articles/:id` | Administrator | Delete an article |

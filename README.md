# Advanced Task Manager & Team Collaboration

**Course:** Team Project – IT  
**Student ID:** 73588  
**Project:** Advanced Task Manager

## 1. Project Overview

Advanced Task Manager is a web-based task management application built with HTML, CSS, JavaScript and Supabase.

The application allows users to create, manage, categorize and track tasks. It also provides a statistics dashboard showing task completion and category distribution.

## 2. Live Demo

- **Application:** https://daniyartolubaev.github.io/vistula-task-manager-extended/
- **Statistics:** https://daniyartolubaev.github.io/vistula-task-manager-extended/statistics.html
- **GitHub Repository:** https://github.com/DaniyarTolubaev/vistula-task-manager-extended

## 3. Technologies Used

- HTML5 – application structure
- CSS3 – responsive user interface and styling
- JavaScript – application logic and Supabase API integration
- Supabase – PostgreSQL database and REST API
- Git and GitHub – version control and source code hosting
- GitHub Pages – application deployment

## 4. Main Features

### Task Management
- Create new tasks
- Edit task titles, descriptions and categories
- Mark tasks as completed or incomplete
- Delete tasks

### Category Management
- Create new categories
- Assign categories to tasks
- Filter tasks by category

### Filtering
- Filter tasks by category
- Filter tasks by completion status
- Display all tasks

### Statistics Dashboard
- Total number of tasks
- Number of completed tasks
- Number of incomplete tasks
- Task completion percentage
- Task distribution by category
- Category completion progress bars

## 5. Database Structure

The application uses a Supabase PostgreSQL database with two main tables.

**Categories**
- `id` – primary key
- `name` – category name

**Tasks**
- `id` – primary key
- `title` – task title
- `description` – task description
- `completed` – task completion status
- `category_id` – foreign key referencing categories

Relationship: one category can contain multiple tasks.

## 6. Project Structure

```text
vistula-task-manager-extended/
├── app.js
├── config.json
├── contribution.html
├── contribution.json
├── database.sql
├── index.html
├── README.md
├── statistics.html
├── statistics.js
├── style.css
└── supabase-setup.sql
```

## 7. Setup Instructions

1. Clone the repository:

   `git clone https://github.com/DaniyarTolubaev/vistula-task-manager-extended.git`

2. Open the project folder.

3. Create a Supabase project.

4. Execute the SQL setup script to create the database tables, relationships and policies.

5. Configure `config.json` with the Supabase project URL and publishable key.

6. Start a local development server:

   `python3 -m http.server 8000`

7. Open `http://localhost:8000` in a browser.

## 8. Deployment

The application is deployed using GitHub Pages.

Publishing source:
- Branch: `main`
- Folder: `/ (root)`

The live application is available at:

https://daniyartolubaev.github.io/vistula-task-manager-extended/

## 9. Testing

The following functionality was tested:

- Creating tasks
- Editing existing tasks
- Changing task completion status
- Deleting tasks
- Creating categories
- Filtering tasks by category
- Filtering tasks by status
- Loading statistics from Supabase
- Displaying category-based statistics
- Accessing the deployed application through GitHub Pages

## 10. Security Note

This project uses a public Supabase publishable key and demo access policies for educational purposes. The database should contain only non-sensitive test data. A production application should use authenticated users and appropriately restricted Row Level Security policies.

## 11. Conclusion

The project demonstrates the development of a full web-based task management application with database integration, CRUD operations, category management, filtering, statistics and cloud deployment.

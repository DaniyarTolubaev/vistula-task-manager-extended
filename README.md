# Advanced Task Manager & Team Collaboration

**Course:** Team Project – IT  
**Student ID:** 73588  
**Project:** Advanced Task Manager

## 1. Project Overview

Advanced Task Manager is a web-based task management application developed for the Vistula University Practical Assignment – Advanced Task Manager & Team Collaboration.

The application is built using HTML, CSS, JavaScript and Supabase PostgreSQL.

It allows users to create, edit, complete, delete, categorize and filter tasks. It also provides a statistics dashboard that dynamically retrieves information from Supabase and displays task completion and category distribution.

## 2. Live Demo

- **Main Application:** https://daniyartolubaev.github.io/vistula-task-manager-extended/
- **Statistics Page:** https://daniyartolubaev.github.io/vistula-task-manager-extended/statistics.html
- **Application Information (JSON):** https://daniyartolubaev.github.io/vistula-task-manager-extended/info.json
- **GitHub Repository:** https://github.com/DaniyarTolubaev/vistula-task-manager-extended

## 3. Technologies Used

- **HTML5** – application structure.
- **CSS3** – responsive user interface and styling.
- **JavaScript** – application logic and REST API integration.
- **Supabase PostgreSQL** – relational database.
- **Supabase REST API** – communication between the application and database.
- **Git and GitHub** – version control and collaboration.
- **GitHub Pages** – application hosting and deployment.

## 4. Main Application Features

### Task Management

- Display all tasks.
- Create new tasks.
- Edit task titles and descriptions.
- Mark tasks as completed or incomplete.
- Delete tasks.
- Store task data in Supabase.

### Category Management

- Display available categories.
- Create new categories.
- Assign categories to tasks.
- Change the category of an existing task.
- Display category names next to tasks.

### Filtering

- Filter tasks by category.
- Filter tasks by completion status.
- Combine category and completion-status filters.

### Statistics Dashboard

The statistics page retrieves current data from Supabase and dynamically calculates:

- Total number of tasks.
- Number of completed tasks.
- Number of incomplete tasks.
- Percentage of completed tasks.
- Number of tasks in each category.
- Category completion progress.

The **Refresh Statistics** button retrieves the latest database information and updates the dashboard.

## 5. Database Structure

The application uses a Supabase PostgreSQL database with two relational tables: `categories` and `tasks`.

### Categories Table

| Column | Type | Description |
|---|---|---|
| id | BIGINT | Primary key, automatically generated |
| name | TEXT | Required category name |

Example categories:

- University
- Work
- Personal

### Tasks Table

| Column | Type | Description |
|---|---|---|
| id | BIGINT | Primary key, automatically generated |
| title | TEXT | Required task title |
| description | TEXT | Optional task description |
| completed | BOOLEAN | Completion status, default FALSE |
| category_id | BIGINT | Foreign key referencing categories.id |

### Database Relationship

The application uses a **one-to-many relationship**:

- One category can contain multiple tasks.
- Each task belongs to one category.
- `tasks.category_id` references `categories.id`.

This relationship is implemented using a foreign key constraint in PostgreSQL.

The database creation statements and relationship configuration are provided in `database.sql`.

## 6. REST API Testing

The application communicates with Supabase through its REST API.

The following operations are implemented:

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/rest/v1/categories?select=*` | Retrieve all categories |
| POST | `/rest/v1/categories` | Create a new category |
| GET | `/rest/v1/tasks?select=*,categories(name)` | Retrieve tasks with category names |
| GET | `/rest/v1/tasks?category_id=eq.CATEGORY_ID` | Retrieve tasks from a selected category |
| GET | `/rest/v1/tasks?completed=eq.false` | Retrieve incomplete tasks |
| PATCH | `/rest/v1/tasks?id=eq.TASK_ID` | Update task information, including its category |

`CATEGORY_ID` and `TASK_ID` are placeholders and must be replaced with actual database record IDs.

The application uses the Supabase project URL and public publishable key configured in `config.json`.

Task and category data is retrieved from and stored in Supabase PostgreSQL.

## 7. Project Structure

```text
vistula-task-manager-extended/
├── app.js
├── config.json
├── contribution.html
├── contribution.json
├── database.sql
├── index.html
├── info.json
├── README.md
├── statistics.html
├── statistics.js
├── style.css
└── supabase-setup.sql
```

### Important Files

- `index.html` – main application page.
- `app.js` – task and category management logic.
- `style.css` – application styling.
- `config.json` – public Supabase configuration.
- `database.sql` – database schema and SQL setup.
- `statistics.html` – statistics dashboard.
- `statistics.js` – dynamic statistics calculations and data retrieval.
- `info.json` – application metadata.
- `contribution.html` and `contribution.json` – team contribution information.

## 8. Application Information – info.json

The repository contains an additional JSON resource named `info.json`.

It includes the following fields:

```json
{
  "studentId": "73588",
  "applicationName": "Advanced Task Manager",
  "version": "1.0.0"
}
```

The file is publicly accessible through GitHub Pages:

https://daniyartolubaev.github.io/vistula-task-manager-extended/info.json

## 9. Setup Instructions

To run the application locally:

1. Clone the repository:

```bash
git clone https://github.com/DaniyarTolubaev/vistula-task-manager-extended.git
```

2. Open the project directory:

```bash
cd vistula-task-manager-extended
```

3. Create a Supabase project.

4. Execute the SQL statements from `database.sql` in the Supabase SQL Editor to create the tables, foreign key relationship and demonstration policies.

5. Configure `config.json` with your Supabase project URL and public publishable key.

6. Start a local development server:

```bash
python3 -m http.server 8000
```

7. Open the application:

http://localhost:8000

## 10. Deployment

The application is deployed using GitHub Pages.

**Publishing configuration:**

- Repository: `DaniyarTolubaev/vistula-task-manager-extended`
- Branch: `main`
- Folder: `/ (root)`

The application is available at:

https://daniyartolubaev.github.io/vistula-task-manager-extended/

The statistics page and `info.json` are also accessible through the same GitHub Pages deployment.

## 11. Testing

The following functionality was tested:

- Creating tasks.
- Displaying tasks.
- Editing existing tasks.
- Changing task completion status.
- Deleting tasks.
- Creating categories.
- Assigning categories to tasks.
- Changing task categories.
- Filtering tasks by category.
- Filtering tasks by completion status.
- Retrieving related category names.
- Loading statistics from Supabase.
- Refreshing statistics.
- Displaying category-based statistics.
- Accessing `info.json`.
- Accessing the deployed application through GitHub Pages.

## 12. Team Collaboration – GitHub Pull Requests

The project uses GitHub Pull Requests to demonstrate collaboration between team members.

Both contributions were submitted through separate Pull Requests and successfully merged into their respective repositories.

### Contribution 1 – REST API Documentation

**My contribution:** Additional REST API testing documentation.

Repository: `partner-task-manager-contribution`

[View merged Pull Request #1 – Add REST API testing documentation](https://github.com/DaniyarTolubaev/partner-task-manager-contribution/pull/1)

### Contribution 2 – Statistics Page

**Partner's contribution:** Statistics page implementation and updates to `statistics.js`.

Repository: `vistula-task-manager-extended`

[View merged Pull Request #1 – Update statistics.js](https://github.com/DaniyarTolubaev/vistula-task-manager-extended/pull/1)

Both Pull Requests have been merged, and the contributions are visible in the GitHub Pull Request history.

## 13. Security Note

The project uses a public Supabase publishable key and demonstration Row Level Security policies for educational purposes.

The database should contain only non-sensitive demonstration data.

A production application should use authenticated users and appropriately restricted Row Level Security policies.

Secret API keys, service role keys and database passwords must never be published in the repository.

## 14. Conclusion

The Advanced Task Manager project demonstrates the development of a web-based task management application using HTML, CSS, JavaScript, Supabase PostgreSQL and the Supabase REST API.

The project implements relational database functionality, primary and foreign keys, CRUD operations, category management, filtering, dynamic statistics, GitHub Pages deployment and collaborative development using GitHub Pull Requests.

It fulfils the main technical and collaboration requirements of the Advanced Task Manager & Team Collaboration practical assignment.

# TaskFlow

> Also available in [Italian](README.it.md)

A small personal task manager built with Spring Boot and React. Tasks are stored in memory only — no database, no persistence between restarts.

## Stack

- **Backend**: Java 17, Spring Boot 3, Maven
- **Frontend**: React 18, Vite, Tailwind CSS, React Router

## Features

- Create, read, update and delete tasks
- Filter by status and priority
- Full-text search on title and description
- Quick status change from the task list
- Dashboard with summary counts
- In-memory seed data loaded on startup

## Repository structure

```
taskflow/
├── backend/     # Spring Boot application
└── frontend/    # React + Vite application
```

## Running the project

### Backend

```bash
cd backend
./mvnw spring-boot:run
```

The API will be available at `http://localhost:8080`.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will open at `http://localhost:5173`.

> **Note**: data is stored in memory and will be lost when the backend restarts. The seed data is reloaded on each startup.

## REST API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | List all tasks (supports `status`, `priority`, `search`, `sortBy`, `direction`) |
| GET | `/api/tasks/{id}` | Get task by id |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/{id}` | Update a task |
| DELETE | `/api/tasks/{id}` | Delete a task |
| PATCH | `/api/tasks/{id}/status` | Update task status |
| GET | `/api/dashboard` | Get dashboard statistics |

## Pages

- **Dashboard** — overview cards and recent tasks
- **Task list** — filterable, sortable table with inline status change
- **Task detail** — full task view with edit and delete
- **Create / Edit** — form with validation

## Possible improvements

- Persistence with a lightweight database (SQLite, H2)
- Due date reminders or overdue indicators
- Drag-and-drop board view (kanban)
- Dark mode
- Export to CSV

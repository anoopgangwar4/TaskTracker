# TaskFlow — MERN Task Tracker

A production-ready full-stack task management application built with MongoDB, Express, React, and Node.js.

![TaskFlow Dashboard](https://via.placeholder.com/1200x630/6366f1/ffffff?text=TaskFlow+Dashboard+Screenshot)

---

## Features

- **CRUD Tasks** — Create, read, update, and delete tasks with no page refresh
- **Filtering & Search** — Search by title, filter by status and priority, sort by newest/oldest/due date
- **Statistics Dashboard** — Live counts for total, pending, in-progress, and completed tasks
- **Dark Mode** — Persisted dark/light theme toggle
- **Skeleton Loading** — Smooth skeleton placeholders while data loads
- **Toast Notifications** — User-friendly success and error toasts
- **Delete Confirmation** — Inline confirmation before destructive actions
- **Pagination** — Server-side pagination with page controls
- **Overdue Indicators** — Visual warning on tasks past their due date
- **Responsive Design** — Works on mobile, tablet, and desktop

---

## Tech Stack

### Frontend
| Tool | Purpose |
|---|---|
| React 18 | UI library |
| React Router DOM 6 | Client-side routing |
| React Hook Form | Form state and validation |
| Axios | HTTP client with interceptors |
| React Toastify | Toast notifications |
| Tailwind CSS 3 | Utility-first styling |
| Vite | Build tool and dev server |

### Backend
| Tool | Purpose |
|---|---|
| Node.js | Runtime |
| Express.js | HTTP framework |
| Mongoose | MongoDB ODM |
| express-validator | Request validation |
| Helmet | HTTP security headers |
| CORS | Cross-origin configuration |
| Morgan | HTTP request logging |
| dotenv | Environment variables |
| Nodemon | Dev auto-restart |

### Database
- **MongoDB Atlas** — Cloud-hosted MongoDB cluster

---

## Project Structure

```
task-tracker/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js              # MongoDB connection
│   │   ├── controllers/
│   │   │   └── taskController.js  # CRUD handlers + aggregation
│   │   ├── middleware/
│   │   │   ├── errorMiddleware.js # 404 + global error handler
│   │   │   └── validateRequest.js # express-validator rules
│   │   ├── models/
│   │   │   └── Task.js            # Mongoose schema
│   │   ├── routes/
│   │   │   └── taskRoutes.js      # REST route definitions
│   │   ├── app.js                 # Express app configuration
│   │   └── server.js              # Entry point
│   ├── .env
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── FilterBar.jsx
    │   │   ├── Loader.jsx         # Spinner + SkeletonCard
    │   │   ├── Modal.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── Pagination.jsx
    │   │   ├── StatsCards.jsx
    │   │   ├── TaskCard.jsx
    │   │   ├── TaskForm.jsx
    │   │   └── TaskList.jsx
    │   ├── context/
    │   │   └── TaskContext.jsx    # Global task state
    │   ├── hooks/
    │   │   └── useTasks.js        # Filter/sort state + data fetching
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   └── NotFound.jsx
    │   ├── services/
    │   │   └── taskService.js     # Axios API calls
    │   ├── utils/
    │   │   └── constants.js       # Status/priority enums + styles
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── .env
    ├── package.json
    ├── tailwind.config.js
    └── vite.config.js
```

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/tasks` | Get all tasks (supports `search`, `status`, `priority`, `sort`, `page`, `limit`) |
| `GET` | `/api/tasks/:id` | Get a single task |
| `POST` | `/api/tasks` | Create a task |
| `PUT` | `/api/tasks/:id` | Update a task |
| `DELETE` | `/api/tasks/:id` | Delete a task |
| `GET` | `/health` | Health check |

### Response shape

```json
{
  "success": true,
  "data": [...],
  "pagination": { "total": 42, "page": 1, "limit": 9, "totalPages": 5 },
  "statistics": { "total": 42, "pending": 10, "inProgress": 15, "completed": 17 }
}
```

---

## Environment Variables

### Backend — `backend/.env`

```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/tasktracker?retryWrites=true&w=majority
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

### Frontend — `frontend/.env`

```env
VITE_API_URL=http://localhost:5000/api
```

---

## Installation & Running Locally

### Prerequisites
- Node.js 18+
- A MongoDB Atlas account (free tier works)

### 1. Clone the repository

```bash
git clone https://github.com/your-username/task-tracker.git
cd task-tracker
```

### 2. Configure environment variables

```bash
# Backend
cp backend/.env.example backend/.env
# Fill in MONGO_URI with your Atlas connection string

# Frontend
cp frontend/.env.example frontend/.env
# VITE_API_URL defaults to http://localhost:5000/api
```

### 3. Start the backend

```bash
cd backend
npm install
npm run dev
# Server starts on http://localhost:5000
```

### 4. Start the frontend

```bash
cd frontend
npm install
npm run dev
# App opens on http://localhost:3000
```

---

## Deployment

### Backend → Render

1. Push code to GitHub.
2. Create a new **Web Service** on [render.com](https://render.com).
3. Set root directory to `backend`.
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables: `MONGO_URI`, `NODE_ENV=production`, `CLIENT_URL=<vercel-url>`

### Frontend → Vercel

1. Import the GitHub repo on [vercel.com](https://vercel.com).
2. Set root directory to `frontend`.
3. Framework preset: **Vite**.
4. Add environment variable: `VITE_API_URL=https://your-render-service.onrender.com/api`

### MongoDB → Atlas

1. Create a free cluster at [cloud.mongodb.com](https://cloud.mongodb.com).
2. Whitelist `0.0.0.0/0` in Network Access (or specific Render IP).
3. Copy the connection string into `MONGO_URI`.

---

## Future Improvements

- [ ] JWT authentication and per-user task isolation
- [ ] Drag-and-drop Kanban board view
- [ ] Email/push reminders for due dates
- [ ] File attachments on tasks
- [ ] Team collaboration with shared workspaces
- [ ] Activity feed / audit log
- [ ] Export tasks to CSV or PDF

---

## License

MIT

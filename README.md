# Ledger — Student Task Manager (MERN)

A full-stack MERN app for managing daily study tasks: register/login with JWT auth,
create/edit/delete tasks, mark complete/pending, search and filter, and a dashboard
with live stats. Built for the "Student Task Manager" hackathon brief.

## Stack

- **Frontend:** React (Vite), React Router, Context API, Axios, Tailwind CSS, react-hot-toast, lucide-react
- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs

## Project structure

```
student-task-manager/
  server/            Express API
    config/db.js
    controllers/      authController.js, taskController.js
    models/            User.js, Task.js
    routes/             authRoutes.js, taskRoutes.js
    middleware/     authMiddleware.js, errorMiddleware.js
    server.js
  client/             React app
    src/
      components/   Navbar, TaskCard, TaskModal, Spinner, EmptyState, StatCard, ProtectedRoute
      pages/            Login, Register, Dashboard
      context/        AuthContext.jsx
      services/       api.js (axios instance)
      hooks/           useTasks.js
```

## 1. Backend setup

```bash
cd server
npm install
cp .env.example .env
```

Edit `.env`:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/student-task-manager
JWT_SECRET=replace_this_with_a_long_random_string
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

- If you don't have MongoDB installed locally, create a free cluster at
  [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and paste its connection
  string into `MONGO_URI` instead.
- Generate a strong `JWT_SECRET`, e.g. run `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`.

Run the API:

```bash
npm run dev      # nodemon, auto-restarts on changes
# or
npm start
```

The API runs at `http://localhost:5000`. Health check: `GET /api/health`.

## 2. Frontend setup

```bash
cd client
npm install
cp .env.example .env   # VITE_API_URL=http://localhost:5000/api
npm run dev
```

The app runs at `http://localhost:5173`.

## API reference (for Postman)

| Method | Route              | Access  | Description                     |
|--------|--------------------|---------|----------------------------------|
| POST   | /api/auth/register | Public  | Register a new user             |
| POST   | /api/auth/login    | Public  | Log in, returns JWT              |
| GET    | /api/auth/me       | Private | Get current user profile        |
| GET    | /api/tasks         | Private | List tasks (supports query params below) + stats |
| POST   | /api/tasks         | Private | Create a task                   |
| GET    | /api/tasks/:id     | Private | Get a single task               |
| PUT    | /api/tasks/:id     | Private | Update a task / toggle status   |
| DELETE | /api/tasks/:id     | Private | Delete a task                   |

`GET /api/tasks` query params: `search` (title, case-insensitive), `status` (`Pending`/`Completed`), `priority` (`Low`/`Medium`/`High`).

Send the JWT on private routes as `Authorization: Bearer <token>`.

## Design notes

The UI takes an "index-card ledger" direction to fit the study/planner theme:
task cards carry a colored priority tab on the left edge (evoking a library
ledger), status badges read like due-date stamps, and typography pairs
Space Grotesk (headings) with IBM Plex Sans/Mono (body/data) for a
studious-but-modern feel — a deliberate departure from generic dashboard
templates.

## What's implemented against the brief

- ✅ Register / Login / Logout with JWT, protected dashboard route
- ✅ Password hashing (bcrypt)
- ✅ Task CRUD: add, edit, delete, mark complete/pending, view all
- ✅ Dashboard stats: total / completed / pending
- ✅ Search by title, filter by status and priority
- ✅ Responsive, mobile-friendly UI with loading spinner, empty state,
  inline error messages, and success toasts
- ⬜ Bonus features (dark mode, profile page/avatar upload, pagination,
  sorting, notes, charts) are not included — good next steps if time remains

## Suggested next steps / bonus ideas

- Add pagination or infinite scroll once task lists grow large
- Add a small charts widget (e.g. tasks completed per week) using recharts
- Add a profile page for updating name/password
- Add dark mode via a `dark` Tailwind variant + a toggle in the Navbar

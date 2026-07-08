# Project Brief: Ledger — Student Task Manager

**Developer:** Muhammad Yaseen
**Type:** Individual MERN Hackathon Project
**Stack:** MongoDB · Express.js · React.js · Node.js

---

## 1. Overview

Ledger is a full-stack MERN application that lets students manage their daily
study tasks — registering an account, logging in securely, and tracking tasks
by priority, due date, and completion status from a single dashboard.

The project was built against a 6-hour hackathon brief covering authentication,
CRUD operations, database design, and a responsive, professional UI.

## 2. Objective

Build a clean, responsive MERN application with:
- JWT-based authentication (register, login, logout, protected routes)
- Full task CRUD (create, read, update, delete, toggle status)
- A dashboard summarizing total, completed, and pending tasks
- Search by title and filter by status/priority
- A polished, mobile-friendly interface with proper loading, empty, and error states

## 3. Technology Stack

| Layer          | Technology                                                   |
|----------------|----------------------------------------------------------------|
| Frontend        | React (Vite), React Router, Context API, Axios, Tailwind CSS, react-hot-toast, lucide-react |
| Backend         | Node.js, Express.js                                            |
| Database       | MongoDB with Mongoose ODM                                       |
| Auth             | JSON Web Tokens (JWT), bcrypt password hashing                 |

## 4. Architecture

```
student-task-manager/
  server/                 Express REST API
    config/db.js            MongoDB connection
    models/                  User.js, Task.js (Mongoose schemas)
    controllers/           authController.js, taskController.js
    routes/                    authRoutes.js, taskRoutes.js
    middleware/           authMiddleware.js (JWT guard), errorMiddleware.js
    server.js                 App entry point

  client/                  React SPA
    src/
      context/AuthContext.jsx    Global auth state (Context API)
      services/api.js                Axios instance + token interceptor
      hooks/useTasks.js             Task fetching/CRUD/filter state
      components/                     Navbar, TaskCard, TaskModal, StatCard,
                                             Spinner, EmptyState, ProtectedRoute
      pages/                              Login, Register, Dashboard
```

The frontend and backend are fully decoupled and communicate over a REST API
secured with bearer tokens, so either half can be redeployed independently.

## 5. Database Design

**User**
| Field     | Type   | Notes                        |
|-----------|--------|-------------------------------|
| name      | String | required                      |
| email     | String | required, unique, validated   |
| password  | String | required, hashed with bcrypt  |

**Task**
| Field       | Type     | Notes                                  |
|-------------|----------|------------------------------------------|
| title       | String   | required, max 120 chars                 |
| description | String   | optional, max 1000 chars                |
| priority    | String   | enum: Low / Medium / High               |
| status      | String   | enum: Pending / Completed               |
| dueDate     | Date     | required                                 |
| user        | ObjectId | references User, scopes tasks per owner |

Indexes on `{ user, status }` and a text index on `{ user, title }` support the
dashboard's filtering and search without a full collection scan.

## 6. Features Implemented

**Authentication**
- ✅ Register, Login, Logout
- ✅ JWT issued on register/login, verified via middleware on protected routes
- ✅ Passwords hashed with bcrypt before storage, never returned in API responses

**Dashboard**
- ✅ Welcome message with the user's name
- ✅ Live stat cards: total tasks, completed, pending

**Task Management**
- ✅ Add, edit, delete tasks
- ✅ Mark complete / pending with a single click
- ✅ View all tasks, each showing title, description, priority, due date, and status
- ✅ Search by title (case-insensitive)
- ✅ Filter by status (Pending/Completed) and priority (High)

**UI/UX**
- ✅ Fully responsive, mobile-friendly layout
- ✅ Loading spinner during data fetches
- ✅ Empty state when no tasks match
- ✅ Inline form validation and error messages
- ✅ Success toasts for create/update/delete actions
- ✅ Distinct visual identity: task cards use a colored "priority tab" and
  due-date "stamp" styling (Space Grotesk + IBM Plex type pairing) rather than
  a generic dashboard template

## 7. Deliverables

- ✅ Full source code (`server/` + `client/`)
- ✅ `README.md` with setup, run instructions, and API reference
- ✅ Postman collection (`Student-Task-Manager.postman_collection.json`)
- ✅ Working project, runnable locally with `npm install && npm run dev` in each folder

## 8. Bonus Features Not Yet Implemented

Left as clearly-scoped next steps rather than rushed in:
- Dark mode
- Profile page / profile picture upload
- Pagination and sorting on the task list
- A notes section
- Dashboard charts (e.g. tasks completed per week)

## 9. Challenges & Decisions

- **Scoping data per user:** every task query filters by `user: req.user._id`
  at the database level (not just the UI) so one user can never read or modify
  another's tasks, even by guessing an ID.
- **Token expiry handling:** the Axios interceptor clears local storage and
  redirects to `/login` automatically on a 401, so an expired session degrades
  gracefully instead of throwing silent errors.
- **Search vs. filter combination:** the `/api/tasks` endpoint accepts `search`,
  `status`, and `priority` together, so the UI can combine "pending + high
  priority + contains 'exam'" in one request instead of filtering client-side.

## 10. What I'd Improve With More Time

- Add automated tests (Jest + Supertest for the API, React Testing Library for the UI)
- Add rate limiting on `/api/auth/login` to slow down brute-force attempts
- Move task creation/edit into a slide-over panel instead of a modal for a
  smoother mobile experience
- Add the bonus features listed above, roughly in this order: sorting →
  pagination → charts → dark mode → profile page

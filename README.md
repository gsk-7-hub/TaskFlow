# TaskFlow – Task Management Application

TaskFlow is a full-stack MERN (MongoDB, Express, React, Node.js) application for creating, reading, updating, and deleting personal tasks. It features a clean dashboard with task statistics, search and filtering, inline status updates, and a modal form for adding or editing tasks.

---

## 📋 Project Overview

- **Project Name:** TaskFlow
- **Type:** MERN Stack Task Management Application
- **Purpose:** Manage daily tasks with priorities, statuses, and due dates through a simple web interface.
- **Scope:** Full CRUD (Create, Read, Update, Delete) operations on tasks, with client-side search and filtering.

---

## ✨ Features

- **Create Task:** Add a new task with title, description, priority, status, and due date.
- **Read Tasks:** View all tasks sorted by newest first on the dashboard.
- **Update Task:** Edit task details in a modal form.
- **Delete Task:** Remove tasks with confirmation.
- **Status Toggle:** Change task status (Pending / In Progress / Completed) directly from the task card.
- **Search:** Filter tasks by title text.
- **Filter:** Filter tasks by status (All, Pending, In Progress, Completed).
- **Statistics:** Dashboard cards showing total tasks, pending, in-progress, and completed counts.
- **Responsive Design:** Sidebar collapses on mobile; layout adapts to smaller screens.
- **Form Validation:** Client-side HTML5 validation (min/max length, required fields) plus server-side Mongoose schema validation.

---

## 🛠 Technologies

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.3.1 | UI library |
| Vite | 8.4.3 | Build tool and dev server |
| Axios | 1.22.0 | HTTP client for API calls |
| Lucide React | 1.94.0 | Icon library |
| CSS3 | — | Styling |
| ESLint | 10.17.0 | Linting |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | — | Runtime |
| Express | 5.3.0 | Web framework |
| Mongoose | 9.13.6 | MongoDB object modeling |
| CORS | 2.8.6 | Cross-origin resource sharing |
| dotenv | 18.0.10 | Environment variable loading |
| Nodemon | 3.1.14 | Development auto-restart |

---

## 🏗 Architecture

```
TaskFlow/
├── client/                 # React frontend (Vite)
│   ├── index.html          # Entry HTML
│   ├── vite.config.js      # Vite configuration
│   ├── eslint.config.js    # ESLint configuration
│   ├── package.json        # Frontend dependencies
│   ├── public/             # Static assets
│   │   ├── favicon.svg
│   │   └── icons.svg
│   └── src/
│       ├── main.jsx        # React entry point
│       ├── App.jsx         # Main application component
│       ├── App.css         # Application styles
│       ├── index.css       # Global styles
│       ├── services/
│       │   └── api.js      # Axios API client
│       └── assets/         # Images and icons
│           ├── hero.png
│           ├── react.svg
│           └── vite.svg
└── server/                 # Node.js/Express backend
    ├── server.js           # Express app entry point
    ├── package.json        # Backend dependencies
    ├── .env.example        # Sample environment variables
    ├── config/
    │   └── db.js           # MongoDB connection
    ├── controllers/
    │   └── taskControllers.js  # CRUD logic
    ├── models/
    │   └── Task.js         # Mongoose task schema
    ├── middleware/         # (empty — reserved for future middleware)
    └── routes/
        └── taskRoutes.js   # Task API route definitions
```

### Data Flow

1. **Frontend → Backend:** React components call Axios (`api.js`) with `baseURL: http://localhost:5000/api`.
2. **Backend Routes:** Express routes in `taskRoutes.js` map HTTP methods to controller functions.
3. **Backend Controllers:** `taskControllers.js` handles business logic and interacts with the Mongoose `Task` model.
4. **Database:** Mongoose models map to MongoDB collections. The `Task` schema enforces field types, required fields, enums, and length limits.

---

## ⚙️ Setup Instructions

### Prerequisites

- **Node.js** (v16 or higher recommended)
- **npm** (comes with Node.js)
- **MongoDB** (local installation or MongoDB Atlas cluster)

### 1. Clone the Repository

```bash
git clone https://github.com/gsk-7-hub/TaskFlow.git
cd TaskFlow
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server/` directory:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
```

- Replace `MONGO_URI` with your MongoDB connection string if using MongoDB Atlas or a different local instance.

Start the backend:

```bash
npm run dev     # Development (auto-restart with nodemon)
# or
npm start       # Production
```

The server will run on `http://localhost:5000`.

### 3. Frontend Setup

Open a new terminal:

```bash
cd client
npm install
npm run dev     # Starts Vite dev server on http://localhost:5173
```

### 4. Verify the Application

1. Open `http://localhost:5173` in your browser.
2. The frontend will call `http://localhost:5000/api/tasks` to load tasks.
3. Create, edit, delete, and filter tasks to verify functionality.

---

## 🔧 Environment Configuration

### Backend (`server/.env`)

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `5000` | Port the Express server listens on |
| `MONGO_URI` | Required | MongoDB connection string |

Example:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
```

### Frontend (`client/src/services/api.js`)

The API base URL is configured in `client/src/services/api.js`:

```javascript
baseURL: "http://localhost:5000/api"
```

If your backend runs on a different port or host, update this value accordingly.

---

## 📡 API Endpoints

All endpoints are prefixed with `/api/tasks`.

| Method | Endpoint | Description | Request Body | Success Response |
|--------|----------|-------------|--------------|------------------|
| `GET` | `/` | Home / health check | — | `{ success: true, message: "TaskFlow API is running!" }` |
| `GET` | `/tasks` | Get all tasks (newest first) | — | `{ success: true, count: N, data: [Task] }` |
| `POST` | `/tasks` | Create a new task | `{ title, description, priority, status, dueDate }` | `{ success: true, message, data: Task }` |
| `PUT` | `/tasks/:id` | Update a task (full or partial) | Any subset of task fields | `{ success: true, message, data: Task }` |
| `DELETE` | `/tasks/:id` | Delete a task | — | `{ success: true, message }` |

### Task Schema

| Field | Type | Required | Default | Constraints |
|-------|------|----------|---------|-------------|
| `title` | String | Yes | — | Min 3 chars, Max 100 chars, trimmed |
| `description` | String | No | `""` | Max 500 chars, trimmed |
| `priority` | String | No | `"Medium"` | Enum: `Low`, `Medium`, `High` |
| `status` | String | No | `"Pending"` | Enum: `Pending`, `In Progress`, `Completed` |
| `dueDate` | Date | No | `null` | ISO date string |
| `createdAt` | Date | — | Auto | Managed by Mongoose timestamps |
| `updatedAt` | Date | — | Auto | Managed by Mongoose timestamps |

### Example Task Object

```json
{
  "_id": "64a1b2c3d4e5f6a7b8c9d0e1",
  "title": "Complete project report",
  "description": "Finish the quarterly report and submit to manager",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2024-02-15T00:00:00.000Z",
  "createdAt": "2024-01-10T10:00:00.000Z",
  "updatedAt": "2024-01-10T10:00:00.000Z"
}
```
---

## 📷 Screenshots

### 1. TaskFlow Dashboard
Overview displaying task statistics, task list, priorities, and statuses.

![TaskFlow Dashboard](screenshots/dashboard.png)

### 2. Add Task Modal
Form for creating a new task with title, description, priority, status, and due date.

![Add Task Form](screenshots/add-task.png)

### 3. Search and Filter Tasks
Demonstration of searching and filtering tasks.

![Search and Filter](screenshots/search-filter.png)

---

## 🔄 Frontend–Backend Integration

### API Client (`client/src/services/api.js`)

```javascript
import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api",
    headers: {
        "Content-Type": "application/json"
    }
});

export default API;
```

### Key Integration Points

1. **Fetch Tasks:** `API.get("/tasks")` → populates the task list on dashboard load.
2. **Create Task:** `API.post("/tasks", taskData)` → sends new task data; refreshes list on success.
3. **Update Task:** `API.put("/tasks/:id", taskData)` → sends full task object for edits; sends `{ status }` only for status changes.
4. **Delete Task:** `API.delete("/tasks/:id")` → removes task after user confirmation; refreshes list.

### Error Handling

- **Backend:** Every controller wraps logic in `try/catch` and returns appropriate HTTP status codes (400 for validation errors, 404 for missing tasks, 500 for server errors).
- **Frontend:** Catches Axios errors and displays `err.response?.data?.message` or a user-friendly fallback message.

---

## 📁 File Reference

### Backend Files

| File | Purpose |
|------|---------|
| `server.js` | Express app entry point; configures CORS, JSON middleware, routes, and server startup |
| `config/db.js` | Mongoose connection to MongoDB using `MONGO_URI` |
| `models/Task.js` | Mongoose schema and model for tasks |
| `controllers/taskControllers.js` | CRUD controller functions (create, read, update, delete) |
| `routes/taskRoutes.js` | Express route definitions mapped to controllers |

### Frontend Files

| File | Purpose |
|------|---------|
| `src/main.jsx` | React application entry point |
| `src/App.jsx` | Main component with all UI state, API calls, and rendering |
| `src/App.css` | Component styles |
| `src/index.css` | Global styles and font import |
| `src/services/api.js` | Axios instance configured with base URL |

---

## 🧪 Testing Checklist

Before submission, verify the following:

- [ ] Server starts successfully and logs "MongoDB connected successfully!"
- [ ] Frontend loads and displays the dashboard
- [ ] Creating a task adds it to the list
- [ ] Editing a task updates its details
- [ ] Changing status from the dropdown preserves title, description, priority, and due date
- [ ] Deleting a task removes it from the list
- [ ] Search filters tasks by title
- [ ] Status filter shows only matching tasks
- [ ] Statistics cards show correct counts
- [ ] Error messages display when backend is unreachable

---

## 📖 CodeZero Usage Documentation

This project was developed and analyzed using **CodeZero** (also referred to as `code0`), an AI-powered coding agent integrated into Visual Studio Code.

### What CodeZero Helped With

1. **Project Architecture Analysis:** CodeZero inspected the full repository structure, reading all frontend and backend source files to understand the MERN stack implementation.
2. **CRUD Verification:** CodeZero traced every API route from frontend Axios calls through Express routes, Mongoose controllers, and back to the database to confirm Create, Read, Update, and Delete operations work correctly.
3. **Bug Identification:** CodeZero checked for genuine bugs in status preservation, due-date handling, validation, and API communication — confirming the existing code is functionally correct.
4. **Documentation Generation:** CodeZero assisted in preparing this README.md for project submission.

### How to Use CodeZero for Your Own Projects

1. Open your project in VS Code with the CodeZero extension installed.
2. Ask CodeZero to analyze your codebase: "Analyze my project architecture and identify bugs."
3. Request specific verifications: "Verify that CRUD operations work correctly."
4. Ask for documentation: "Create a README.md with setup instructions and API documentation."
5. CodeZero reads files, searches code, traces function calls, and provides plain-language explanations — without modifying files unless you approve changes.

### CodeZero Capabilities Used in This Project

- `read_file` — Read all source files to understand the codebase
- `search` / `code0__search_code` — Search for patterns and symbols across files
- `git_status` / `git_log` — Check repository state and recent changes
- `list_dir` / `glob` — Explore project structure

---

## 🙏 Acknowledgments

- **React** — UI library
- **Vite** — Fast build tool and dev server
- **Express** — Node.js web framework
- **MongoDB / Mongoose** — Database and ODM
- **Lucide React** — Icon library
- **Axios** — HTTP client

---

## 📄 License

ISC

---
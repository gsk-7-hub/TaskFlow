
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  ListTodo,
  CheckCircle,
  Clock,
  Plus,
  Search,
  Trash2,
  Pencil,
  X
} from "lucide-react";

import API from "./services/api";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const emptyForm = {
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    dueDate: ""
  };

  const [form, setForm] = useState(emptyForm);

  // Fetch tasks from backend
  const fetchTasks = async () => {
    try {
      setError("");
      const response = await API.get("/tasks");
      setTasks(response.data.data);
    } catch (err) {
      setError("Unable to load tasks. Please check your backend server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add or update task
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setError("");

      const taskData = {
        ...form,
        dueDate: form.dueDate || null
      };

      if (editingId) {
        await API.put(`/tasks/${editingId}`, taskData);
      } else {
        await API.post("/tasks", taskData);
      }

      setForm(emptyForm);
      setShowForm(false);
      setEditingId(null);
      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save task."
      );
    }
  };

  // Edit task
  const handleEdit = (task) => {
    setEditingId(task._id);
    setForm({
      title: task.title,
      description: task.description || "",
      priority: task.priority,
      status: task.status,
      dueDate: task.dueDate
        ? task.dueDate.substring(0, 10)
        : ""
    });
    setShowForm(true);
  };

  // Delete task
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      setError("");
      await API.delete(`/tasks/${id}`);
      await fetchTasks();
    } catch (err) {
      setError("Unable to delete task.");
    }
  };

  // Update task status
  const handleStatusChange = async (task, status) => {
    try {
      setError("");
      await API.put(`/tasks/${task._id}`, { status });
      await fetchTasks();
    } catch (err) {
      setError("Unable to update task status.");
    }
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || task.status === filter;

    return matchesSearch && matchesFilter;
  });

  const completed = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pending = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgress = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <CheckCircle size={23} />
          </div>
          <h2>TaskFlow</h2>
        </div>

        <p className="menu-label">MENU</p>

        <div className="menu-item active">
          <LayoutDashboard size={19} />
          Dashboard
        </div>

        <div className="menu-item">
          <ListTodo size={19} />
          My Tasks
        </div>

        <div className="sidebar-footer">
          <p>Stay organized.</p>
          <p>Get things done.</p>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>Dashboard</h1>
            <p>Manage your tasks and stay productive.</p>
          </div>

          <button
            className="add-button"
            onClick={() => {
              setForm(emptyForm);
              setEditingId(null);
              setShowForm(true);
            }}
          >
            <Plus size={19} />
            Add New Task
          </button>
        </header>

        {error && <div className="error-message">{error}</div>}

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon blue">
              <ListTodo />
            </div>
            <p>Total Tasks</p>
            <h2>{tasks.length}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <Clock />
            </div>
            <p>Pending</p>
            <h2>{pending}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon purple">
              <Clock />
            </div>
            <p>In Progress</p>
            <h2>{inProgress}</h2>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <CheckCircle />
            </div>
            <p>Completed</p>
            <h2>{completed}</h2>
          </div>
        </section>

        <section className="tasks-section">
          <div className="section-heading">
            <div>
              <h2>My Tasks</h2>
              <p>View and manage your daily activities.</p>
            </div>
          </div>

          <div className="task-controls">
            <div className="search-box">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Tasks</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          {loading ? (
            <p className="empty-message">Loading tasks...</p>
          ) : filteredTasks.length === 0 ? (
            <div className="empty-message">
              <ListTodo size={40} />
              <h3>No tasks found</h3>
              <p>Add a task or change your search/filter.</p>
            </div>
          ) : (
            <div className="task-list">
              {filteredTasks.map((task) => (
                <div className="task-card" key={task._id}>
                  <div className="task-info">
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>

                    <div className="task-meta">
                      <span className={`priority ${task.priority.toLowerCase()}`}>
                        {task.priority} Priority
                      </span>

                      <span className={`status ${task.status.toLowerCase().replace(" ", "-")}`}>
                        {task.status}
                      </span>

                      {task.dueDate && (
                        <span className="due-date">
                          Due: {new Date(task.dueDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="task-actions">
                    <select
                      aria-label={`Status for ${task.title}`}
                      value={task.status}
                      onChange={(e) =>
                        handleStatusChange(task, e.target.value)
                      }
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>

                    <button
                      className="icon-button edit"
                      onClick={() => handleEdit(task)}
                      aria-label="Edit task"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      className="icon-button delete"
                      onClick={() => handleDelete(task._id)}
                      aria-label="Delete task"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {showForm && (
        <div className="modal-overlay">
          <div className="task-modal">
            <div className="modal-heading">
              <h2>{editingId ? "Edit Task" : "Add New Task"}</h2>
              <button
                className="icon-button"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                  setForm(emptyForm);
                }}
                aria-label="Close form"
              >
                <X />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Task Title *</label>
              <input
                type="text"
                placeholder="Enter task title"
                minLength="3"
                maxLength="100"
                required
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
              />

              <label>Description</label>
              <textarea
                placeholder="Enter task description"
                maxLength="500"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />

              <div className="form-row">
                <div>
                  <label>Priority</label>
                  <select
                    value={form.priority}
                    onChange={(e) =>
                      setForm({ ...form, priority: e.target.value })
                    }
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>

                <div>
                  <label>Status</label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value })
                    }
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                </div>
              </div>

              <label>Due Date</label>
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) =>
                  setForm({ ...form, dueDate: e.target.value })
                }
              />

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                    setForm(emptyForm);
                  }}
                >
                  Cancel
                </button>

                <button type="submit" className="add-button">
                  {editingId ? "Update Task" : "Create Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

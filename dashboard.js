import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import TaskForm from "./taskform";

function Dashboard() {
  const [ts, setTs] = useState([]);
  const [fl, setFl] = useState("All");
  const [sr, setSr] = useState("");
  const [so, setSo] = useState("Newest");
  const [et, setEt] = useState(null);
  const nav = useNavigate();
  const u = JSON.parse(localStorage.getItem("user"));

  const ft = async () => {
    try {
      const r = await axios.get(`http://localhost:5000/tasks/${u.id}`);
      setTs(r.data);
    } catch {
      alert("Failed to fetch tasks");
    }
  };

  useEffect(() => {
    if (!u) {
      nav("/");
    } else {
      ft();
    }
  }, []);

  const del = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/tasks/${id}`);
      ft();
    } catch {
      alert("Delete failed");
    }
  };

  const done = async (x) => {
    try {
      await axios.put(`http://localhost:5000/tasks/${x.id}`, {
        title: x.title,
        description: x.description,
        status: "Completed",
        due_date: x.due_date,
        priority: x.priority,
        category: x.category
      });
      ft();
    } catch {
      alert("Update failed");
    }
  };

  const dc = async () => {
    try {
      await axios.delete(`http://localhost:5000/tasks/completed/${u.id}`);
      ft();
    } catch {
      alert("Delete completed failed");
    }
  };

  const lo = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    nav("/");
  };

  const total = ts.length;
  const pending = ts.filter((x) => x.status === "Pending").length;
  const completed = ts.filter((x) => x.status === "Completed").length;

  const ds = useMemo(() => {
    let a = [...ts];

    if (fl !== "All") {
      a = a.filter((x) => {
        if (fl === "Pending" || fl === "Completed") return x.status === fl;
        if (fl === "High" || fl === "Medium" || fl === "Low") return x.priority === fl;
        if (fl === "Personal" || fl === "Work" || fl === "Study" || fl === "General") return x.category === fl;
        return true;
      });
    }

    if (sr.trim()) {
      const q = sr.toLowerCase();
      a = a.filter(
        (x) =>
          x.title.toLowerCase().includes(q) ||
          (x.description || "").toLowerCase().includes(q) ||
          (x.category || "").toLowerCase().includes(q) ||
          (x.priority || "").toLowerCase().includes(q)
      );
    }

    if (so === "Newest") {
      a.sort((a, b) => b.id - a.id);
    } else if (so === "Oldest") {
      a.sort((a, b) => a.id - b.id);
    } else if (so === "Due Date") {
      a.sort((a, b) => {
        const da = a.due_date ? new Date(a.due_date).getTime() : Infinity;
        const db = b.due_date ? new Date(b.due_date).getTime() : Infinity;
        return da - db;
      });
    } else if (so === "Priority") {
      const m = { High: 1, Medium: 2, Low: 3 };
      a.sort((a, b) => m[a.priority] - m[b.priority]);
    }

    return a;
  }, [ts, fl, sr, so]);

  if (!u) return null;

  return (
    <div className="dash-page">
      <div className="dash-box">
        <div className="top-bar">
          <h2>Welcome, {u.name}</h2>
          <button className="logout-btn" onClick={lo}>Logout</button>
        </div>

        <div className="stats-box">
          <div className="stat-card">
            <h4>Total</h4>
            <p>{total}</p>
          </div>
          <div className="stat-card">
            <h4>Pending</h4>
            <p>{pending}</p>
          </div>
          <div className="stat-card">
            <h4>Completed</h4>
            <p>{completed}</p>
          </div>
        </div>

        <TaskForm
          userId={u.id}
          refreshTasks={ft}
          editTask={et}
          clearEdit={() => setEt(null)}
        />

        <div className="controls">
          <input
            type="text"
            placeholder="Search tasks"
            value={sr}
            onChange={(x) => setSr(x.target.value)}
          />

          <select value={fl} onChange={(x) => setFl(x.target.value)}>
            <option value="All">All</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
            <option value="Personal">Personal</option>
            <option value="Work">Work</option>
            <option value="Study">Study</option>
            <option value="General">General</option>
          </select>

          <select value={so} onChange={(x) => setSo(x.target.value)}>
            <option value="Newest">Newest</option>
            <option value="Oldest">Oldest</option>
            <option value="Due Date">Due Date</option>
            <option value="Priority">Priority</option>
          </select>

          <button className="delete-completed-btn" onClick={dc}>
            Delete Completed
          </button>
        </div>

        <h3>Your Tasks</h3>

        {ds.length === 0 ? (
          <p>No tasks found</p>
        ) : (
          ds.map((x) => (
            <div className="task-card" key={x.id}>
              <h4>{x.title}</h4>
              <p>{x.description}</p>
              <p><b>Status:</b> {x.status}</p>
              <p><b>Priority:</b> {x.priority}</p>
              <p><b>Category:</b> {x.category}</p>
              <p><b>Due Date:</b> {x.due_date ? x.due_date.slice(0, 10) : "No due date"}</p>

              <div className="btn-row">
                {x.status !== "Completed" && (
                  <button onClick={() => done(x)}>Complete</button>
                )}
                <button onClick={() => setEt(x)}>Edit</button>
                <button onClick={() => del(x.id)}>Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;
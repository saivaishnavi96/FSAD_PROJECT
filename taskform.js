import { useState } from "react";
import axios from "axios";

function TaskForm({ userId, refreshTasks, editTask, clearEdit }) {
  const [t, setT] = useState(editTask ? editTask.title : "");
  const [d, setD] = useState(editTask ? editTask.description : "");
  const [dd, setDd] = useState(editTask ? (editTask.due_date ? editTask.due_date.slice(0, 10) : "") : "");
  const [p, setP] = useState(editTask ? editTask.priority : "Medium");
  const [c, setC] = useState(editTask ? editTask.category : "General");

  const reset = () => {
    setT("");
    setD("");
    setDd("");
    setP("Medium");
    setC("General");
  };

  const ad = async () => {
    if (!t) {
      alert("Enter task title");
      return;
    }

    try {
      if (editTask) {
        await axios.put(`http://localhost:5000/tasks/${editTask.id}`, {
          title: t,
          description: d,
          status: editTask.status,
          due_date: dd || null,
          priority: p,
          category: c
        });
        clearEdit();
      } else {
        await axios.post("http://localhost:5000/tasks", {
          title: t,
          description: d,
          status: "Pending",
          user_id: userId,
          due_date: dd || null,
          priority: p,
          category: c
        });
      }

      reset();
      refreshTasks();
    } catch {
      alert("Failed to save task");
    }
  };

  return (
    <div className="task-form">
      <h3>{editTask ? "Edit Task" : "Add Task"}</h3>

      <input
        type="text"
        placeholder="Task title"
        value={t}
        onChange={(x) => setT(x.target.value)}
      />

      <textarea
        placeholder="Task description"
        value={d}
        onChange={(x) => setD(x.target.value)}
      />

      <input
        type="date"
        value={dd}
        onChange={(x) => setDd(x.target.value)}
      />

      <select value={p} onChange={(x) => setP(x.target.value)}>
        <option value="Low">Low Priority</option>
        <option value="Medium">Medium Priority</option>
        <option value="High">High Priority</option>
      </select>

      <select value={c} onChange={(x) => setC(x.target.value)}>
        <option value="General">General</option>
        <option value="Personal">Personal</option>
        <option value="Work">Work</option>
        <option value="Study">Study</option>
      </select>

      <button onClick={ad}>{editTask ? "Update Task" : "Add Task"}</button>

      {editTask && (
        <button className="cancel-btn" onClick={clearEdit}>Cancel Edit</button>
      )}
    </div>
  );
}

export default TaskForm;
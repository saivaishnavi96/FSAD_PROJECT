const express = require("express");
const db = require("../db");

const router = express.Router();

router.get("/:userId", (req, res) => {
  db.query(
    "SELECT * FROM tasks WHERE user_id = ? ORDER BY id DESC",
    [req.params.userId],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: "Failed to fetch tasks", error: err });
      }
      res.json(result);
    }
  );
});

router.post("/", (req, res) => {
  const { title, description, status, user_id, due_date, priority, category } = req.body;

  db.query(
    "INSERT INTO tasks (title, description, status, user_id, due_date, priority, category) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [title, description, status, user_id, due_date, priority, category],
    (err) => {
      if (err) {
        return res.status(500).json({ message: "Failed to create task", error: err });
      }
      res.json({ message: "Task created successfully" });
    }
  );
});

router.put("/:id", (req, res) => {
  const { title, description, status, due_date, priority, category } = req.body;

  db.query(
    "UPDATE tasks SET title = ?, description = ?, status = ?, due_date = ?, priority = ?, category = ? WHERE id = ?",
    [title, description, status, due_date, priority, category, req.params.id],
    (err) => {
      if (err) {
        return res.status(500).json({ message: "Failed to update task", error: err });
      }
      res.json({ message: "Task updated successfully" });
    }
  );
});

router.delete("/:id", (req, res) => {
  db.query("DELETE FROM tasks WHERE id = ?", [req.params.id], (err) => {
    if (err) {
      return res.status(500).json({ message: "Failed to delete task", error: err });
    }
    res.json({ message: "Task deleted successfully" });
  });
});

router.delete("/completed/:userId", (req, res) => {
  db.query(
    "DELETE FROM tasks WHERE user_id = ? AND status = 'Completed'",
    [req.params.userId],
    (err) => {
      if (err) {
        return res.status(500).json({ message: "Failed to delete completed tasks", error: err });
      }
      res.json({ message: "Completed tasks deleted successfully" });
    }
  );
});

module.exports = router;
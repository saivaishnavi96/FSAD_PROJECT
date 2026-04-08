const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../db");

const router = express.Router();

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  const hp = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, email, hp],
    (err) => {
      if (err) {
        return res.status(500).json({ message: "Registration failed", error: err });
      }
      res.json({ message: "User registered successfully" });
    }
  );
});

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email = ?", [email], async (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Login failed", error: err });
    }

    if (result.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const u = result[0];
    const ok = await bcrypt.compare(password, u.password);

    if (!ok) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const tk = jwt.sign({ id: u.id }, "secretkey", { expiresIn: "1d" });

    res.json({
      token: tk,
      user: {
        id: u.id,
        name: u.name,
        email: u.email
      }
    });
  });
});

module.exports = router;
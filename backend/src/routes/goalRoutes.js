import express from "express";
import db from "../config/db.js"; // ✅ fixed import path

const router = express.Router();

// ----- Get all goals -----
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM goals ORDER BY created_at DESC"
    );
    res.json(rows);
  } catch (err) {
    console.error("Error fetching goals:", err);
    res.status(500).json({ error: "Failed to fetch goals" });
  }
});

// ----- Create a new goal -----
router.post("/", async (req, res) => {
  try {
    const {
      name,
      target_date,
      progress,
      total_subtasks,
      completed_subtasks,
      completed,
    } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Goal name is required" });
    }

    const [result] = await db.query(
      `INSERT INTO goals 
       (name, target_date, progress, total_subtasks, completed_subtasks, completed) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        name,
        target_date || null,
        progress || 0,
        total_subtasks || 0,
        completed_subtasks || 0,
        completed || false,
      ]
    );

    const [newGoal] = await db.query("SELECT * FROM goals WHERE id = ?", [
      result.insertId,
    ]);
    res.status(201).json(newGoal[0]);
  } catch (err) {
    console.error("Error adding goal:", err);
    res.status(500).json({ error: "Failed to add goal" });
  }
});

// ----- Delete a goal -----
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await db.query("DELETE FROM goals WHERE id = ?", [id]);
    res.json({ message: "Goal deleted" });
  } catch (err) {
    console.error("Error deleting goal:", err);
    res.status(500).json({ error: "Failed to delete goal" });
  }
});

export default router;

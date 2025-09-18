import express from "express";
import {
  getAllHabits,
  createHabit,
  updateHabit,
  deleteHabit,
} from "../models/Habit.js";

const router = express.Router();

// GET all habits
router.get("/", async (req, res) => {
  try {
    const [rows] = await getAllHabits();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE habit
router.post("/", async (req, res) => {
  try {
    const { name, streak, last_completed, target_frequency } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Habit name is required" });
    }

    const [result] = await createHabit({
      name,
      streak,
      last_completed,
      target_frequency,
    });

    res.status(201).json({
      id: result.insertId,
      name,
      streak: streak || 0,
      last_completed: last_completed || null,
      target_frequency: target_frequency || 1,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE habit
router.put("/:id", async (req, res) => {
  try {
    const { name, streak, last_completed, target_frequency } = req.body;

    await updateHabit(req.params.id, {
      name,
      streak,
      last_completed,
      target_frequency,
    });

    res.json({ message: "Habit updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE habit
router.delete("/:id", async (req, res) => {
  try {
    await deleteHabit(req.params.id);
    res.json({ message: "Habit deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

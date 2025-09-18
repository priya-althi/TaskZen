import express from "express";
import {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../models/Task.js";

const router = express.Router();

// GET all tasks
router.get("/", async (req, res) => {
  try {
    const [rows] = await getAllTasks();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE task
router.post("/", async (req, res) => {
  try {
    const { title, category, priority, due_date, status, repeat_interval } =
      req.body;

    if (!title) {
      return res.status(400).json({ error: "Title is required" });
    }

    const [result] = await createTask({
      title,
      category,
      priority,
      due_date,
      status,
      repeat_interval,
    });

    res.status(201).json({
      id: result.insertId,
      title,
      category,
      priority,
      due_date,
      status,
      repeat_interval,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE task
router.put("/:id", async (req, res) => {
  try {
    const { title, category, priority, due_date, status, repeat_interval } =
      req.body;

    await updateTask(req.params.id, {
      title,
      category,
      priority,
      due_date,
      status,
      repeat_interval,
    });

    res.json({ message: "Task updated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE task
router.delete("/:id", async (req, res) => {
  try {
    await deleteTask(req.params.id);
    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

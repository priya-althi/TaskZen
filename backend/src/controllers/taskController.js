import * as Task from "../models/Task.js";

export const getTasks = async (req, res) => {
  try {
    const [rows] = await Task.getAllTasks();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const addTask = async (req, res) => {
  try {
    await Task.createTask(req.body);
    res.json({ message: "Task added successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const editTask = async (req, res) => {
  try {
    await Task.updateTask(req.params.id, req.body);
    res.json({ message: "Task updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const removeTask = async (req, res) => {
  try {
    await Task.deleteTask(req.params.id);
    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

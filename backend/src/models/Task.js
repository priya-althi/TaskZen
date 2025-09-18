import db from "../config/db.js";

// Get all tasks
export const getAllTasks = () => {
  return db.query("SELECT * FROM tasks ORDER BY created_at DESC");
};

// Create a new task
export const createTask = (task) => {
  return db.query(
    "INSERT INTO tasks (title, category, priority, due_date, repeat_interval) VALUES (?, ?, ?, ?, ?)",
    [
      task.title,
      task.category,
      task.priority,
      task.due_date,
      task.repeat_interval
    ]
  );
};

// Update a task
export const updateTask = (id, task) => {
  return db.query(
    "UPDATE tasks SET title=?, category=?, priority=?, due_date=?, status=?, repeat_interval=? WHERE id=?",
    [
      task.title,
      task.category,
      task.priority,
      task.due_date,
      task.status,
      task.repeat_interval,
      id
    ]
  );
};

// Delete a task
export const deleteTask = (id) => {
  return db.query("DELETE FROM tasks WHERE id=?", [id]);
};
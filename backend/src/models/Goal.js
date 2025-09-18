import db from "../config/db.js";

// ✅ Get all goals (newest first)
export const getAllGoals = () => {
  return db.query("SELECT * FROM goals ORDER BY created_at DESC");
};

// ✅ Create a new goal
export const createGoal = ({
  name,
  target_date,
  progress = 0,
  total_subtasks = 0,
  completed_subtasks = 0,
  completed = false
}) => {
  return db.query(
    `INSERT INTO goals 
      (name, target_date, progress, total_subtasks, completed_subtasks, completed) 
     VALUES (?, ?, ?, ?, ?, ?)`,
    [name, target_date, progress, total_subtasks, completed_subtasks, completed]
  );
};

// ✅ Update an existing goal
export const updateGoal = (
  id,
  { name, target_date, progress, total_subtasks, completed_subtasks, completed }
) => {
  return db.query(
    `UPDATE goals 
     SET name = ?, target_date = ?, progress = ?, total_subtasks = ?, completed_subtasks = ?, completed = ? 
     WHERE id = ?`,
    [name, target_date, progress, total_subtasks, completed_subtasks, completed, id]
  );
};

// ✅ Delete a goal
export const deleteGoal = (id) => {
  return db.query("DELETE FROM goals WHERE id = ?", [id]);
};
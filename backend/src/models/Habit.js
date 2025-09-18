import db from "../config/db.js";

// Get all habits
export const getAllHabits = () => {
  return db.query("SELECT * FROM habits ORDER BY created_at DESC");
};

// Create a new habit
export const createHabit = (habit) => {
  return db.query(
    "INSERT INTO habits (name, streak, last_completed, target_frequency) VALUES (?, ?, ?, ?)",
    [
      habit.name,
      habit.streak || 0, // default streak to 0 if not given
      habit.last_completed || null, // allow null if not completed yet
      habit.target_frequency || 1, // default to 1 if not provided
    ]
  );
};

// Update a habit
export const updateHabit = (id, habit) => {
  return db.query(
    "UPDATE habits SET name=?, streak=?, last_completed=?, target_frequency=? WHERE id=?",
    [habit.name, habit.streak, habit.last_completed, habit.target_frequency, id]
  );
};

// Delete a habit
export const deleteHabit = (id) => {
  return db.query("DELETE FROM habits WHERE id=?", [id]);
};
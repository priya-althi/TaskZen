// frontend/src/api.js

// Change this if you deploy
const API_URL = "http://localhost:5000/api";

// ------------------ TASKS ------------------
export const getTasks = async () => {
  const res = await fetch(`${API_URL}/tasks`);
  if (!res.ok) throw new Error("Failed to fetch tasks");
  return res.json();
};

export const createTask = async (task) => {
  const res = await fetch(`${API_URL}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });
  if (!res.ok) throw new Error("Failed to create task");
  return res.json();
};

export const deleteTask = async (id) => {
  const res = await fetch(`${API_URL}/tasks/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete task");
  return res.json();
};

// ------------------ HABITS ------------------
export const getHabits = async () => {
  const res = await fetch(`${API_URL}/habits`);
  if (!res.ok) throw new Error("Failed to fetch habits");
  return res.json();
};

export const createHabit = async (habit) => {
  const res = await fetch(`${API_URL}/habits`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(habit),
  });
  if (!res.ok) throw new Error("Failed to create habit");
  return res.json();
};

export const deleteHabit = async (id) => {
  const res = await fetch(`${API_URL}/habits/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete habit");
  return res.json();
};

// ------------------ GOALS ------------------
export const getGoals = async () => {
  const res = await fetch(`${API_URL}/goals`);
  if (!res.ok) throw new Error("Failed to fetch goals");
  return res.json();
};

export const createGoal = async (goal) => {
  const res = await fetch(`${API_URL}/goals`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: goal.name,
      target_date: goal.target_date || new Date().toISOString().split("T")[0], // default today
      total_subtasks: goal.total_subtasks || goal.target || 1, // if using target as total
      completed_subtasks: goal.completed_subtasks || 0,
      completed: false
    }),
  });
  if (!res.ok) throw new Error("Failed to create goal");
  return res.json();
};


export const updateGoal = async (id, goal) => {
  const res = await fetch(`${API_URL}/goals/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(goal),
  });
  if (!res.ok) throw new Error("Failed to update goal");
  return res.json();
};

export const deleteGoal = async (id) => {
  const res = await fetch(`${API_URL}/goals/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete goal");
  return res.json();
};
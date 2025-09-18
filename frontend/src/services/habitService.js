// src/services/habitService.js
const API_URL = "http://localhost:5000/api/habits";

export const getHabits = async () => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to fetch habits");
  return res.json();
};

export const createHabit = async (habit) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(habit),
  });
  if (!res.ok) throw new Error("Failed to create habit");
  return res.json();
};

export const updateHabit = async (id, habit) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(habit),
  });
  if (!res.ok) throw new Error("Failed to update habit");
  return res.json();
};

export const deleteHabit = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete habit");
  return res.json();
};
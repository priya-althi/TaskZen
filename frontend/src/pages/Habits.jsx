// src/pages/Habits.jsx
import React, { useEffect, useState } from "react";
import {
  getHabits,
  createHabit,
  updateHabit,
  deleteHabit,
} from "../services/habitService";
import { motion } from "framer-motion";

export default function Habits() {
  const [habits, setHabits] = useState([]);
  const [newHabit, setNewHabit] = useState("");

  const loadHabits = async () => {
    const data = await getHabits();
    setHabits(data);
  };

  const handleAddHabit = async () => {
    if (!newHabit.trim()) return;
    await createHabit({ name: newHabit, streak: 0 });
    setNewHabit("");
    loadHabits();
  };

  const incrementStreak = async (habit) => {
    await updateHabit(habit._id, { ...habit, streak: (habit.streak || 0) + 1 });
    loadHabits();
  };

  const handleDelete = async (id) => {
    await deleteHabit(id);
    loadHabits();
  };

  useEffect(() => {
    loadHabits();
  }, []);

  return (
    <>
      <style>
        {`
          .page-wrapper {
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: calc(100vh - 64px);
            background: #1e40af; /* same as navbar/sidebar */
            padding: 20px;
          }

          .habits-container {
            width: 100%;
            max-width: 700px;
            background: white;
            border-radius: 16px;
            box-shadow: 0 8px 20px rgba(0,0,0,0.15);
            padding: 24px;
            color: #1e40af;
          }

          .habits-title {
            font-size: 28px;
            font-weight: bold;
            margin-bottom: 20px;
            text-align: center;
          }

          .habit-form {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-bottom: 20px;
          }

          .habit-input {
            flex: 1;
            min-width: 200px;
            padding: 10px;
            border-radius: 8px;
            border: 1px solid #ccc;
            outline: none;
            font-size: 14px;
          }

          .habit-btn {
            padding: 10px 16px;
            background: #1e40af;
            color: white;
            font-weight: bold;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            transition: 0.2s;
          }

          .habit-btn:hover {
            background: #15317e;
            transform: translateY(-2px);
          }

          .habit-item {
            background: #f1f5ff;
            padding: 12px;
            border-radius: 10px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 10px;
            transition: 0.2s;
            border-left: 5px solid #1e40af;
          }

          .habit-item:hover {
            background: #e1ebff;
            transform: scale(1.02);
          }

          .streak-badge {
            background: #1e40af;
            color: white;
            padding: 6px 10px;
            border-radius: 6px;
            font-size: 13px;
          }

          .increment-btn {
            background: #facc15;
            border: none;
            padding: 6px 10px;
            border-radius: 6px;
            cursor: pointer;
            font-size: 13px;
            transition: 0.2s;
          }

          .increment-btn:hover {
            background: #eab308;
            transform: translateY(-2px);
          }

          .delete-btn {
            background: #dc2626;
            border: none;
            padding: 6px 12px;
            color: white;
            border-radius: 6px;
            cursor: pointer;
            font-size: 13px;
            transition: 0.2s;
          }

          .delete-btn:hover {
            background: #a71d1d;
            transform: translateY(-2px);
          }
        `}
      </style>

      <div className="page-wrapper">
        <div className="habits-container">
          <h1 className="habits-title">🌱 Habits</h1>

          <div className="habit-form">
            <input
              type="text"
              placeholder="New habit..."
              className="habit-input"
              value={newHabit}
              onChange={(e) => setNewHabit(e.target.value)}
            />
            <button onClick={handleAddHabit} className="habit-btn">
              Add
            </button>
          </div>

          <div>
            {habits.map((habit) => (
              <motion.div
                key={habit._id}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="habit-item"
              >
                <span>{habit.name}</span>
                <div className="flex gap-2 items-center">
                  <span className="streak-badge">
                    {habit.streak} 🔥
                  </span>
                  <button
                    onClick={() => incrementStreak(habit)}
                    className="increment-btn"
                  >
                    +1
                  </button>
                  <button
                    onClick={() => handleDelete(habit._id)}
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
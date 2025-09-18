import React, { useEffect, useState } from "react";
import { getGoals, createGoal, deleteGoal } from "../api";
import { motion } from "framer-motion";

export default function Goals() {
  const [goals, setGoals] = useState([]);
  const [newGoal, setNewGoal] = useState("");
  const [targetDate, setTargetDate] = useState("");

  const loadGoals = async () => {
    try {
      const data = await getGoals();
      setGoals(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddGoal = async () => {
    if (!newGoal.trim()) return;
    await createGoal({
      name: newGoal.trim(),
      target_date: targetDate || null,
    });
    setNewGoal("");
    setTargetDate("");
    loadGoals();
  };

  const handleDelete = async (id) => {
    await deleteGoal(id);
    loadGoals();
  };

  useEffect(() => {
    loadGoals();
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

          .goals-container {
            width: 100%;
            max-width: 700px;
            background: white;
            border-radius: 16px;
            box-shadow: 0 8px 20px rgba(0,0,0,0.15);
            padding: 24px;
            color: #1e40af;
          }

          .goals-title {
            font-size: 28px;
            font-weight: bold;
            margin-bottom: 20px;
            text-align: center;
          }

          .goal-form {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-bottom: 20px;
          }

          .goal-input, .goal-date {
            padding: 10px;
            border-radius: 8px;
            border: 1px solid #ccc;
            outline: none;
            font-size: 14px;
          }

          .goal-input {
            flex: 1;
            min-width: 200px;
          }

          .goal-btn {
            padding: 10px 16px;
            background: #1e40af;
            color: white;
            font-weight: bold;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            transition: 0.2s;
          }

          .goal-btn:hover {
            background: #15317e;
            transform: translateY(-2px);
          }

          .goal-item {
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

          .goal-item:hover {
            background: #e1ebff;
            transform: scale(1.02);
          }

          .goal-info {
            display: flex;
            flex-direction: column;
          }

          .goal-name {
            font-weight: bold;
          }

          .goal-date-text {
            font-size: 13px;
            opacity: 0.7;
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
        <div className="goals-container">
          <h1 className="goals-title">🎯 Goals</h1>

          <div className="goal-form">
            <input
              type="text"
              placeholder="Add a new goal..."
              className="goal-input"
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
            />
            <input
              type="date"
              className="goal-date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
            />
            <button onClick={handleAddGoal} className="goal-btn">
              Add
            </button>
          </div>

          <div>
            {goals.map((goal) => (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="goal-item"
              >
                <div className="goal-info">
                  <span className="goal-name">{goal.name}</span>
                  {goal.target_date && (
                    <span className="goal-date-text">
                      Target: {new Date(goal.target_date).toLocaleDateString()}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => handleDelete(goal.id)}
                  className="delete-btn"
                >
                  Delete
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
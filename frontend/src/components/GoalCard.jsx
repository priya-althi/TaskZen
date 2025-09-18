import React, { useState } from "react";
import { FaBullseye, FaPlus, FaTrash, FaClipboardList } from "react-icons/fa";

const GoalCard = () => {
  const [goals, setGoals] = useState([]);
  const [newGoal, setNewGoal] = useState("");

  const addGoal = () => {
    if (!newGoal.trim()) return;
    setGoals([...goals, { text: newGoal, completed: false }]);
    setNewGoal("");
  };

  const toggleGoal = (index) => {
    const updated = [...goals];
    updated[index].completed = !updated[index].completed;
    setGoals(updated);
  };

  const deleteGoal = (index) => {
    const updated = goals.filter((_, i) => i !== index);
    setGoals(updated);
  };

  const progress =
    goals.length === 0
      ? 0
      : (goals.filter((g) => g.completed).length / goals.length) * 100;

  return (
    <div className="goal-card">
      {/* Header */}
      <div className="header">
        <div className="header-left">
          <div className="icon-container">
            <div className="icon">
              <FaBullseye color="white" />
            </div>
            <span className="counter">{goals.length}</span>
          </div>
          <div>
            <h2 className="title">Goals</h2>
            <p className="subtitle">Track and achieve your objectives</p>
          </div>
        </div>
      </div>

      {/* Add Goal */}
      <div className="add-section">
        <input
          type="text"
          className="goal-input"
          placeholder="Add a new goal..."
          value={newGoal}
          onChange={(e) => setNewGoal(e.target.value)}
        />
        <button
          className="add-btn"
          onClick={addGoal}
          disabled={!newGoal.trim()}
        >
         + Add
        </button>
      </div>

      {/* Goal List */}
      {goals.length === 0 ? (
        <div className="empty-state">
          <FaClipboardList className="empty-icon" />
          <p>No goals yet. Add one above!</p>
        </div>
      ) : (
        <div className="goal-list">
          {goals.map((goal, index) => (
            <div
              key={index}
              className={`goal-item ${goal.completed ? "completed" : ""}`}
            >
              <div className="goal-details">
                <input
                  type="checkbox"
                  checked={goal.completed}
                  onChange={() => toggleGoal(index)}
                />
                <h4>{goal.text}</h4>
              </div>
              <button
                className="delete-btn"
                onClick={() => deleteGoal(index)}
              >
                <FaTrash />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Progress Bar */}
      <div className="progress">
        <p>Progress</p>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}% `}}
          ></div>
        </div>
      </div>

      {/* Styles */}
      <style>{`
        .goal-card {
          background: linear-gradient(to bottom right, white, #f0f4ff);
          border-radius: 20px;
          padding: 20px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
          max-width: 500px;
          margin: auto;
        }
        .header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 20px;
        }
        .header-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .icon-container {
          position: relative;
        }
        .icon {
          background: linear-gradient(to right, #4f46e5, #ec4899);
          padding: 10px;
          border-radius: 10px;
          font-size: 24px;
        }
        .counter {
          position: absolute;
          top: -5px;
          right: -5px;
          background: green;
          color: white;
          border-radius: 50%;
          padding: 3px 6px;
          font-size: 12px;
        }
        .title {
          font-size: 24px;
          font-weight: bold;
        }
        .subtitle {
          font-size: 14px;
          color: gray;
        }
        .add-section {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }
        .goal-input {
          flex: 1;
          padding: 10px;
          border-radius: 10px;
          border: 1px solid #ccc;
        }
        .add-btn {
          background: linear-gradient(to right, #3b82f6, #9333ea);
          color: white;
          border: none;
          padding: 10px 15px;
          border-radius: 10px;
          cursor: pointer;
        }
        .add-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .empty-state {
          text-align: center;
          color: gray;
        }
        .empty-icon {
          font-size: 48px;
          margin-bottom: 10px;
        }
        .goal-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .goal-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: white;
          padding: 10px;
          border-radius: 10px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
          animation: fadeInUp 0.6s ease-out forwards;
          border: 1px solid #e5e7eb;
        }
        .goal-item.completed {
          background: #d1fae5;
          border: 1px solid #6ee7b7;
        }
        .goal-details {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .goal-details h4 {
          margin: 0;
          font-size: 16px;
        }
        .delete-btn {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 18px;
          color: red;
        }
        .progress {
          margin-top: 15px;
        }
        .progress-bar {
          width: 100%;
          height: 8px;
          background: #e5e7eb;
          border-radius: 4px;
          overflow: hidden;
          margin-top: 4px;
        }
        .progress-fill {
          height: 100%;
          background: linear-gradient(to right, #3b82f6, #9333ea);
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default GoalCard;
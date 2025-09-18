import React, { useEffect, useState } from "react";
import { getHabits, createHabit, deleteHabit } from "../api";

export default function HabitCard() {
  const [habits, setHabits] = useState([]);
  const [newName, setNewName] = useState("");

  const load = async () => {
    const data = await getHabits();
    setHabits(data || []);
  };

  useEffect(() => {
    load();
  }, []);

  const add = async () => {
    if (!newName.trim()) return;
    await createHabit({ name: newName.trim() });
    setNewName("");
    await load();
  };

  const remove = async (id) => {
    if (!window.confirm("Delete habit?")) return;
    await deleteHabit(id);
    await load();
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") add();
  };

  const getStreakEmoji = (streak) => {
    if (streak >= 30) return "🏆";
    if (streak >= 14) return "🔥";
    if (streak >= 7) return "⭐";
    if (streak >= 3) return "🌟";
    return "🎯";
  };

  const getStreakColor = (streak) => {
    if (streak >= 30) return "purple-pink";
    if (streak >= 14) return "orange-red";
    if (streak >= 7) return "green-emerald";
    if (streak >= 3) return "blue-cyan";
    return "gray";
  };

  return (
    <div className="habit-card">
      <div className="header">
        <div className="header-left">
          <div className="icon-container">
            <div className="icon">📅</div>
            <div className="counter">{habits.length}</div>
          </div>
          <div>
            <h3 className="title">Habits</h3>
            <p className="subtitle">Build your daily routine</p>
          </div>
        </div>
      </div>

      <div className="add-section">
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="What habit do you want to build?"
          className="habit-input"
        />
        <button
          onClick={add}
          disabled={!newName.trim()}
          className="add-btn"
        >
          + Add
        </button>
      </div>

      {habits.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🎯</div>
          <h4>No habits yet</h4>
          <p>
            Start building amazing habits that will transform your daily routine
            and boost your productivity.
          </p>
        </div>
      ) : (
        <div className="habit-list">
          {habits.map((h, index) => (
            <div
              key={h.id}
              className="habit-item"
              style={{ animationDelay: `${index * 100}ms `}}
            >
              <div className="habit-details">
                <h4>{h.name}</h4>
                <div className={`streak ${getStreakColor(h.streak || 0)}`}>
                  {getStreakEmoji(h.streak || 0)} Streak: {h.streak || 0}
                </div>
              </div>
              <button
                className="delete-btn"
                onClick={() => remove(h.id)}
              >
                🗑
              </button>
            </div>
          ))}
        </div>
      )}

      <style>{`
        .habit-card {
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
        .habit-input {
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
        .habit-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .habit-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: white;
          padding: 10px;
          border-radius: 10px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
          animation: fadeInUp 0.6s ease-out forwards;
        }
        .habit-details h4 {
          margin: 0;
        }
        .streak {
          padding: 5px 10px;
          border-radius: 8px;
          color: white;
          font-size: 14px;
          display: inline-block;
        }
        .purple-pink { background: linear-gradient(to right, purple, pink); }
        .orange-red { background: linear-gradient(to right, orange, red); }
        .green-emerald { background: linear-gradient(to right, green, seagreen); }
        .blue-cyan { background: linear-gradient(to right, blue, cyan); }
        .gray { background: gray; }
        .delete-btn {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 18px;
          color: red;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
import React, { useEffect, useState } from "react";
import { getTasks, createTask, deleteTask} from "../api";

export default function TaskCard() {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState("");

  const load = async () => {
    const data = await getTasks();
    setTasks(data || []);
  };

  useEffect(() => {
    load();
  }, []);

  const add = async () => {
    if (!newTitle.trim()) return;
    await createTask({ title: newTitle.trim(), status: "pending" });
    setNewTitle("");
    await load();
  };

  const toggleComplete = async (task) => {
    const newStatus = task.status === "completed" ? "pending" : "completed";
    await updateTask(task.id, { ...task, status: newStatus });
    await load();
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    await deleteTask(id);
    await load();
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") add();
  };

  const completedCount = tasks.filter((t) => t.status === "completed").length;
  const progress = tasks.length ? (completedCount / tasks.length) * 100 : 0;

  return (
    <div className="task-card">
      <div className="header">
        <div className="header-left">
          <div className="icon-container">
            <div className="icon">✓</div>
            <div className="counter">{tasks.length}</div>
          </div>
          <div>
            <h3 className="title">Tasks</h3>
            <p className="subtitle">Stay on top of your to-do list</p>
          </div>
        </div>
      </div>

      <div className="add-section">
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Add a new task..."
          className="task-input"
        />
        <button
          onClick={add}
          disabled={!newTitle.trim()}
          className="add-btn"
        >
          + Add
        </button>
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <h4>No tasks yet</h4>
          <p>Add your first task to get started.</p>
        </div>
      ) : (
        <div className="task-list">
          {tasks.map((t, index) => (
            <div
              key={t.id}
              className={`task-item ${t.status === "completed" ? "completed" : ""}`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="task-details">
                <input
                  type="checkbox"
                  checked={t.status === "completed"}
                  onChange={() => toggleComplete(t)}
                />
                <h4>{t.title}</h4>
              </div>
              <button className="delete-btn" onClick={() => remove(t.id)}>🗑</button>
            </div>
          ))}
        </div>
      )}

      {tasks.length > 0 && (
        <div className="progress">
          <span>{completedCount} of {tasks.length} completed</span>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width:` ${progress}%` }}></div>
          </div>
        </div>
      )}

      <style>{`
        .task-card {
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
          background: linear-gradient(to right, #3b82f6, #9333ea);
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
        .task-input {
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
        .task-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .task-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: white;
          padding: 10px;
          border-radius: 10px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.05);
          animation: fadeInUp 0.6s ease-out forwards;
        }
        .task-item.completed h4 {
          text-decoration: line-through;
          color: gray;
        }
        .task-details {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .delete-btn {
          background: none;
          border: none;
          cursor: pointer;
          font-size: 18px;
          color: red;
        }
        .progress {
          margin-top: 20px;
          font-size: 14px;
          color: gray;
        }
        .progress-bar {
          background: #e5e7eb;
          height: 8px;
          border-radius: 5px;
          overflow: hidden;
          margin-top: 5px;
        }
        .progress-fill {
          background: linear-gradient(to right, green, seagreen);
          height: 100%;
          transition: width 0.3s ease;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
import React, { useEffect, useState } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../services/taskService";
import { motion } from "framer-motion";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  const loadTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddTask = async () => {
    if (!newTask.trim()) return;
    await createTask({ title: newTask, completed: false });
    setNewTask("");
    loadTasks();
  };

  const toggleTask = async (task) => {
    await updateTask(task._id, { ...task, completed: !task.completed });
    loadTasks();
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    loadTasks();
  };

  useEffect(() => {
    loadTasks();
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

          .tasks-container {
            width: 100%;
            max-width: 700px;
            background: white;
            border-radius: 16px;
            box-shadow: 0 8px 20px rgba(0,0,0,0.15);
            padding: 24px;
            color: #1e40af;
          }

          .tasks-title {
            font-size: 28px;
            font-weight: bold;
            margin-bottom: 20px;
            text-align: center;
          }

          .task-form {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-bottom: 20px;
          }

          .task-input {
            flex: 1;
            min-width: 200px;
            padding: 10px;
            border-radius: 8px;
            border: 1px solid #ccc;
            outline: none;
            font-size: 14px;
          }

          .task-btn {
            padding: 10px 16px;
            background: #1e40af;
            color: white;
            font-weight: bold;
            border: none;
            border-radius: 8px;
            cursor: pointer;
            transition: 0.2s;
          }

          .task-btn:hover {
            background: #15317e;
            transform: translateY(-2px);
          }

          .task-item {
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

          .task-item:hover {
            background: #e1ebff;
            transform: scale(1.02);
          }

          .task-title {
            cursor: pointer;
          }

          .task-completed {
            text-decoration: line-through;
            opacity: 0.6;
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
        <div className="tasks-container">
          <h1 className="tasks-title">✅ Tasks</h1>

          <div className="task-form">
            <input
              type="text"
              placeholder="Add a new task..."
              className="task-input"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
            />
            <button onClick={handleAddTask} className="task-btn">
              Add
            </button>
          </div>

          <div>
            {tasks.map((task) => (
              <motion.div
                key={task._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="task-item"
              >
                <div
                  className={`task-title ${
                    task.completed ? "task-completed" : ""
                  }`}
                  onClick={() => toggleTask(task)}
                >
                  {task.title}
                </div>
                <button
                  onClick={() => handleDelete(task._id)}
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
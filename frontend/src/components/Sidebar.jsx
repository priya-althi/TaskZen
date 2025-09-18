import React from "react";
import { useNavigate } from "react-router-dom";
import { LayoutDashboard, CheckSquare, Repeat, Target } from "lucide-react";

export default function Sidebar({ isOpen }) {
  const navigate = useNavigate();

  const menuItems = [
    { name: "Dashboard", path: "/", icon: <LayoutDashboard size={20} /> },
    { name: "Tasks", path: "/tasks", icon: <CheckSquare size={20} /> },
    { name: "Habits", path: "/habits", icon: <Repeat size={20} /> },
    { name: "Goals", path: "/goals", icon: <Target size={20} /> },
  ];

  return (
    <>
      <style>
        {`
        .sidebar {
          width: 240px;
          height: 100vh;
          background: linear-gradient(180deg, #eef3ff, #d9e6ff);
          padding: 20px;
          box-shadow: 4px 0 15px rgba(0,0,0,0.1);
          display: flex;
          flex-direction: column;
          align-items: center;
          position: fixed;
          top: 0;
          left: 0;
          transform: translateX(-100%);
          transition: transform 0.3s ease-in-out;
          z-index: 50;
        }
        .sidebar.open {
          transform: translateX(0);
        }
        .menu-btn {
          width: 100%;
          padding: 12px 15px;
          margin: 8px 0;
          border-radius: 12px;
          background: linear-gradient(90deg, #4f8dff, #1f68ff);
          color: white;
          font-weight: 500;
          font-size: 15px;
          display: flex;
          align-items: center;
          gap: 10px;
          border: none;
          cursor: pointer;
          box-shadow: 0 4px 10px rgba(31,104,255,0.4);
          transition: all 0.2s ease-in-out;
        }
        .menu-btn:hover {
          background: linear-gradient(90deg, #1f68ff, #0044cc);
          transform: translateY(-2px);
        }
        `}
      </style>

      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <h1>TaskZen</h1>
        <p>Productivity Hub</p>
        {menuItems.map((item) => (
          <button
            key={item.path}
            className="menu-btn"
            onClick={() => navigate(item.path)}
          >
            {item.icon}
            {item.name}
          </button>
        ))}
        <div style={{ marginTop: "auto", fontSize: "12px", color: "#999" }}>
          © {new Date().getFullYear()} TaskZen
        </div>
      </aside>
    </>
  );
}
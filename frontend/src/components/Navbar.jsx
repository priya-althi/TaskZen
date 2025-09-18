import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getUser, logout } from "../services/authService";
import { Menu } from "lucide-react";

export default function Navbar({ onToggleSidebar }) {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setUser(getUser());
  }, []);

  const handleLogout = () => {
    logout();
    setUser(null);
    navigate("/login");
  };

  return (
    <>
      <style>
        {`
        .navbar {
          width: 100%;
          background: linear-gradient(90deg, #1f68ff, #4f8dff);
          padding: 12px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        .brand {
          font-size: 20px;
          font-weight: bold;
          color: white;
          cursor: pointer;
        }
        .nav-btn {
          padding: 8px 14px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.15);
          color: white;
          font-weight: 500;
          font-size: 14px;
          border: none;
          cursor: pointer;
          transition: all 0.2s ease-in-out;
        }
        .nav-btn:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: translateY(-2px);
        }
        `}
      </style>

      <nav className="navbar">
        {/* Hamburger Menu */}
        <button
          onClick={onToggleSidebar}
          style={{ background: "transparent", border: "none", cursor: "pointer", color: "white", marginRight: "10px" }}
        >
          <Menu size={26} />
        </button>

        <div className="brand" onClick={() => navigate("/")}>
          TaskZen
        </div>

        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          {user ? (
            <>
              <span style={{ color: "white", fontSize: "14px" }}>Hi, {user.name || user.email}</span>
              <button onClick={handleLogout} className="nav-btn">Logout</button>
            </>
          ) : (
            <>
              <button onClick={() => navigate("/login")} className="nav-btn">
                Login
              </button>
              <button onClick={() => navigate("/signup")} className="nav-btn">
                Sign up
              </button>
            </>
          )}
        </div>
      </nav>
    </>
  );
}
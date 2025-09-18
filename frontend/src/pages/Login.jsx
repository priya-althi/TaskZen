import React, { useState } from "react";
import { login } from "../services/authService";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!email || !password) return setError("Email and password required");
    setLoading(true);
    try {
      await login({ email, password });
      navigate("/");
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>
        {`
        .login-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #1e40af; /* Same as navbar/sidebar blue */
          padding: 20px;
        }
        .login-box {
          width: 100%;
          max-width: 400px;
          background: white;
          border-radius: 16px;
          padding: 30px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
        }
        .login-title {
          font-size: 24px;
          font-weight: bold;
          margin-bottom: 8px;
          color: #1f68ff;
          text-align: center;
        }
        .login-subtitle {
          font-size: 14px;
          color: #555;
          margin-bottom: 20px;
          text-align: center;
        }
        .login-input {
          width: 100%;
          padding: 12px;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-size: 14px;
          margin-bottom: 12px;
        }
        .login-btn {
          width: 100%;
          padding: 12px;
          border: none;
          border-radius: 8px;
          background: #1f68ff;
          color: white;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s;
        }
        .login-btn:hover {
          background: #0044cc;
        }
        .login-error {
          background: #ff4d4d;
          color: white;
          padding: 8px;
          border-radius: 6px;
          margin-bottom: 12px;
          font-size: 14px;
        }
        .login-footer {
          margin-top: 16px;
          font-size: 14px;
          text-align: center;
          color: #555;
        }
        .login-footer a {
          color: #1f68ff;
          text-decoration: none;
          font-weight: 500;
        }
        .login-footer a:hover {
          text-decoration: underline;
        }
        `}
      </style>

      <div className="login-container">
        <div className="login-box">
          <h2 className="login-title">Welcome back</h2>
          <p className="login-subtitle">Sign in to continue to TaskZen</p>

          {error && <div className="login-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="login-input"
              type="email"
            />
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="login-input"
              type="password"
            />

            <button type="submit" disabled={loading} className="login-btn">
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <div className="login-footer">
            New here? <a href="/signup">Create an account</a>
          </div>
        </div>
      </div>
    </>
  );
}
import React, { useState } from "react";
import { signup } from "../services/authService";
import { useNavigate } from "react-router-dom";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!name || !email || !password)
      return setError("All fields are required");
    setLoading(true);
    try {
      await signup({ name, email, password });
      navigate("/");
    } catch (err) {
      setError(err.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>
        {`
        .signup-container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #1e40af; /* Same blue as navbar/sidebar */
          padding: 20px;
        }
        .signup-box {
          width: 100%;
          max-width: 400px;
          background: white;
          border-radius: 16px;
          padding: 30px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
        }
        .signup-title {
          font-size: 24px;
          font-weight: bold;
          margin-bottom: 8px;
          color: #1f68ff;
          text-align: center;
        }
        .signup-subtitle {
          font-size: 14px;
          color: #555;
          margin-bottom: 20px;
          text-align: center;
        }
        .signup-input {
          width: 100%;
          padding: 12px;
          border-radius: 8px;
          border: 1px solid #ccc;
          font-size: 14px;
          margin-bottom: 12px;
        }
        .signup-btn {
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
        .signup-btn:hover {
          background: #0044cc;
        }
        .signup-error {
          background: #ff4d4d;
          color: white;
          padding: 8px;
          border-radius: 6px;
          margin-bottom: 12px;
          font-size: 14px;
        }
        .signup-footer {
          margin-top: 16px;
          font-size: 14px;
          text-align: center;
          color: #555;
        }
        .signup-footer a {
          color: #1f68ff;
          text-decoration: none;
          font-weight: 500;
        }
        .signup-footer a:hover {
          text-decoration: underline;
        }
        `}
      </style>

      <div className="signup-container">
        <div className="signup-box">
          <h2 className="signup-title">Create account</h2>
          <p className="signup-subtitle">Join TaskZen in just a few steps</p>

          {error && <div className="signup-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              className="signup-input"
              type="text"
            />
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="signup-input"
              type="email"
            />
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="signup-input"
              type="password"
            />

            <button type="submit" disabled={loading} className="signup-btn">
              {loading ? "Signing up..." : "Create account"}
            </button>
          </form>

          <div className="signup-footer">
            Already have an account? <a href="/login">Log in</a>
          </div>
        </div>
      </div>
    </>
  );
}
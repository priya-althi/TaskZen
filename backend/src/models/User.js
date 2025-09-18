import db from "../config/db.js";

// find user by email
export const findUserByEmail = (email) => {
  return db.query("SELECT * FROM users WHERE email = ? LIMIT 1", [email]);
};

// create user
export const createUser = (user) => {
  return db.query(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [user.name, user.email, user.password]
  );
};

// get user by id
export const getUserById = (id) => {
  return db.query("SELECT id, name, email, created_at FROM users WHERE id = ?", [id]);
};
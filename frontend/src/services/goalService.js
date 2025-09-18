const db = require("../db"); // your DB connection

// Fetch all goals with computed status
async function getAllGoals(req, res) {
    try {
        const [rows] = await db.query("SELECT * FROM goals ORDER BY created_at DESC");

        const goalsWithStatus = rows.map(goal => ({
            ...goal,
            status: goal.completed === 1 ? "Completed" : "In Progress"
        }));

        res.json(goalsWithStatus);
    } catch (err) {
        console.error("Error fetching goals:", err);
        res.status(500).json({ error: "Internal Server Error" });
    }
}

// Add a new goal
async function addGoal(req, res) {
    try {
        const { name, target_date } = req.body;
        await db.query(
            "INSERT INTO goals (name, target_date, completed) VALUES (?, ?, 0)",
            [name, target_date || null]
        );
        res.json({ message: "Goal added successfully" });
    } catch (err) {
        console.error("Error adding goal:", err);
        res.status(500).json({ error: "Internal Server Error" });
    }
}

module.exports = {
    getAllGoals,
    addGoal
};
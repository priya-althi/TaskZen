// frontend/src/components/ChartWidget.jsx
import React, { useEffect, useState } from "react";
import { getGoals, getHabits, getTasks } from "../api";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";

const COLORS = ["#16a34a", "#dc2626"]; // Green for completed, red for pending

function StatPie({ data, title }) {
  // Show percentage inside slices
  const renderLabel = ({ name, percent }) =>
    `${name}: ${(percent * 100).toFixed(0)}%`;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center w-[320px]">
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      <div className="h-[220px] w-full">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={50} // Donut style
              outerRadius={90} // Larger radius for better visuals
              labelLine={false}
              label={renderLabel}
            >
              {data.map((entry, idx) => (
                <Cell key={`cell-${idx}`} fill={COLORS[idx % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `${value}`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default function ChartWidget() {
  const [taskData, setTaskData] = useState([]);
  const [habitData, setHabitData] = useState([]);
  const [goalData, setGoalData] = useState([]);

  useEffect(() => {
    Promise.all([getTasks(), getHabits(), getGoals()])
      .then(([tasks = [], habits = [], goals = []]) => {
        // Tasks
        const completedTasks = tasks.filter(t => t.status?.toLowerCase() === "completed").length;
        setTaskData([
          { name: "Completed", value: completedTasks },
          { name: "Pending", value: tasks.length - completedTasks }
        ]);

        // Habits
        const completedHabits = habits.filter(h => h.status?.toLowerCase() === "completed").length;
        setHabitData([
          { name: "Completed", value: completedHabits },
          { name: "Pending", value: habits.length - completedHabits }
        ]);

        // Goals
        const completedGoals = goals.filter(g => g.status?.toLowerCase() === "completed").length;
        setGoalData([
          { name: "Completed", value: completedGoals },
          { name: "Pending", value: goals.length - completedGoals }
        ]);
      })
      .catch(err => console.error("Chart load error:", err));
  }, []);

  return (
    <div className="flex flex-wrap justify-center gap-6">
      <StatPie data={taskData} title="Tasks" />
      <StatPie data={habitData} title="Habits" />
      <StatPie data={goalData} title="Goals" />
    </div>
  );
}
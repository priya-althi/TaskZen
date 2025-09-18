// src/pages/Dashboard.jsx
import React from "react";
import ChartWidget from "../components/ChartWidget";
import TaskCard from "../components/TaskCard";
import HabitCard from "../components/HabitCard";
import GoalCard from "../components/GoalCard";

export default function Dashboard() {
  return (
    <div className="p-4 space-y-4">
      {/* Chart at top */}
      <ChartWidget />

      {/* Three cards always side-by-side */}
      <div className="grid grid-cols-3 gap-4">
        <div className="w-full">
          <TaskCard />
        </div>
        <div className="w-full">
          <HabitCard />
        </div>
        <div className="w-full">
          <GoalCard />
        </div>
      </div>
    </div>
  );
}
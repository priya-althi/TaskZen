// src/pages/Dashboard.jsx
import React from "react";
import ChartWidget from "../components/ChartWidget";
import TaskCard from "../components/TaskCard";
import HabitCard from "../components/HabitCard";
import GoalCard from "../components/GoalCard";

export default function Dashboard() {
  return (
    <div className="grid gap-6">
      {/* Top Row: Charts */}
      <ChartWidget />

      {/* Bottom Row: Cards */}
      <div className="flex flex-wrap gap-4 justify-between">
        <div className="flex-1 min-w-[200px] h-[280px]">
          <TaskCard />
        </div>
        <div className="flex-1 min-w-[200px] h-[280px]">
          <HabitCard />
        </div>
        <div className="flex-1 min-w-[200px] h-[280px]">
          <GoalCard />
        </div>
      </div>
    </div>
  );
}
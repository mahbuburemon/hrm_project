import React from "react";

export default function DashboardCard({
  icon,
  title,
  value,
  color = "green",
}) {
  return (
    <div className="dashboard-card">
      <div className={`icon ${color}`}>
        {icon}
      </div>

      <div className="card-content">
        <h3>{value}</h3>
        <span>{title}</span>
      </div>
    </div>
  );
}
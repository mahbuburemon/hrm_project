import MainLayout from "../layouts/MainLayout";
import DashboardCard from "../components/DashboardCard";
import "../styles/dashboard.css";

import {
  FaUsers,
  FaBuilding,
  FaCalendarCheck,
  FaClipboardList,
} from "react-icons/fa";

export default function AdminDashboard() {
  return (
    <MainLayout>
      <div className="dashboard">
        <div className="welcome">
          <h2>Welcome Back 👋</h2>
          <p>Here's what's happening today.</p>
        </div>

        <div className="card-grid">
          <DashboardCard
            icon={<FaUsers />}
            title="Total Employees"
            value="250"
            color="green"
          />

          <DashboardCard
            icon={<FaBuilding />}
            title="Departments"
            value="12"
            color="blue"
          />

          <DashboardCard
            icon={<FaCalendarCheck />}
            title="Today's Attendance"
            value="228"
            color="orange"
          />

          <DashboardCard
            icon={<FaClipboardList />}
            title="Pending Leave"
            value="8"
            color="red"
          />
        </div>
      </div>
    </MainLayout>
  );
}
import MainLayout from "../layouts/MainLayout";
import DashboardCard from "../components/DashboardCard";

export default function AdminDashboard() {
  return (
    <MainLayout>

      <h2>Admin Dashboard</h2>

      <div className="card-grid">

        <DashboardCard
          title="Total Employees"
          value="250"
        />

        <DashboardCard
          title="Managers"
          value="15"
        />

        <DashboardCard
          title="Departments"
          value="12"
        />

        <DashboardCard
          title="Active Users"
          value="230"
        />

      </div>

    </MainLayout>
  );
}
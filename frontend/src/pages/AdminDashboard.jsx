import MainLayout from "../layouts/MainLayout";
import DashboardCard from "../components/DashboardCard";

import {
    FaUsers,
    FaBuilding,
    FaCalendarCheck,
    FaClipboardList
} from "react-icons/fa";

export default function AdminDashboard() {
  return (
    <MainLayout>

            <div className="dashboard">

                <div className="welcome">

                    <h2>
                        Welcome Back 👋
                    </h2>

                    <p>
                        Here's what's happening today.
                    </p>

                </div>

                <div className="card-grid">

                    <div className="dashboard-card">

                        <div className="icon green">
                            <FaUsers/>
                        </div>

                        <div>

                            <h3>250</h3>

                            <span>Total Employees</span>

                        </div>

                    </div>

                    <div className="dashboard-card">

                        <div className="icon blue">
                            <FaBuilding/>
                        </div>

                        <div>

                            <h3>12</h3>

                            <span>Departments</span>

                        </div>

                    </div>

                    <div className="dashboard-card">

                        <div className="icon orange">
                            <FaCalendarCheck/>
                        </div>

                        <div>

                            <h3>228</h3>

                            <span>Today's Attendance</span>

                        </div>

                    </div>

                    <div className="dashboard-card">

                        <div className="icon red">
                            <FaClipboardList/>
                        </div>

                        <div>

                            <h3>8</h3>

                            <span>Pending Leave</span>

                        </div>

                    </div>

                </div>

            </div>

        </MainLayout>

  );
}
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaBuilding,
  FaChartBar,
  FaCog
} from "react-icons/fa";

import "../styles/sidebar.css";

export default function Sidebar() {

  const role = localStorage.getItem("role");
  const username = localStorage.getItem("username") || "Admin";

  return (
    <aside className="sidebar">

      <div className="sidebar-brand">
        <div className="logo-circle">
          HR
        </div>

        <div>
          <h3>HRM System</h3>
          <small>Government ERP</small>
        </div>
      </div>

      <div className="sidebar-menu-title">
        MAIN MENU
      </div>

      <nav className="sidebar-nav">

        <NavLink to="/admin">
          <FaHome />
          <span>Dashboard</span>
        </NavLink>

        {role === "admin" && (
          <NavLink to="/employees">
            <FaUsers />
            <span>Employees</span>
          </NavLink>
        )}

        <NavLink to="/departments">
          <FaBuilding />
          <span>Departments</span>
        </NavLink>

        <NavLink to="/reports">
          <FaChartBar />
          <span>Reports</span>
        </NavLink>

        <NavLink to="/settings">
          <FaCog />
          <span>Settings</span>
        </NavLink>

      </nav>

      <div className="sidebar-user">

        <div className="user-avatar">
          {username.charAt(0).toUpperCase()}
        </div>

        <div>
          <h5>{username}</h5>
          <span>{role}</span>
        </div>

      </div>

    </aside>
  );
}
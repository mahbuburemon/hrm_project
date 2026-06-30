import {
  FaHome,
  FaUsers,
  FaBuilding,
  FaClipboardList,
  FaCalendarCheck,
  FaChartBar,
  FaCog
} from "react-icons/fa";

import { NavLink } from "react-router-dom";
import "../styles/sidebar.css";

export default function Sidebar() {

  const role = localStorage.getItem("role");

  return (

    <aside className="sidebar">

      {/* ==========================
            LOGO
      ========================== */}

      <div className="sidebar-logo">

        <div className="logo-icon">
          HR
        </div>

        <div>

          <h3>HRM System</h3>

          <p>Government ERP</p>

        </div>

      </div>

      {/* ==========================
            MENU TITLE
      ========================== */}

      <div className="menu-title">
        MAIN MENU
      </div>

      {/* ==========================
            MENU
      ========================== */}

      <nav>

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

        <NavLink to="/attendance">

          <FaCalendarCheck />

          <span>Attendance</span>

        </NavLink>

        <NavLink to="/leave">

          <FaClipboardList />

          <span>Leave</span>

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

      {/* ==========================
            FOOTER
      ========================== */}

      <div className="sidebar-footer">

        <div className="version">

          Version

          <strong>1.0.0</strong>

        </div>

      </div>

    </aside>

  );

}
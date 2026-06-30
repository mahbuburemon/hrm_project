import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  FaSearch,
  FaBell,
  FaChevronDown,
  FaSignOutAlt,
  FaUserCircle,
  FaCog
} from "react-icons/fa";

import "../styles/navbar.css";

export default function Navbar() {

  const navigate = useNavigate();
  const location = useLocation();

  const username =
    localStorage.getItem("username") || "Administrator";

  const role =
    localStorage.getItem("role") || "Admin";

  const [open, setOpen] = useState(false);

  const pageTitle = () => {

    switch (location.pathname) {

      case "/admin":
        return "Dashboard";

      case "/employees":
        return "Employee Management";

      case "/departments":
        return "Department";

      case "/attendance":
        return "Attendance";

      case "/leave":
        return "Leave Management";

      case "/reports":
        return "Reports";

      case "/settings":
        return "Settings";

      default:
        return "Dashboard";
    }

  };

  const logout = () => {

    localStorage.clear();

    navigate("/");

  };

  return (

    <header className="navbar">

      {/* LEFT */}

      <div>

        <h2>{pageTitle()}</h2>

        <p>
          Welcome back, {username}
        </p>

      </div>

      {/* RIGHT */}

      <div className="navbar-right">

        {/* Search */}

        <div className="search-box">

          <FaSearch />

          <input
            type="text"
            placeholder="Search..."
          />

        </div>

        {/* Date */}

        <div className="today">

          {new Date().toLocaleDateString("en-GB",{

            day:"2-digit",
            month:"short",
            year:"numeric"

          })}

        </div>

        {/* Notification */}

        <div className="notification">

          <FaBell />

          <span>3</span>

        </div>

        {/* Profile */}

        <div
          className="profile"
          onClick={() => setOpen(!open)}
        >

          <div className="avatar">

            {username.charAt(0)}

          </div>

          <div>

            <h5>{username}</h5>

            <small>{role}</small>

          </div>

          <FaChevronDown />

          {

            open && (

              <div className="profile-menu">

                <button>

                  <FaUserCircle />

                  My Profile

                </button>

                <button>

                  <FaCog />

                  Settings

                </button>

                <hr/>

                <button
                  className="logout"
                  onClick={logout}
                >

                  <FaSignOutAlt />

                  Logout

                </button>

              </div>

            )

          }

        </div>

      </div>

    </header>

  );

}
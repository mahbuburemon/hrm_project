import "../styles/navbar.css";
import {
  FaBell,
  FaSearch,
  FaSignOutAlt
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

export default function Navbar() {

  const navigate = useNavigate();

  const username =
    localStorage.getItem("username") || "Admin";

  const role =
    localStorage.getItem("role") || "Administrator";

  const handleLogout = () => {

    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("role");
    localStorage.removeItem("username");

    navigate("/");
  };

  return (
    <header className="navbar">

      <div className="navbar-left">
        <h2 className="page-title">
          Dashboard
        </h2>
      </div>

      <div className="navbar-right">

        <div className="search-box">
          <FaSearch />
          <input
            type="text"
            placeholder="Search..."
          />
        </div>

        <div className="notification">
          <FaBell />
          <span className="badge">3</span>
        </div>

        <div className="profile">

          <div className="avatar">
            {username.charAt(0).toUpperCase()}
          </div>

          <div className="profile-info">
            <h5>{username}</h5>
            <small>{role}</small>
          </div>

        </div>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          <FaSignOutAlt />
          Logout
        </button>

      </div>

    </header>
  );
}
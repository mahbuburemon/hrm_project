import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div>
      <h1>Admin Dashboard</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <Link to="/employees">
          <button>Employee List</button>
        </Link>

        <Link to="/employees/create">
          <button>Add Employee</button>
        </Link>
      </div>
    </div>
  );
}
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import DataTable from "react-data-table-component";
import MainLayout from "../layouts/MainLayout";
import "../styles/global.css";
import { useNavigate } from "react-router-dom";
function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [filterText, setFilterText] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/api/employees/",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        }
      );

      console.log(response.data); // Debug

      setEmployees(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  // Search
  const filteredItems = useMemo(() => {
    return employees.filter((item) => {
      const employeeId = String(item.employee_id ?? "").toLowerCase();
      const name = String(item.name ?? "").toLowerCase();
      const department = String(item.department ?? "").toLowerCase();

      const keyword = filterText.toLowerCase().trim();

      return (
        employeeId.includes(keyword) ||
        name.includes(keyword) ||
        department.includes(keyword)
      );
    });
  }, [employees, filterText]);

  // Columns
  const columns = [
    {
      name: "Employee ID",
      selector: (row) => row.employee_id,
      sortable: true,
      width: "150px",
    },
    {
      name: "Employee",
      selector: (row) => row.name,
      sortable: true,
      cell: (row) => (
        <div className="employee-info">
          <div className="avatar">
            {row.name?.charAt(0).toUpperCase()}
          </div>

          {row.name}
        </div>
      ),
    },
    {
      name: "Department",
      selector: (row) => row.department,
      sortable: true,
    },
    {
      name: "Status",
      cell: () => (
        <span className="status active">
          Active
        </span>
      ),
      center: true,
    },
    {
      name: "Action",
      cell: () => (
        <>
          <button className="view-btn">
            View
          </button>

          <button className="edit-btn">
            Edit
          </button>

          <button className="delete-btn">
            Delete
          </button>
        </>
      ),
      width: "220px",
    },
  ];

  const customStyles = {
    headRow: {
      style: {
        backgroundColor: "#198754",
        color: "#fff",
        minHeight: "55px",
      },
    },
    headCells: {
      style: {
        color: "#fff",
        fontWeight: "600",
        fontSize: "14px",
      },
    },
    rows: {
      style: {
        minHeight: "60px",
      },
      highlightOnHoverStyle: {
        backgroundColor: "#f4fff7",
        cursor: "pointer",
      },
    },
  };

  return (
    <MainLayout>

      <div className="table-card">

        <div className="table-header">

          <div>

            <h3>Employee Management</h3>

            <p>Manage all employee information</p>

          </div>

          <button
  className="add-btn"
  onClick={() => navigate("/employees/create")}
>
  + Add Employee
</button>

        </div>

        <div className="table-toolbar">

          <input
            type="text"
            className="search-input"
            placeholder="Search by ID, Name or Department..."
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
          />

          <button className="excel-btn">
            Export Excel
          </button>

        </div>

        <DataTable
          columns={columns}
          data={filteredItems}
          customStyles={customStyles}
          pagination
          paginationPerPage={10}
          paginationRowsPerPageOptions={[10, 25, 50, 100]}
          highlightOnHover
          striped
          responsive
          fixedHeader
          fixedHeaderScrollHeight="500px"
          persistTableHead
        />

      </div>

    </MainLayout>
  );
}

export default EmployeeList;
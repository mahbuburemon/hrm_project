import { useEffect, useState } from "react";
import axios from "axios";
import MainLayout from "../layouts/MainLayout";
import "../styles/global.css";
function EmployeeList() {

  const [employees,setEmployees] =
  useState([]);

  useEffect(()=>{

    fetchEmployees();

  },[]);

  const fetchEmployees = async ()=>{

    const response =
    await axios.get(
      "http://127.0.0.1:8000/api/employees/",
      {
        headers:{
          Authorization:
          `Bearer ${
            localStorage.getItem(
              "access_token"
            )
          }`
        }
      }
    );

    setEmployees(response.data);
  };

  return (
    <MainLayout>
   <div className="table-card">

    <div className="table-header">

        <div>
            <h3>Employee Management</h3>
            <p>Manage all employee information</p>
        </div>

        <button className="add-btn">
            + Add Employee
        </button>

    </div>

    <div className="table-toolbar">

        <input
            type="text"
            placeholder="Search employee..."
            className="search-input"
        />

        <button className="excel-btn">
            Export Excel
        </button>

    </div>

    <div className="table-responsive">

        <table className="employee-table">

            <thead>

                <tr>

                    <th>ID</th>

                    <th>Employee</th>

                    <th>Department</th>

                    <th>Status</th>

                    <th>Action</th>

                </tr>

            </thead>

            <tbody>

                {employees.map(emp=>(
                    <tr key={emp.id}>

                        <td>{emp.employee_id}</td>

                        <td>

                            <div className="employee-info">

                                <div className="avatar">
                                    {emp.name.charAt(0)}
                                </div>

                                {emp.name}

                            </div>

                        </td>

                        <td>{emp.department}</td>

                        <td>

                            <span className="status active">
                                Active
                            </span>

                        </td>

                        <td>

                            <button className="view-btn">
                                View
                            </button>

                            <button className="edit-btn">
                                Edit
                            </button>

                            <button className="delete-btn">
                                Delete
                            </button>

                        </td>

                    </tr>
                ))}

            </tbody>

        </table>

    </div>

</div>
    </MainLayout>
  );
}

export default EmployeeList;
import { useEffect, useState } from "react";
import axios from "axios";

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
    <div>

      <h2>Employee List</h2>

      <table border="1">

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {employees.map(emp=>(
            <tr key={emp.id}>

              <td>
                {emp.employee_id}
              </td>

              <td>
                {emp.name}
              </td>

              <td>
                {emp.department}
              </td>

              <td>
                Edit Delete
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default EmployeeList;
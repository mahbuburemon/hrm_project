import { BrowserRouter, Routes, Route }
from "react-router-dom";

import Login from "./pages/Login";

import AdminDashboard from "./pages/AdminDashboard";

import ManagerDashboard from "./pages/ManagerDashboard";

import EmployeeDashboard from "./pages/EmployeeDashboard";

import EmployeeList from "./pages/EmployeeList";
import EmployeeCreate from "./pages/EmployeeCreate";


function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

        <Route
          path="/manager"
          element={<ManagerDashboard />}
        />

        <Route
          path="/employee"
          element={<EmployeeDashboard />}
        />

        <Route
        path="/employees"
        element={<EmployeeList />}
        />

        <Route
        path="/employees/create"
        element={<EmployeeCreate />}
        />

        

      </Routes>

    </BrowserRouter>

  );
}

export default App;
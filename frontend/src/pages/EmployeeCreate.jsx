import { useState } from "react";
import axios from "axios";

export default function EmployeeCreate(){

  const [form,setForm] =
  useState({

    employee_id:"",
    name:"",
    email:"",
    phone:"",
    department:"",
    designation:"",
    joining_date:""

  });

  const submit = async()=>{

    await axios.post(

      "http://127.0.0.1:8000/api/employees/",

      form,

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

    alert("Saved");
  };

  return(
    <div>

      <input
        placeholder="Employee ID"
        onChange={(e)=>
          setForm({
            ...form,
            employee_id:e.target.value
          })
        }
      />

      <button onClick={submit}>
        Save
      </button>

    </div>
  );
}
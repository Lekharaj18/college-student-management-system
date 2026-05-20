import { useState } from "react";
import API from "../services/api";
import DashboardLayout from "../layouts/DashboardLayout";

function AddStudent() {

  const [student, setStudent] = useState({
    name: "",
    rollNumber: "",
    department: "",
    year: "",
    email: "",
    phone: "",
    address: ""
  });

  const handleChange = (e) => {

    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const addStudent = async () => {

    await API.post(
      "/api/teacher/students",
      student
    );

    alert("Student Added");
  };

  return (

    <DashboardLayout>

      <h2>Add Student</h2>

      <div className="card p-4">

        <input
          className="form-control mb-3"
          name="name"
          placeholder="Name"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="rollNumber"
          placeholder="Roll Number"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="department"
          placeholder="Department"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="year"
          placeholder="Year"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="phone"
          placeholder="Phone"
          onChange={handleChange}
        />

        <textarea
          className="form-control mb-3"
          name="address"
          placeholder="Address"
          onChange={handleChange}
        />

        <button
          className="btn btn-success"
          onClick={addStudent}
        >
          Add Student
        </button>

      </div>

    </DashboardLayout>
  );
}

export default AddStudent;
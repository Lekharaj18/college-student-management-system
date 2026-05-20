import { useEffect, useState } from "react";
import API from "../services/api";
import DashboardLayout from "../layouts/DashboardLayout";

function Students() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", rollNumber: "", department: "", year: "", email: "", phone: "", address: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await API.get("/api/teacher/students");
      setStudents(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      if (editingId) {
        await API.put(`/api/teacher/students/${editingId}`, form);
      } else {
        await API.post("/api/teacher/students", form);
      }
      setForm({ name: "", rollNumber: "", department: "", year: "", email: "", phone: "", address: "" });
      setEditingId(null);
      fetchStudents();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      rollNumber: student.rollNumber,
      department: student.department,
      year: student.year,
      email: student.email,
      phone: student.phone,
      address: student.address
    });
    setEditingId(student.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      try {
        await API.delete(`/api/teacher/students/${id}`);
        fetchStudents();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <DashboardLayout>
      <h1 className="mb-4 fw-bold" style={{ color: "var(--text-primary)" }}>Students</h1>
      <div className="card p-4 mb-4">
        <h5 className="mb-3 fw-bold" style={{ color: "var(--text-primary)" }}>{editingId ? "Edit Student" : "Add Student"}</h5>
        <div className="row g-3">
          <div className="col-md-4">
            <input name="name" value={form.name} className="form-control auth-input" placeholder="Name" onChange={handleChange} />
          </div>
          <div className="col-md-4">
            <input name="rollNumber" value={form.rollNumber || ""} className="form-control auth-input" placeholder="Roll Number" onChange={handleChange} />
          </div>
          <div className="col-md-4">
            <input name="department" value={form.department || ""} className="form-control auth-input" placeholder="Department" onChange={handleChange} />
          </div>
          <div className="col-md-3">
            <input name="year" value={form.year || ""} className="form-control auth-input" placeholder="Year" onChange={handleChange} />
          </div>
          <div className="col-md-3">
            <input name="email" value={form.email || ""} className="form-control auth-input" placeholder="Email" onChange={handleChange} />
          </div>
          <div className="col-md-3">
            <input name="phone" value={form.phone || ""} className="form-control auth-input" placeholder="Phone" onChange={handleChange} />
          </div>
          <div className="col-md-3">
            <input name="address" value={form.address || ""} className="form-control auth-input" placeholder="Address" onChange={handleChange} />
          </div>
          <div className="col-12 mt-3">
            <button className="btn auth-btn text-white me-2" onClick={handleSave}>
              {editingId ? "Update Student" : "Add Student"}
            </button>
            {editingId && (
              <button className="btn btn-light ms-2 px-4 py-3 fw-bold" style={{ borderRadius: "16px" }} onClick={() => { setEditingId(null); setForm({ name: "", rollNumber: "", department: "", year: "", email: "", phone: "", address: "" }); }}>Cancel</button>
            )}
          </div>
        </div>
      </div>

      <div className="card border-0">
        <table className="table mb-0 table-hover">
          <thead style={{ backgroundColor: "#faf5ff" }}>
            <tr>
              <th>Name</th>
              <th>Roll Number</th>
              <th>Department</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.rollNumber}</td>
                <td>{s.department}</td>
                <td>{s.email}</td>
                <td>{s.phone}</td>
                <td>
                  <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(s)}>Edit</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(s.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {students.length === 0 && <tr><td colSpan="6" className="text-center py-4 text-muted">No students found</td></tr>}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}

export default Students;
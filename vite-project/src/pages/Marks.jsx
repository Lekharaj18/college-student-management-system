import { useEffect, useState } from "react";
import API from "../services/api";
import DashboardLayout from "../layouts/DashboardLayout";

function Marks() {
  const [marks, setMarks] = useState([]);
  const [form, setForm] = useState({ subject: "", marksObtained: "", maxMarks: "", semester: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchMarks();
  }, []);

  const fetchMarks = async () => {
    try {
      const response = await API.get("/api/teacher/marks");
      setMarks(response.data);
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
        await API.put(`/api/teacher/marks/${editingId}`, form);
      } else {
        await API.post("/api/teacher/marks", form);
      }
      setForm({ subject: "", marksObtained: "", maxMarks: "", semester: "" });
      setEditingId(null);
      fetchMarks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (mark) => {
    setForm({
      subject: mark.subject,
      marksObtained: mark.marksObtained,
      maxMarks: mark.maxMarks,
      semester: mark.semester
    });
    setEditingId(mark.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this mark record?")) {
      try {
        await API.delete(`/api/teacher/marks/${id}`);
        fetchMarks();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <DashboardLayout>
      <h1 className="mb-4 fw-bold" style={{ color: "var(--text-primary)" }}>Marks</h1>
      <div className="card p-4 mb-4">
        <h5 className="mb-3 fw-bold" style={{ color: "var(--text-primary)" }}>{editingId ? "Edit Marks" : "Add Marks"}</h5>
        <div className="row g-3">
          <div className="col-md-3">
            <input name="subject" value={form.subject} className="form-control auth-input" placeholder="Subject" onChange={handleChange} />
          </div>
          <div className="col-md-3">
            <input name="marksObtained" value={form.marksObtained} className="form-control auth-input" placeholder="Marks Obtained" onChange={handleChange} />
          </div>
          <div className="col-md-3">
            <input name="maxMarks" value={form.maxMarks || ""} className="form-control auth-input" placeholder="Max Marks" onChange={handleChange} />
          </div>
          <div className="col-md-3">
            <input name="semester" value={form.semester || ""} className="form-control auth-input" placeholder="Semester" onChange={handleChange} />
          </div>
          <div className="col-12 mt-3">
            <button className="btn auth-btn text-white me-2" onClick={handleSave}>
              {editingId ? "Update Marks" : "Add Marks"}
            </button>
            {editingId && (
              <button className="btn btn-light ms-2 px-4 py-3 fw-bold" style={{ borderRadius: "16px" }} onClick={() => { setEditingId(null); setForm({ subject: "", marksObtained: "", maxMarks: "", semester: "" }); }}>Cancel</button>
            )}
          </div>
        </div>
      </div>

      <div className="card border-0">
        <table className="table mb-0 table-hover">
          <thead style={{ backgroundColor: "#faf5ff" }}>
            <tr>
              <th>Subject</th>
              <th>Semester</th>
              <th>Marks Obtained</th>
              <th>Max Marks</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {marks.map((m) => (
              <tr key={m.id}>
                <td>{m.subject}</td>
                <td>{m.semester}</td>
                <td>{m.marksObtained}</td>
                <td>{m.maxMarks}</td>
                <td>
                  <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(m)}>Edit</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(m.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {marks.length === 0 && <tr><td colSpan="5" className="text-center py-4 text-muted">No marks records found</td></tr>}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}

export default Marks;
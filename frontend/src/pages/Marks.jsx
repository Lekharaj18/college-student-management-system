import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Marks() {
  const [marks, setMarks] = useState([]);
  const [students, setStudents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingMark, setEditingMark] = useState(null);
  
  const [formData, setFormData] = useState({
    subject: "",
    marksObtained: "",
    maxMarks: "",
    semester: "",
    studentId: ""
  });

  useEffect(() => {
    fetchMarks();
    fetchStudents();
  }, []);

  const fetchMarks = async () => {
    try {
      const response = await API.get("/api/teacher/marks");
      setMarks(response.data);
    } catch (error) {
      console.error("Error fetching marks:", error);
    }
  };

  const fetchStudents = async () => {
    try {
      const response = await API.get("/api/teacher/students");
      setStudents(response.data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAddClick = () => {
    setEditingMark(null);
    setFormData({ subject: "", marksObtained: "", maxMarks: "", semester: "", studentId: "" });
    setShowModal(true);
  };

  const handleEditClick = (mark) => {
    setEditingMark(mark);
    setFormData({
      subject: mark.subject,
      marksObtained: mark.marksObtained,
      maxMarks: mark.maxMarks,
      semester: mark.semester,
      studentId: mark.student ? mark.student.id : ""
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if(window.confirm("Are you sure you want to delete this marks record?")) {
      try {
        await API.delete(`/api/teacher/marks/${id}`);
        fetchMarks();
      } catch (error) {
        console.error("Error deleting mark:", error);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      subject: formData.subject,
      marksObtained: parseInt(formData.marksObtained),
      maxMarks: parseInt(formData.maxMarks),
      semester: parseInt(formData.semester),
      student: { id: parseInt(formData.studentId) }
    };

    try {
      if (editingMark) {
        await API.put(`/api/teacher/marks/${editingMark.id}`, payload);
      } else {
        await API.post("/api/teacher/marks", payload);
      }
      setShowModal(false);
      fetchMarks();
    } catch (error) {
      console.error("Error saving mark:", error);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="page-container">
        <div className="flex-between" style={{ marginBottom: "2rem" }}>
          <h1>Marks Management</h1>
          <button className="btn-primary" onClick={handleAddClick}>+ Add Mark Record</button>
        </div>

        <div className="card">
          <table style={{ width: "100%", textAlign: "left" }}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Student</th>
                <th>Subject</th>
                <th>Semester</th>
                <th>Marks Obtained</th>
                <th>Max Marks</th>
                <th>Percentage</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {marks.map((mark) => {
                const percentage = mark.maxMarks > 0 ? ((mark.marksObtained / mark.maxMarks) * 100).toFixed(2) : 0;
                return (
                  <tr key={mark.id}>
                    <td>{mark.id}</td>
                    <td>{mark.student ? `${mark.student.name} (${mark.student.rollNumber})` : "N/A"}</td>
                    <td>{mark.subject}</td>
                    <td>Semester {mark.semester}</td>
                    <td>{mark.marksObtained}</td>
                    <td>{mark.maxMarks}</td>
                    <td>
                      <span style={{
                        padding: "4px 8px",
                        borderRadius: "4px",
                        fontSize: "0.75rem",
                        fontWeight: "600",
                        backgroundColor: percentage >= 40 ? "var(--success-light)" : "var(--danger-light)",
                        color: percentage >= 40 ? "var(--success)" : "var(--danger)"
                      }}>
                        {percentage}%
                      </span>
                    </td>
                    <td>
                      <div className="flex-gap">
                        <button className="btn-secondary" onClick={() => handleEditClick(mark)}>Edit</button>
                        <button className="btn-danger" onClick={() => handleDelete(mark.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {marks.length === 0 && (
                <tr>
                  <td colSpan="8" style={{ textAlign: "center" }}>No marks records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>{editingMark ? "Edit Marks Record" : "Add Marks Record"}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Student</label>
                <select name="studentId" value={formData.studentId} onChange={handleChange} required>
                  <option value="">Select a Student</option>
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.rollNumber})</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Subject</label>
                <input type="text" name="subject" value={formData.subject} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Semester</label>
                <input type="number" name="semester" value={formData.semester} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Marks Obtained</label>
                <input type="number" name="marksObtained" value={formData.marksObtained} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Max Marks</label>
                <input type="number" name="maxMarks" value={formData.maxMarks} onChange={handleChange} required />
              </div>
              <div className="flex-gap" style={{ justifyContent: "flex-end", marginTop: "1.5rem" }}>
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary">{editingMark ? "Save Changes" : "Add Mark"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Marks;

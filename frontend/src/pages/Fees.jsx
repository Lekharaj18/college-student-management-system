import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Fees() {
  const [fees, setFees] = useState([]);
  const [students, setStudents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingFee, setEditingFee] = useState(null);
  
  const [formData, setFormData] = useState({
    totalAmount: "",
    paidAmount: "",
    paymentStatus: "",
    studentId: ""
  });

  useEffect(() => {
    fetchFees();
    fetchStudents();
  }, []);

  const fetchFees = async () => {
    try {
      const response = await API.get("/api/admin/fees");
      setFees(response.data);
    } catch (error) {
      console.error("Error fetching fees:", error);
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
    setEditingFee(null);
    setFormData({ totalAmount: "", paidAmount: "", paymentStatus: "Pending", studentId: "" });
    setShowModal(true);
  };

  const handleEditClick = (fee) => {
    setEditingFee(fee);
    setFormData({
      totalAmount: fee.totalAmount,
      paidAmount: fee.paidAmount,
      paymentStatus: fee.paymentStatus,
      studentId: fee.student ? fee.student.id : ""
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if(window.confirm("Are you sure you want to delete this fee record?")) {
      try {
        await API.delete(`/api/admin/fees/${id}`);
        fetchFees();
      } catch (error) {
        console.error("Error deleting fee:", error);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      totalAmount: parseFloat(formData.totalAmount),
      paidAmount: parseFloat(formData.paidAmount),
      paymentStatus: formData.paymentStatus,
      student: { id: parseInt(formData.studentId) }
    };

    try {
      if (editingFee) {
        await API.put(`/api/admin/fees/${editingFee.id}`, payload);
      } else {
        await API.post("/api/admin/fees", payload);
      }
      setShowModal(false);
      fetchFees();
    } catch (error) {
      console.error("Error saving fee:", error);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="page-container">
        <div className="flex-between" style={{ marginBottom: "2rem" }}>
          <h1>Fees Management</h1>
          <button className="btn-primary" onClick={handleAddClick}>+ Add Fee Record</button>
        </div>

        <div className="card">
          <table style={{ width: "100%", textAlign: "left" }}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Student</th>
                <th>Total Amount</th>
                <th>Paid Amount</th>
                <th>Due Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {fees.map((fee) => (
                <tr key={fee.id}>
                  <td>{fee.id}</td>
                  <td>{fee.student ? `${fee.student.name} (${fee.student.rollNumber})` : "N/A"}</td>
                  <td>${fee.totalAmount}</td>
                  <td>${fee.paidAmount}</td>
                  <td>${fee.dueAmount}</td>
                  <td>
                    <span style={{
                      padding: "4px 8px",
                      borderRadius: "4px",
                      fontSize: "0.75rem",
                      fontWeight: "600",
                      backgroundColor: fee.paymentStatus === "Paid" ? "var(--success-light)" : 
                                       fee.paymentStatus === "Pending" ? "var(--accent-bg)" : "var(--danger-light)",
                      color: fee.paymentStatus === "Paid" ? "var(--success)" : 
                             fee.paymentStatus === "Pending" ? "var(--accent)" : "var(--danger)"
                    }}>
                      {fee.paymentStatus}
                    </span>
                  </td>
                  <td>
                    <div className="flex-gap">
                      <button className="btn-secondary" onClick={() => handleEditClick(fee)}>Edit</button>
                      <button className="btn-danger" onClick={() => handleDelete(fee.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
              {fees.length === 0 && (
                <tr>
                  <td colSpan="7" style={{ textAlign: "center" }}>No fee records found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>{editingFee ? "Edit Fee Record" : "Add Fee Record"}</h2>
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
                <label>Total Amount</label>
                <input type="number" step="0.01" name="totalAmount" value={formData.totalAmount} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Paid Amount</label>
                <input type="number" step="0.01" name="paidAmount" value={formData.paidAmount} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Payment Status</label>
                <select name="paymentStatus" value={formData.paymentStatus} onChange={handleChange} required>
                  <option value="Pending">Pending</option>
                  <option value="Partial">Partial</option>
                  <option value="Paid">Paid</option>
                </select>
              </div>
              <div className="flex-gap" style={{ justifyContent: "flex-end", marginTop: "1.5rem" }}>
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary">{editingFee ? "Save Changes" : "Add Fee"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Fees;

import { useEffect, useState } from "react";
import API from "../services/api";
import DashboardLayout from "../layouts/DashboardLayout";

function Fees() {
  const [fees, setFees] = useState([]);
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ totalAmount: "", paidAmount: "", paymentStatus: "Pending", studentId: "" });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchFees();
    fetchStudents();
  }, []);

  const fetchFees = async () => {
    try {
      const response = await API.get("/api/admin/fees");
      setFees(response.data);
    } catch (err) {
      console.error(err);
    }
  };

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
    const payload = {
      totalAmount: parseFloat(form.totalAmount),
      paidAmount: parseFloat(form.paidAmount),
      paymentStatus: form.paymentStatus,
      student: { id: parseInt(form.studentId) }
    };

    try {
      if (editingId) {
        await API.put(`/api/admin/fees/${editingId}`, payload);
      } else {
        await API.post("/api/admin/fees", payload);
      }
      setForm({ totalAmount: "", paidAmount: "", paymentStatus: "Pending", studentId: "" });
      setEditingId(null);
      fetchFees();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (fee) => {
    setForm({
      totalAmount: fee.totalAmount,
      paidAmount: fee.paidAmount,
      paymentStatus: fee.paymentStatus,
      studentId: fee.student ? fee.student.id : ""
    });
    setEditingId(fee.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this fee record?")) {
      try {
        await API.delete(`/api/admin/fees/${id}`);
        fetchFees();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <DashboardLayout>
      <h1 className="mb-4 fw-bold" style={{ color: "var(--text-primary)" }}>Fees</h1>
      <div className="card p-4 mb-4">
        <h5 className="mb-3 fw-bold" style={{ color: "var(--text-primary)" }}>{editingId ? "Edit Fee" : "Add Fee"}</h5>
        <div className="row g-3">
          <div className="col-md-3">
            <select name="studentId" value={form.studentId} className="form-select auth-input" onChange={handleChange}>
              <option value="">Select Student</option>
              {students.map(s => <option key={s.id} value={s.id}>{s.name} ({s.rollNumber})</option>)}
            </select>
          </div>
          <div className="col-md-3">
            <input type="number" name="totalAmount" value={form.totalAmount} className="form-control auth-input" placeholder="Total Amount" onChange={handleChange} />
          </div>
          <div className="col-md-3">
            <input type="number" name="paidAmount" value={form.paidAmount} className="form-control auth-input" placeholder="Paid Amount" onChange={handleChange} />
          </div>
          <div className="col-md-3">
            <select name="paymentStatus" value={form.paymentStatus} className="form-select auth-input" onChange={handleChange}>
              <option value="Pending">Pending</option>
              <option value="Partial">Partial</option>
              <option value="Paid">Paid</option>
            </select>
          </div>
          <div className="col-12 mt-3">
            <button className="btn auth-btn text-white me-2" onClick={handleSave}>
              {editingId ? "Update Fee" : "Add Fee"}
            </button>
            {editingId && (
              <button className="btn btn-light ms-2 px-4 py-3 fw-bold" style={{ borderRadius: "16px" }} onClick={() => { setEditingId(null); setForm({ totalAmount: "", paidAmount: "", paymentStatus: "Pending", studentId: "" }); }}>Cancel</button>
            )}
          </div>
        </div>
      </div>

      <div className="card border-0">
        <table className="table mb-0 table-hover">
          <thead style={{ backgroundColor: "#faf5ff" }}>
            <tr>
              <th>Student</th>
              <th>Total</th>
              <th>Paid</th>
              <th>Due</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {fees.map((f) => (
              <tr key={f.id}>
                <td>{f.student ? `${f.student.name}` : "N/A"}</td>
                <td>{f.totalAmount}</td>
                <td>{f.paidAmount}</td>
                <td>{f.dueAmount}</td>
                <td>
                  <span className={`badge ${f.paymentStatus === 'Paid' ? 'bg-success' : f.paymentStatus === 'Partial' ? 'bg-warning text-dark' : 'bg-danger'}`}>
                    {f.paymentStatus}
                  </span>
                </td>
                <td>
                  <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(f)}>Edit</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(f.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {fees.length === 0 && <tr><td colSpan="6" className="text-center py-4 text-muted">No fee records found</td></tr>}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}

export default Fees;
import { useState } from "react";
import API from "../services/api";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "TEACHER"
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const register = async (e) => {
    e.preventDefault();
    try {
      await API.post("/api/auth/register", formData);
      alert("Registration Successful. Please Login.");
      navigate("/");
    } catch (err) {
      setError("Registration failed. Email might already exist.");
    }
  };

  return (
    <div className="auth-container d-flex justify-content-center align-items-center" style={{ height: "100vh" }}>
      <div className="card shadow-lg p-5 border-0 auth-card" style={{ width: "400px", borderRadius: "16px" }}>
        <h2 className="mb-4 text-center fw-bold" style={{ color: "var(--primary-dark)" }}>Create Account</h2>
        {error && <div className="alert alert-danger p-2">{error}</div>}
        <form onSubmit={register}>
          <div className="mb-3">
            <input name="fullName" className="form-control auth-input" placeholder="Full Name" onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <input type="email" name="email" className="form-control auth-input" placeholder="Email Address" onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <input type="password" name="password" className="form-control auth-input" placeholder="Password" onChange={handleChange} required />
          </div>
          <div className="mb-4">
            <select name="role" className="form-select auth-input" onChange={handleChange} required>
              <option value="TEACHER">Teacher</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>
          <button type="submit" className="btn w-100 auth-btn">Register</button>
        </form>
        <div className="text-center mt-4">
          <span className="text-muted" style={{ fontWeight: 500 }}>Already have an account? </span>
          <Link to="/" className="auth-link">Login here</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;

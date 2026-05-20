import { useState } from "react";
import API from "../services/api";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    try {
      const response = await API.post("/api/auth/login", { email, password });
      localStorage.setItem("token", response.data);
      navigate("/dashboard");
    } catch (err) {
      setError("Invalid Credentials");
    }
  };

  return (
    <div className="auth-container d-flex justify-content-center align-items-center" style={{ height: "100vh" }}>
      <div className="card shadow-lg p-5 border-0 auth-card" style={{ width: "400px", borderRadius: "16px" }}>
        <h2 className="mb-4 text-center fw-bold" style={{ color: "var(--primary-dark)" }}>Welcome Back</h2>
        {error && <div className="alert alert-danger p-2">{error}</div>}
        <form onSubmit={login}>
          <div className="mb-3">
            <input type="email" className="form-control auth-input" placeholder="Email Address" onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="mb-4">
            <input type="password" className="form-control auth-input" placeholder="Password" onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn w-100 auth-btn">Login</button>
        </form>
        <div className="text-center mt-4">
          <span className="text-muted" style={{ fontWeight: 500 }}>Don't have an account? </span>
          <Link to="/register" className="auth-link">Register here</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
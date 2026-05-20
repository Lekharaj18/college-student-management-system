import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: "User", email: "", initial: "U" });

  useEffect(() => {
    try {
      const token = localStorage.getItem("token");
      if (token) {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUser({
          name: payload.fullName || "User",
          email: payload.sub || "",
          initial: payload.fullName ? payload.fullName.charAt(0).toUpperCase() : "U"
        });
      }
    } catch(e) {
      console.error("Failed to parse token");
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg px-4 shadow-sm" style={{ backgroundColor: "rgba(255, 255, 255, 0.6)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.7)", height: "70px", zIndex: 10 }}>
      <div className="container-fluid d-flex justify-content-between align-items-center">
        <Link to="/dashboard" className="navbar-brand fw-bold" style={{ color: "var(--text-primary)", fontSize: "22px", letterSpacing: "-0.5px" }}>
          🎓 Student Management
        </Link>
        <div className="d-flex align-items-center">
          <div className="me-4 d-flex align-items-center">
            <div className="rounded-circle d-flex justify-content-center align-items-center fw-bold" style={{ width: "40px", height: "40px", backgroundColor: "var(--brand-light)", color: "var(--brand-primary)" }}>
              {user.initial}
            </div>
            <div className="ms-2 d-none d-md-block">
              <div className="fw-bold" style={{ fontSize: "14px", color: "var(--text-primary)" }}>{user.name}</div>
              <div className="text-muted" style={{ fontSize: "12px" }}>{user.email}</div>
            </div>
          </div>
          <button onClick={handleLogout} className="btn btn-sm text-danger fw-bold px-3 py-2" style={{ backgroundColor: "#FFE5E5", borderRadius: "10px" }}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  
  const isActive = (path) => {
    return location.pathname === path ? "nav-link active" : "nav-link";
  };

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "1rem 2rem",
      background: "rgba(255, 255, 255, 0.8)",
      backdropFilter: "blur(10px)",
      borderBottom: "1px solid var(--border)",
      boxShadow: "var(--shadow)",
      position: "sticky",
      top: 0,
      zIndex: 100
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <div style={{
          background: "var(--primary)",
          color: "white",
          width: "35px",
          height: "35px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "8px",
          fontWeight: "bold",
          fontSize: "18px"
        }}>S</div>
        <h2 style={{ margin: 0, fontSize: "1.25rem", color: "var(--primary)" }}>Student Mgmt</h2>
      </div>

      <div style={{ display: "flex", gap: "1.5rem" }}>
        <Link to="/dashboard" className={isActive("/dashboard")} style={{
          textDecoration: "none",
          color: location.pathname === "/dashboard" ? "var(--primary)" : "var(--text-h)",
          fontWeight: location.pathname === "/dashboard" ? "600" : "500",
          transition: "color 0.2s"
        }}>
          Dashboard
        </Link>
        <Link to="/students" className={isActive("/students")} style={{
          textDecoration: "none",
          color: location.pathname === "/students" ? "var(--primary)" : "var(--text-h)",
          fontWeight: location.pathname === "/students" ? "600" : "500",
          transition: "color 0.2s"
        }}>
          Students
        </Link>
        <Link to="/fees" className={isActive("/fees")} style={{
          textDecoration: "none",
          color: location.pathname === "/fees" ? "var(--primary)" : "var(--text-h)",
          fontWeight: location.pathname === "/fees" ? "600" : "500",
          transition: "color 0.2s"
        }}>
          Fees
        </Link>
        <Link to="/marks" className={isActive("/marks")} style={{
          textDecoration: "none",
          color: location.pathname === "/marks" ? "var(--primary)" : "var(--text-h)",
          fontWeight: location.pathname === "/marks" ? "600" : "500",
          transition: "color 0.2s"
        }}>
          Marks
        </Link>
      </div>

      <div>
        <Link to="/" style={{
          padding: "0.5rem 1rem",
          background: "var(--primary-light)",
          color: "var(--primary)",
          borderRadius: "6px",
          textDecoration: "none",
          fontWeight: "500",
          border: "1px solid var(--primary-border)",
          transition: "all 0.2s"
        }}>Logout</Link>
      </div>
    </nav>
  );
}

export default Navbar;
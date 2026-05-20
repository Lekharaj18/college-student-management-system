import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  const navItems = [
    { name: "Dashboard", path: "/dashboard", icon: "📊" },
    { name: "Students", path: "/students", icon: "🎓" },
    { name: "Marks", path: "/marks", icon: "📝" },
    { name: "Fees", path: "/fees", icon: "💰" }
  ];

  return (
    <div className="sidebar shadow-sm" style={{ width: "260px", minHeight: "calc(100vh - 70px)", backgroundColor: "rgba(255, 255, 255, 0.6)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", borderRight: "1px solid rgba(255,255,255,0.7)", padding: "20px" }}>
      <div className="mb-4 px-2">
        <h5 className="text-muted fw-bold" style={{ fontSize: "12px", textTransform: "uppercase", letterSpacing: "1px" }}>Main Menu</h5>
      </div>
      <ul className="list-unstyled">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <li key={item.name} className="mb-2">
              <Link
                to={item.path}
                className={`d-flex align-items-center p-3 rounded-3 text-decoration-none transition-all ${isActive ? "active-nav" : "text-muted"}`}
                style={{
                  backgroundColor: isActive ? "var(--brand-light)" : "transparent",
                  color: isActive ? "var(--brand-primary)" : "var(--text-secondary)",
                  fontWeight: isActive ? "600" : "500",
                  transition: "all 0.3s ease"
                }}
              >
                <span className="me-3 fs-5">{item.icon}</span>
                {item.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Sidebar;
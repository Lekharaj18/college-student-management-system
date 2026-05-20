import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function DashboardLayout({ children }) {
  return (
    <div className="mesh-background" style={{ minHeight: "100vh" }}>
      <Navbar />
      <div className="d-flex">
        <Sidebar />
        <div className="p-4 w-100" style={{ overflowY: "auto", height: "calc(100vh - 70px)" }}>
          <div className="container-fluid p-0 max-w-7xl mx-auto">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;
import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import API from "../services/api";

function Dashboard() {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalFees: 0,
    totalMarksEntries: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await API.get("/api/dashboard");
      setStats(response.data);
    } catch(err) {
      console.error(err);
    }
  };

  return (
    <DashboardLayout>
      <h1 className="mb-4">Dashboard</h1>
      <div className="row g-4 mt-2">
        <div className="col-md-4">
          <div className="card shadow-sm border-0 p-4" style={{ backgroundColor: "#faf5ff" }}>
            <h3 className="text-muted" style={{ fontSize: "1.2rem" }}>Total Students</h3>
            <h1 style={{ color: "#9f7aea" }}>{stats.totalStudents}</h1>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm border-0 p-4" style={{ backgroundColor: "#f0fff4" }}>
            <h3 className="text-muted" style={{ fontSize: "1.2rem" }}>Total Fees Records</h3>
            <h1 style={{ color: "#48bb78" }}>{stats.totalFees}</h1>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm border-0 p-4" style={{ backgroundColor: "#fff5f5" }}>
            <h3 className="text-muted" style={{ fontSize: "1.2rem" }}>Total Marks Entries</h3>
            <h1 style={{ color: "#f56565" }}>{stats.totalMarksEntries}</h1>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;
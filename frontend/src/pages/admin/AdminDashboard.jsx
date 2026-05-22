import React, { useEffect, useState } from "react";
import { getAnalytics } from "../../services/adminService";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  const [analytics, setAnalytics] = useState({
    totalUsers: 0,
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0
  });

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const data = await getAnalytics();
        setAnalytics(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchAnalytics();
  }, []);

  return (
    <div className="container">
      <h1>Admin Dashboard</h1>

      <div className="card">
        <h3>Total Users: {analytics.totalUsers}</h3>
        <h3>Total Tasks: {analytics.totalTasks}</h3>
        <h3>Completed Tasks: {analytics.completedTasks}</h3>
        <h3>Pending Tasks: {analytics.pendingTasks}</h3>
      </div>

      <br />

      <Link to="/admin/users">
        <button>User Management</button>
      </Link>

      <Link to="/admin/tasks" style={{ marginLeft: "10px" }}>
        <button>Task Monitoring</button>
      </Link>

      <Link to="/admin/logs" style={{ marginLeft: "10px" }}>
        <button>Activity Logs</button>
      </Link>
    </div>
  );
};

export default AdminDashboard;
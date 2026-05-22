import React from "react";
import { Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="container">
      <div className="card">
        <h1>Welcome, {user?.name}</h1>
        <p>Role: {user?.role}</p>

        <br />

        <Link to="/tasks">
          <button>My Tasks</button>
        </Link>

        <Link to="/profile" style={{ marginLeft: "10px" }}>
          <button>Profile</button>
        </Link>

        {user?.role === "Admin" && (
          <Link to="/admin" style={{ marginLeft: "10px" }}>
            <button>Admin Dashboard</button>
          </Link>
        )}

        <br /><br />

        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
};

export default Dashboard;
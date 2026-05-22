import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const AdminSidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div
      style={{
        width: "250px",
        background: "#111827",
        color: "white",
        padding: "20px",
        minHeight: "100vh"
      }}
    >
      <h2>Admin Panel</h2>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          marginTop: "20px"
        }}
      >
        <Link to="/admin">Dashboard</Link>
        <Link to="/admin/users">Users</Link>
        <Link to="/admin/tasks">Tasks</Link>
        <Link to="/admin/logs">Logs</Link>

        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
};

export default AdminSidebar;
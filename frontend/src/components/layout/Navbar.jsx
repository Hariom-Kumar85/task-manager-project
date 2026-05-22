import React from "react";
import { Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <div className="navbar">
      <Link to="/">Dashboard</Link>

      {user && (
        <>
          <Link to="/tasks">My Tasks</Link>
          <Link to="/profile">Profile</Link>

          {user.role === "Admin" && (
            <Link to="/admin">Admin</Link>
          )}

          <button
            onClick={logout}
            style={{ marginLeft: "20px" }}
          >
            Logout
          </button>
        </>
      )}

      {!user && (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </>
      )}
    </div>
  );
};

export default Navbar;
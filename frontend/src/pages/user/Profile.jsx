import React from "react";
import useAuth from "../../hooks/useAuth";

const Profile = () => {
  const { user, logout } = useAuth();

  return (
    <div className="container">
      <div className="card">
        <h2>User Profile</h2>

        <p><strong>Name:</strong> {user?.name}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Role:</strong> {user?.role}</p>
        <p><strong>Status:</strong> {user?.status}</p>

        <br />

        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
};

export default Profile;
import React, { useEffect, useState } from "react";
import {
  getAllUsers,
  deleteUser,
  updateUserStatus
} from "../../services/adminService";

const UserManagement = () => {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const data = await getAllUsers();
      setUsers(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      fetchUsers();
    } catch (error) {
      console.error(error);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateUserStatus(id, status);
      fetchUsers();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container">
      <h2>User Management</h2>

      {users.map((user) => (
        <div key={user._id} className="card">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> {user.role}</p>
          <p><strong>Status:</strong> {user.status}</p>

          <button onClick={() => handleDelete(user._id)}>
            Delete
          </button>

          <button
            style={{ marginLeft: "10px" }}
            onClick={() =>
              handleStatusChange(
                user._id,
                user.status === "Active" ? "Inactive" : "Active"
              )
            }
          >
            Toggle Status
          </button>
        </div>
      ))}
    </div>
  );
};

export default UserManagement;
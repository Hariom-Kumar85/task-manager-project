import React from "react";

const UserTable = ({ users }) => {
  return (
    <div>
      {users.map((user) => (
        <div key={user._id} className="card">
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
          <p>Role: {user.role}</p>
          <p>Status: {user.status}</p>
        </div>
      ))}
    </div>
  );
};

export default UserTable;
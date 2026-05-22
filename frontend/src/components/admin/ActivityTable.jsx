import React from "react";

const ActivityTable = ({ logs }) => {
  return (
    <div>
      {logs.map((log) => (
        <div key={log._id} className="card">
          <p>User: {log.user?.name}</p>
          <p>Action: {log.action}</p>
          <p>Task: {log.task?.title || "N/A"}</p>
        </div>
      ))}
    </div>
  );
};

export default ActivityTable;
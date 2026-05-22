import React, { useEffect, useState } from "react";
import { getActivityLogs } from "../../services/activityService";

const ActivityLogs = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const data = await getActivityLogs();
        setLogs(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchLogs();
  }, []);

  return (
    <div className="container">
      <h2>Activity Logs</h2>

      {logs.map((log) => (
        <div key={log._id} className="card">
          <p><strong>User:</strong> {log.user?.name}</p>
          <p><strong>Action:</strong> {log.action}</p>
          <p><strong>Task:</strong> {log.task?.title || "N/A"}</p>
          <p><strong>Time:</strong> {new Date(log.createdAt).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
};

export default ActivityLogs;
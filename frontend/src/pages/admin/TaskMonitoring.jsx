import React, { useEffect, useState } from "react";
import { getAllTasks } from "../../services/adminService";

const TaskMonitoring = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const data = await getAllTasks();
        setTasks(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchTasks();
  }, []);

  return (
    <div className="container">
      <h2>Task Monitoring</h2>

      {tasks.map((task) => (
        <div key={task._id} className="card">
          <p><strong>Title:</strong> {task.title}</p>
          <p><strong>Description:</strong> {task.description}</p>
          <p><strong>Status:</strong> {task.status}</p>
          <p><strong>User:</strong> {task.user?.name}</p>
        </div>
      ))}
    </div>
  );
};

export default TaskMonitoring;
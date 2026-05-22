import React from "react";

const TaskTable = ({ tasks }) => {
  return (
    <div>
      {tasks.map((task) => (
        <div key={task._id} className="card">
          <p>Title: {task.title}</p>
          <p>Status: {task.status}</p>
          <p>User: {task.user?.name}</p>
        </div>
      ))}
    </div>
  );
};

export default TaskTable;
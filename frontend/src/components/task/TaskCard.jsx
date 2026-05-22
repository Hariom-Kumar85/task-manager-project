import React from "react";

const TaskCard = ({ task, onDelete }) => {
  return (
    <div className="card">
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p>Status: {task.status}</p>

      {onDelete && (
        <button onClick={() => onDelete(task._id)}>
          Delete
        </button>
      )}
    </div>
  );
};

export default TaskCard;
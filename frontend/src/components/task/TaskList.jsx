import React from "react";
import TaskCard from "./TaskCard";

const TaskList = ({ tasks, onDelete }) => {
  if (!tasks.length) {
    return <p>No tasks available</p>;
  }

  return (
    <>
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onDelete={onDelete}
        />
      ))}
    </>
  );
};

export default TaskList;
import React from 'react';
import { Task } from '../types/Task';

interface TaskCardProps {
  task: Task;
  onToggle: (id: number) => void;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onToggle }) => {
  return (
    <div className="task-card">
      <div className="task-content">
        <h3>{task.title}</h3>
        <p>{task.description}</p>
      </div>
      <button 
        className="done-btn"
        onClick={() => onToggle(task.id)}
      >
        Done
      </button>
    </div>
  );
};

export default TaskCard;
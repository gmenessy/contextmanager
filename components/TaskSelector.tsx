
import React from 'react';
import { Task } from '../types';

interface TaskSelectorProps {
  tasks: Task[];
  onSelect: (taskName: string) => void;
  selectedTaskName: string;
}

const TaskSelector: React.FC<TaskSelectorProps> = ({ tasks, onSelect, selectedTaskName }) => {
  return (
    <div className="flex flex-col items-center">
      <label htmlFor="task-selector" className="sr-only">Select a task</label>
      <select
        id="task-selector"
        value={selectedTaskName}
        onChange={(e) => onSelect(e.target.value)}
        className="block w-full max-w-md bg-gray-800 border border-gray-600 rounded-md shadow-sm py-3 px-4 text-gray-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 text-base"
      >
        <option value="" disabled>-- Select a Task --</option>
        {tasks.map((task) => (
          <option key={task.name} value={task.name}>
            {task.displayName}
          </option>
        ))}
      </select>
    </div>
  );
};

export default TaskSelector;

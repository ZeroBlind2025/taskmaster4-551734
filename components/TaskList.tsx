```tsx
import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import axios from 'axios';

interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const TaskList: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await axios.get<Task[]>('/api/tasks');
        setTasks(response.data);
      } catch (err) {
        setError('Failed to load tasks');
      }
    };

    fetchTasks();
  }, []);

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Task List</h1>
      {error && <p className="text-red-500">{error}</p>}
      <ul className="space-y-4">
        {tasks.map((task) => (
          <li
            key={task.id}
            className={`p-4 border rounded-lg shadow-sm ${
              task.completed ? 'bg-green-100' : 'bg-white'
            }`}
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">{task.title}</h2>
              <span
                className={`px-2 py-1 text-sm rounded ${
                  task.completed ? 'bg-green-500 text-white' : 'bg-gray-300'
                }`}
              >
                {task.completed ? 'Completed' : 'Pending'}
              </span>
            </div>
            {task.description && <p className="mt-2 text-gray-700">{task.description}</p>}
            {task.dueDate && (
              <p className="mt-2 text-sm text-gray-500">
                Due: {format(new Date(task.dueDate), 'MMMM dd, yyyy')}
              </p>
            )}
            <p className="mt-2 text-xs text-gray-400">
              Created: {format(new Date(task.createdAt), 'MMMM dd, yyyy')}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
```
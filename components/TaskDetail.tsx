```tsx
import React from 'react';
import { format } from 'date-fns';

type TaskDetailProps = {
  task: {
    id: string;
    title: string;
    description?: string;
    completed: boolean;
    dueDate?: Date;
    createdAt: Date;
    updatedAt: Date;
  };
};

const TaskDetail: React.FC<TaskDetailProps> = ({ task }) => {
  if (!task) {
    return <div className="text-red-500">Error: Task not found</div>;
  }

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow-md rounded-lg">
      <h1 className="text-2xl font-bold mb-4">{task.title}</h1>
      {task.description && (
        <p className="text-gray-700 mb-4">{task.description}</p>
      )}
      <div className="flex items-center mb-4">
        <span
          className={`inline-block px-3 py-1 text-sm font-semibold rounded-full ${
            task.completed ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'
          }`}
        >
          {task.completed ? 'Completed' : 'Pending'}
        </span>
      </div>
      {task.dueDate && (
        <div className="mb-4">
          <span className="font-semibold">Due Date: </span>
          <span>{format(new Date(task.dueDate), 'PPP')}</span>
        </div>
      )}
      <div className="text-sm text-gray-500">
        <p>
          <span className="font-semibold">Created At: </span>
          {format(new Date(task.createdAt), 'PPPpp')}
        </p>
        <p>
          <span className="font-semibold">Updated At: </span>
          {format(new Date(task.updatedAt), 'PPPpp')}
        </p>
      </div>
    </div>
  );
};

export default TaskDetail;
```
```tsx
import React from 'react';
import { format } from 'date-fns';

interface TaskItemProps {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const TaskItem: React.FC<TaskItemProps> = ({
  id,
  title,
  description,
  completed,
  dueDate,
  createdAt,
  updatedAt,
}) => {
  return (
    <div
      className={`p-4 mb-4 border rounded-lg shadow-sm transition-colors ${
        completed ? 'bg-green-100 border-green-300' : 'bg-white border-gray-300'
      }`}
      role="listitem"
      aria-labelledby={`task-title-${id}`}
    >
      <div className="flex justify-between items-center">
        <h3
          id={`task-title-${id}`}
          className={`text-lg font-semibold ${
            completed ? 'line-through text-gray-500' : 'text-gray-900'
          }`}
        >
          {title}
        </h3>
        <span
          className={`text-sm ${
            completed ? 'text-green-600' : 'text-red-600'
          }`}
        >
          {completed ? 'Completed' : 'Pending'}
        </span>
      </div>
      {description && (
        <p className="mt-2 text-sm text-gray-700">{description}</p>
      )}
      <div className="mt-4 text-xs text-gray-500">
        <p>Created: {format(new Date(createdAt), 'PPP')}</p>
        <p>Updated: {format(new Date(updatedAt), 'PPP')}</p>
        {dueDate && <p>Due: {format(new Date(dueDate), 'PPP')}</p>}
      </div>
    </div>
  );
};

export default TaskItem;
```
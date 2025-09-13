```typescript
import { MongoClient } from 'mongodb';
import { Logger } from './logger'; // Assume a logger module is available
import { validateTask } from './validators'; // Assume a validator module is available

const MONGO_URI = process.env.MONGO_URI || 'your-mongo-uri';
const DB_NAME = 'TaskMaster4';
const TASK_COLLECTION = 'tasks';
const REMINDER_DAYS_BEFORE = 3;

async function sendTaskDueDateReminders() {
  const client = new MongoClient(MONGO_URI);
  const logger = new Logger();

  try {
    await client.connect();
    const db = client.db(DB_NAME);
    const tasksCollection = db.collection(TASK_COLLECTION);

    const currentDate = new Date();
    const reminderDate = new Date(currentDate);
    reminderDate.setDate(currentDate.getDate() + REMINDER_DAYS_BEFORE);

    const tasks = await tasksCollection.find({
      completed: false,
      dueDate: { $lte: reminderDate, $gte: currentDate }
    }).toArray();

    tasks.forEach(task => {
      if (validateTask(task)) {
        sendReminder(task);
      } else {
        logger.error(`Invalid task data: ${JSON.stringify(task)}`);
      }
    });

  } catch (error) {
    logger.error(`Error sending task due date reminders: ${error.message}`);
  } finally {
    await client.close();
  }
}

function sendReminder(task: any) {
  // Placeholder for sending reminder logic
  console.log(`Reminder: Task "${task.title}" is due on ${task.dueDate}`);
}

// Schedule the reminder function to run daily
setInterval(sendTaskDueDateReminders, 24 * 60 * 60 * 1000);
```

```typescript
// validators.ts
export function validateTask(task: any): boolean {
  if (!task || typeof task !== 'object') return false;
  if (typeof task.id !== 'string' || typeof task.title !== 'string') return false;
  if (typeof task.completed !== 'boolean') return false;
  if (task.dueDate && !(task.dueDate instanceof Date)) return false;
  if (!(task.createdAt instanceof Date) || !(task.updatedAt instanceof Date)) return false;
  return true;
}
```

```typescript
// logger.ts
export class Logger {
  info(message: string) {
    console.log(`INFO: ${message}`);
  }

  error(message: string) {
    console.error(`ERROR: ${message}`);
  }
}
```
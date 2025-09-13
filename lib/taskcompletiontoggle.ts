```typescript
import { NextApiRequest, NextApiResponse } from 'next';
import { MongoClient, ObjectId } from 'mongodb';
import { Logger } from './logger'; // Assume a logger utility is available

const MONGODB_URI = process.env.MONGODB_URI || '';
const MONGODB_DB = process.env.MONGODB_DB || 'TaskMaster4';

let cachedClient: MongoClient | null = null;

async function connectToDatabase() {
  if (cachedClient) {
    return cachedClient;
  }
  const client = new MongoClient(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  await client.connect();
  cachedClient = client;
  return client;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'PATCH') {
    res.setHeader('Allow', ['PATCH']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  const { id } = req.query;

  if (!id || typeof id !== 'string') {
    Logger.error('Invalid task ID');
    return res.status(400).json({ error: 'Invalid task ID' });
  }

  try {
    const client = await connectToDatabase();
    const db = client.db(MONGODB_DB);
    const tasksCollection = db.collection('tasks');

    const task = await tasksCollection.findOne({ _id: new ObjectId(id) });

    if (!task) {
      Logger.warn(`Task not found with ID: ${id}`);
      return res.status(404).json({ error: 'Task not found' });
    }

    const updatedTask = await tasksCollection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      {
        $set: {
          completed: !task.completed,
          updatedAt: new Date(),
        },
      },
      { returnDocument: 'after' }
    );

    if (!updatedTask.value) {
      Logger.error(`Failed to update task with ID: ${id}`);
      return res.status(500).json({ error: 'Failed to update task' });
    }

    Logger.info(`Task with ID: ${id} completion status toggled to ${updatedTask.value.completed}`);
    return res.status(200).json(updatedTask.value);
  } catch (error) {
    Logger.error(`Error toggling task completion: ${error.message}`);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}
```
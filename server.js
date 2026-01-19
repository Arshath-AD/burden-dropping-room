import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;
const DB_FILE = path.join(__dirname, 'tasks.json');

app.use(cors());
app.use(express.json());

// Initialize DB if not exists
if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify([], null, 2));
}

const readData = () => {
    try {
        const data = fs.readFileSync(DB_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

const writeData = (data) => {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

app.get('/api/tasks', (req, res) => {
    const tasks = readData();
    res.json(tasks);
});

app.post('/api/tasks', (req, res) => {
    const tasks = readData();
    const newTask = {
        id: Date.now().toString(),
        ...req.body, // { content, category }
        createdAt: new Date().toISOString(),
        status: 'pending', // pending, completed, ignored, red
        completedAt: null,
    };
    tasks.push(newTask);
    writeData(tasks);
    res.json(newTask);
});

app.put('/api/tasks/:id', (req, res) => {
    const { id } = req.params;
    const updates = req.body;
    let tasks = readData();
    let taskIndex = tasks.findIndex(t => t.id === id);
    if (taskIndex > -1) {
        tasks[taskIndex] = { ...tasks[taskIndex], ...updates };
        writeData(tasks);
        res.json(tasks[taskIndex]);
    } else {
        res.status(404).json({ error: 'Task not found' });
    }
});

app.delete('/api/tasks/:id', (req, res) => {
    const { id } = req.params;
    let tasks = readData();
    const newTasks = tasks.filter(t => t.id !== id);
    if (tasks.length !== newTasks.length) {
        writeData(newTasks);
        res.json({ message: 'Task deleted' });
    } else {
        res.status(404).json({ error: 'Task not found' });
    }
});

app.delete('/api/cleanup', (req, res) => {
    console.log('Running cleanup...');
    let tasks = readData();
    const now = new Date();
    const filteredTasks = tasks.filter(t => {
        if (t.status === 'completed' || t.status === 'ignored') {
            const completedAt = new Date(t.completedAt || t.createdAt);
            // If no completedAt, use createdAt (should exist for sticky ignored items maybe?)
            // Better: updates should set completedAt when status changes.

            const diffTime = Math.abs(now.getTime() - completedAt.getTime());
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            // If > 7 days, delete
            return diffDays <= 7;
        }
        return true;
    });

    if (filteredTasks.length !== tasks.length) {
        writeData(filteredTasks);
    }
    res.json({ message: 'Cleanup done', count: tasks.length - filteredTasks.length });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

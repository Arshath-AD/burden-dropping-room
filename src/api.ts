import axios from 'axios';

const API_URL = '/api/tasks';

export interface Task {
    id: string;
    content: string;
    category: string;
    status: 'pending' | 'completed' | 'ignored' | 'red';
    createdAt: string;
    completedAt?: string | null;
}

const isElectron = () => {
    return typeof window !== 'undefined' && window.electron !== undefined;
};

export const fetchTasks = async (): Promise<Task[]> => {
    if (isElectron()) {
        return await window.electron.tasks.read();
    }
    const response = await axios.get(API_URL);
    return response.data;
};

export const createTask = async (content: string, category: string): Promise<Task> => {
    if (isElectron()) {
        return await window.electron.tasks.create({ content, category });
    }
    const response = await axios.post(API_URL, { content, category });
    return response.data;
};

export const updateTask = async (id: string, updates: Partial<Task>): Promise<Task> => {
    if (isElectron()) {
        return await window.electron.tasks.update(id, updates);
    }
    const response = await axios.put(`${API_URL}/${id}`, updates);
    return response.data;
};

export const deleteTask = async (id: string) => {
    if (isElectron()) {
        await window.electron.tasks.delete(id);
        return;
    }
    await axios.delete(`${API_URL}/${id}`);
};

export const cleanupTasks = async () => {
    if (isElectron()) {
        // Implement simple cleanup logic for local files if needed, or just skip for now as server logic was complex
        // For now we'll fetch all tasks and delete old ones manually here or in main process
        // Let's implement a basic cleanup via delete for now
        const tasks = await window.electron.tasks.read();
        const now = new Date();
        for (const t of tasks) {
            if (t.status === 'completed' || t.status === 'ignored') {
                const completedAt = new Date(t.completedAt || t.createdAt);
                const diffTime = Math.abs(now.getTime() - completedAt.getTime());
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                if (diffDays > 7) {
                    await window.electron.tasks.delete(t.id);
                }
            }
        }
        return;
    }
    await axios.delete('/api/cleanup');
};

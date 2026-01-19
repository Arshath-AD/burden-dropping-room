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

export const fetchTasks = async (): Promise<Task[]> => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const createTask = async (content: string, category: string): Promise<Task> => {
    const response = await axios.post(API_URL, { content, category });
    return response.data;
};

export const updateTask = async (id: string, updates: Partial<Task>): Promise<Task> => {
    const response = await axios.put(`${API_URL}/${id}`, updates);
    return response.data;
};

export const deleteTask = async (id: string) => {
    await axios.delete(`${API_URL}/${id}`);
};

export const cleanupTasks = async () => {
    await axios.delete('/api/cleanup');
};

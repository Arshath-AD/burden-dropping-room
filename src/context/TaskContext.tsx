import React, { createContext, useContext, useEffect, useState } from 'react';
import { type Task, fetchTasks, createTask, updateTask, cleanupTasks, deleteTask as apiDeleteTask } from '../api';

interface TaskContextType {
    tasks: Task[];
    addTask: (content: string, category: string) => Promise<void>;
    completeTask: (id: string) => Promise<void>;
    ignoreTask: (id: string) => Promise<void>;
    deleteTask: (id: string) => Promise<void>;
    updateTaskContent: (id: string, content: string) => Promise<void>;
    refreshTasks: () => Promise<void>;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [tasks, setTasks] = useState<Task[]>([]);

    const loadTasks = async () => {
        try {
            const data = await fetchTasks();
            setTasks(data);
        } catch (error) {
            console.error('Failed to load tasks', error);
        }
    };

    useEffect(() => {
        loadTasks();
        // Periodically cleanup and check times
        const interval = setInterval(async () => {
            await cleanupTasks();
            // Also check for "red" status locally or trigger backend sync
            // For simplicity, we'll reload which might trigger backend updates if backend had logic
            // But our backend has cleanup logic in DELETE. 
            // We should also check for "red" status (2 days idle)
            // Let's rely on frontend for "red" visual calculation or backend update?
            // Let's do frontend visual calculation for RED to keep it responsive, 
            // but actual status update in DB would be better.
            // For now, reload to get fresh state if backend handles it.
            loadTasks();
        }, 60000); // Check every minute
        return () => clearInterval(interval);
    }, []);

    const addTask = async (content: string, category: string) => {
        const newTask = await createTask(content, category);
        setTasks(prev => [...prev, newTask]);
    };

    const completeTask = async (id: string) => {
        // Optimistic update
        setTasks(prev => prev.map(t => t.id === id ? { ...t, status: 'completed', completedAt: new Date().toISOString() } : t));
        await updateTask(id, { status: 'completed', completedAt: new Date().toISOString() });
        loadTasks();
    };

    const ignoreTask = async (id: string) => {
        // Optimistic update
        setTasks(prev => prev.map(t => t.id === id ? { ...t, status: 'ignored', completedAt: new Date().toISOString() } : t));
        await updateTask(id, { status: 'ignored', completedAt: new Date().toISOString() });
        loadTasks();
    };

    const deleteTask = async (id: string) => {
        setTasks(prev => prev.filter(t => t.id !== id));
        await apiDeleteTask(id);
    };

    const updateTaskContent = async (id: string, content: string) => {
        setTasks(prev => prev.map(t => t.id === id ? { ...t, content } : t));
        await updateTask(id, { content });
    };

    return (
        <TaskContext.Provider value={{ tasks, addTask, completeTask, ignoreTask, deleteTask, updateTaskContent, refreshTasks: loadTasks }}>
            {children}
        </TaskContext.Provider>
    );
};

export const useTasks = () => {
    const context = useContext(TaskContext);
    if (!context) throw new Error('useTasks must be used within a TaskProvider');
    return context;
};

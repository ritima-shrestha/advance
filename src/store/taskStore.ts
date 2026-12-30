import { create } from 'zustand';
import type { Task } from '../types/Task';
import { fetchTasks } from '../services/taskService';

interface TaskStore {
    tasks: Task[];
    loading: boolean;
    error: string | null;
    loadTasks: () => Promise<void>;
}

export const useTaskStore = create<TaskStore>((set) => ({
    tasks: [],
    loading: false,
    error: null,

    loadTasks: async () => {
        set({ loading: true, error: null });

        try {
            const tasks = await fetchTasks();

            set({
                tasks,
                loading: false
            });
        } catch (error) {
            set({
                error: error instanceof Error
                    ? error.message
                    : 'Unable to load tasks',
                loading: false
            });
        }
    }
}));
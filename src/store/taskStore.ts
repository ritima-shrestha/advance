import { create } from 'zustand';
import type { Task } from '../types/Task';
import { fetchTasks } from '../services/taskService';

interface TaskStore {
    tasks: Task[];
    loading: boolean;
    loaded: boolean;
    error: string | null;
    loadTasks: () => Promise<void>;
    addTask: (task: Omit<Task, 'id'>) => void;
}

export const useTaskStore = create<TaskStore>((set, get) => ({
    tasks: [],
    loading: false,
    loaded: false,
    error: null,

    loadTasks: async () => {
        if (get().loaded || get().loading) return;

        set({ loading: true, error: null });

        try {
            const tasks = await fetchTasks();

            set({ tasks, loading: false, loaded: true });
        } catch (error) {
            set({
                error: error instanceof Error
                    ? error.message
                    : 'Unable to load tasks',
                loading: false
            });
        }
    },

    addTask: (task) => {
        set(state => ({
            tasks: [
                ...state.tasks,
                {
                    ...task,
                    id: Math.max(0, ...state.tasks.map(t => t.id)) + 1
                }
            ]
        }));
    }
}));
import type { Task } from '../types/Task';

export async function fetchTasks(): Promise<Task[]> {
    const response = await fetch(
        `${import.meta.env.BASE_URL}data/tasks.json`
    );

    if (!response.ok) {
        throw new Error('Failed to fetch tasks');
    }

    const tasks: Task[] = await response.json();

    return tasks;
}
import { useEffect } from 'react';
import { useTaskStore } from '../store/taskStore';

export default function Tasks() {
    const { tasks, loading, error, loadTasks } = useTaskStore();

    useEffect(() => {
        loadTasks();
    }, [loadTasks]);

    if (loading) {
        return <p>Loading tasks...</p>;
    }

    if (error) {
        return <p role="alert">{error}</p>;
    }

    return (
        <div>
            <h1>All Tasks</h1>
            <p>Total tasks: {tasks.length}</p>

            {tasks.length === 0 ? (
                <p>No tasks available.</p>
            ) : (
                <div className="task-list">
                    {tasks.map(task => (
                        <article key={task.id} className="task-card">
                            <h2>{task.title}</h2>
                            <p>{task.description}</p>
                            <p>Category: {task.category}</p>
                            <p>Due Date: {task.dueDate}</p>
                            <p>Priority: {task.priority}</p>
                            <p>Status: {task.status}</p>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}
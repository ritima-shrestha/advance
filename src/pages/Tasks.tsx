import { useEffect } from 'react';
import { useTaskStore } from '../store/taskStore';
import TaskCard from '../components/TaskCard';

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
                        <TaskCard key={task.id} task={task} />
                    ))}
                </div>
            )}
        </div>
    );
}
import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTaskStore } from '../store/taskStore';

export default function TaskDetails() {
    const { id } = useParams();
    const { tasks, loaded, error, loadTasks } = useTaskStore();

    useEffect(() => {
        loadTasks();
    }, [loadTasks]);

    const task = tasks.find(task => task.id === Number(id));

    if (error) return <p role="alert">{error}</p>;

    if (!loaded) return <p>Loading task...</p>;

    if (!task) {
        return (
            <div>
                <h1>Task not found</h1>
                <Link to="/tasks">Back to All Tasks</Link>
            </div>
        );
    }

    return (
        <div className="task-details">
            <h1>{task.title}</h1>
            <p>{task.description}</p>
            <p>Category: {task.category}</p>
            <p>Due Date: {task.dueDate}</p>
            <p>Priority: {task.priority}</p>
            <p>Status: {task.status}</p>

            <Link to="/tasks">Back to All Tasks</Link>
        </div>
    );
}
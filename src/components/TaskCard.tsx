import { Link } from 'react-router-dom';
import type { Task } from '../types/Task';

interface TaskCardProps {
    task: Task;
}

export default function TaskCard({ task }: TaskCardProps) {
    return (
        <article className="task-card">
            <h2>{task.title}</h2>
            <p>{task.description}</p>
            <p>Category: {task.category}</p>
            <p>Due Date: {task.dueDate}</p>
            <p>Priority: {task.priority}</p>
            <p>Status: {task.status}</p>

            <Link to={`/tasks/${task.id}`}>
                View Details
            </Link>
        </article>
    );
}
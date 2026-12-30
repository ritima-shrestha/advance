import { useEffect } from 'react';
import { useTaskStore } from '../store/taskStore';

export default function Dashboard() {
    const { tasks, loading, error, loadTasks } = useTaskStore();

    useEffect(() => {
        loadTasks();
    }, [loadTasks]);

    const completed = tasks.filter(
        task => task.status === 'Completed'
    ).length;

    const pending = tasks.filter(
        task => task.status === 'Pending'
    ).length;

    const inProgress = tasks.filter(
        task => task.status === 'In Progress'
    ).length;

    if (loading) {
        return <p>Loading tasks...</p>;
    }

    if (error) {
        return <p role="alert">{error}</p>;
    }

    return (
        <div>
            <h1>Dashboard</h1>
            <p>Welcome to your Personal Task Manager.</p>

            <div className="statistics">
                <div>
                    <h2>Total Tasks</h2>
                    <p>{tasks.length}</p>
                </div>

                <div>
                    <h2>Pending</h2>
                    <p>{pending}</p>
                </div>

                <div>
                    <h2>In Progress</h2>
                    <p>{inProgress}</p>
                </div>

                <div>
                    <h2>Completed</h2>
                    <p>{completed}</p>
                </div>
            </div>
        </div>
    );
}
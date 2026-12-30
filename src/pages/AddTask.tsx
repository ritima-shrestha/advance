import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTaskStore } from '../store/taskStore';
import type { Priority } from '../types/Task';

export default function AddTask() {
    const navigate = useNavigate();
    const { addTask, loadTasks, loaded, error } = useTaskStore();

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [priority, setPriority] = useState<Priority>('Medium');
    const [category, setCategory] = useState('');

    useEffect(() => {
        loadTasks();
    }, [loadTasks]);

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!title.trim() || !description.trim() || !category.trim()) {
            return;
        }

        addTask({
            title: title.trim(),
            description: description.trim(),
            dueDate,
            priority,
            category: category.trim(),
            status: 'Pending'
        });

        navigate('/tasks');
    }

    if (error) return <p role="alert">{error}</p>;
    if (!loaded) return <p>Loading tasks...</p>;

    return (
        <div>
            <h1>Add Task</h1>

            <form onSubmit={handleSubmit}>
                <label htmlFor="title">Task Title</label>
                <input
                    id="title"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    required
                    minLength={3}
                />

                <label htmlFor="description">Description</label>
                <textarea
                    id="description"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    required
                />

                <label htmlFor="dueDate">Due Date</label>
                <input
                    id="dueDate"
                    type="date"
                    value={dueDate}
                    onChange={e => setDueDate(e.target.value)}
                    required
                />

                <label htmlFor="priority">Priority</label>
                <select
                    id="priority"
                    value={priority}
                    onChange={e => setPriority(e.target.value as Priority)}
                >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                </select>

                <label htmlFor="category">Category</label>
                <input
                    id="category"
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                    required
                />

                <button type="submit">Add Task</button>
            </form>
        </div>
    );
}
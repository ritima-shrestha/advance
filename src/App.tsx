import { HashRouter, Routes, Route, NavLink } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import AddTask from './pages/AddTask';
import Login from './pages/Login';
import './App.css';

function App() {
    return (
        <HashRouter>
            <header>
                <h1>Personal Task Manager</h1>

                <nav>
                    <NavLink to="/">Dashboard</NavLink>
                    <NavLink to="/tasks">All Tasks</NavLink>
                    <NavLink to="/add-task">Add Task</NavLink>
                    <NavLink to="/login">Login</NavLink>
                </nav>
            </header>

            <main>
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/tasks" element={<Tasks />} />
                    <Route path="/add-task" element={<AddTask />} />
                    <Route path="/login" element={<Login />} />
                </Routes>
            </main>
        </HashRouter>
    );
}

export default App;
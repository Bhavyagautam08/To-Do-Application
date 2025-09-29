import React, { useState, useEffect } from 'react';
import './ToDo.css';

const ToDo = () => {
    const [input, setInput] = useState('');
    const [tasks, setTasks] = useState([]);
    const [dateTime, setDateTime] = useState('');

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date();
            setDateTime(`${now.toLocaleDateString()} - ${now.toLocaleTimeString()}`);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    const handleInput = (value) => setInput(value);

    const handleInputValue = (event) => {
        event.preventDefault();
        if (!input) return;
        if (tasks.includes(input)) {
            setInput('');
            return;
        }
        setTasks((prev) => [...prev, input]);
        setInput('');
    };

    // Delete a single task
    const handleDelete = (index) => {
        setTasks(tasks.filter((_, idx) => idx !== index));
    };

    // Clear all tasks
    const handleClearAll = () => {
        setTasks([]);
    };

    return (
        <section className="main">
            <div className="main-container">
                <header>
                    <h1 className="heading">Todo List</h1>
                    <h2 className="datetime">{dateTime}</h2>
                </header>
                <form onSubmit={handleInputValue}>
                    <div className="input-group">
                        <input
                            type="text"
                            onChange={(e) => handleInput(e.target.value)}
                            value={input}
                            autoComplete="off"
                            placeholder="Add a new task..."
                        />
                        <button type="submit" className="add-btn">Add</button>
                        {tasks.length > 0 && (
                            <button
                                type="button"
                                className="clear-btn"
                                onClick={handleClearAll}
                                title="Clear All"
                            >
                                🗑️
                            </button>
                        )}
                    </div>
                </form>
                <ul className="task-list">
                    {tasks.map((task, idx) => (
                        <li key={idx} className="task-item">
                            <span>{task}</span>
                            <span
                                className="dustbin-icon deletable"
                                title="Delete"
                                onClick={() => handleDelete(idx)}
                                tabIndex={0}
                                role="button"
                                aria-label="Delete task"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e53e3e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="6" width="18" height="14" rx="2" fill="#fff0f0"/>
                                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                                    <line x1="1" y1="6" x2="23" y2="6"/>
                                    <line x1="10" y1="11" x2="10" y2="17"/>
                                    <line x1="14" y1="11" x2="14" y2="17"/>
                                </svg>
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default ToDo;
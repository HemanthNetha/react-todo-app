import React, { useState } from 'react';
import ToDoItem from './ToDoItem';

function ToDoList() {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");

    const handleAddTask = () => {
        if (newTask.trim()) {
            const newTaskObject = {
                id: Date.now(),
                text: newTask,
                completed: false
            };
            setTasks([...tasks, newTaskObject]);
            setNewTask(""); // Clear the input
        }
    };

    const handleInputChange = (event) => {
        setNewTask(event.target.value);
    };

    const handleToggleComplete = (id) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const handleDeleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

// Inside ToDoList.jsx return statement
return (
    <div className="todo-container">
        <h1>To-Do List</h1>
        <div className="input-group">
            <input
                type="text"
                value={newTask}
                onChange={handleInputChange}
                placeholder="What needs to be done?"
            />
            <button className="add-btn" onClick={handleAddTask}>Add</button>
        </div>
        <ul>
            {tasks.map(task => (
                <ToDoItem
                    key={task.id}
                    task={task}
                    onToggleComplete={handleToggleComplete}
                    onDelete={handleDeleteTask}
                />
            ))}
        </ul>
    </div>
);
}
export default ToDoList;
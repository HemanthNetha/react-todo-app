import React from 'react';

function ToDoItem({ task, onToggleComplete, onDelete }) {
   

return (
    <li className="todo-item" style={{ 
        borderLeft: task.completed ? "5px solid #00b894" : "5px solid #6c5ce7",
        display: "flex",           // Ensures horizontal layout
        justifyContent: "space-between", 
        alignItems: "center" 
    }}>
        <span className="task-text" style={{ 
            textDecoration: task.completed ? "line-through" : "none", 
            opacity: task.completed ? 0.5 : 1,
            textAlign: "left"      // Keeps text to the left
        }}>
            {task.text}
        </span>
        <div className="button-group">
            <button className="complete-btn" onClick={() => onToggleComplete(task.id)}>
                {task.completed ? "Undo" : "✓"}
            </button>
            <button className="delete-btn" onClick={() => onDelete(task.id)}>✕</button>
        </div>
    </li>
);
}

export default ToDoItem;
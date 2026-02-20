import React from 'react';

function TodoItem({ todo, onDelete, onToggle }) {
  const strike = todo.status === 'completed';
  return (
    <li className={`todo-item ${strike ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={strike}
        onChange={() => onToggle(todo)}
      />
      <span>{todo.description}</span>
      <button className="delete-btn" onClick={() => onDelete(todo._id)}>Delete</button>
    </li>
  );
}

export default TodoItem;
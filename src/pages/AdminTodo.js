import React, { useState, useEffect } from 'react';
import { useToast } from '../components/Toast';
import './AdminTodo.css';

const AdminTodo = () => {
  const { addToast } = useToast();

  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('admin_todos');
    return savedTodos ? JSON.parse(savedTodos) : [
      { id: 1, text: 'Review daily booking reports', completed: false, dueDate: '2026-05-12' },
      { id: 2, text: 'Follow up with VIP clients', completed: true, dueDate: '2026-05-10' },
    ];
  });

  const [inputValue, setInputValue] = useState('');
  const [dateValue, setDateValue] = useState(''); // New state for date
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    localStorage.setItem('admin_todos', JSON.stringify(todos));
  }, [todos]);

  const handleAddTodo = (e) => {
    e.preventDefault();
    
    if (!inputValue.trim() || !dateValue) {
      addToast('Please enter both a task and a due date', 'error');
      return;
    }

    const newTodo = {
      id: Date.now(),
      text: inputValue.trim(),
      dueDate: dateValue, // Saving the date
      completed: false,
    };

    setTodos([newTodo, ...todos]);
    setInputValue('');
    setDateValue(''); // Reset date picker
    addToast('Task added with due date!', 'success');
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  // Helper to format date display
  const formatDate = (dateStr) => {
    const options = { month: 'short', day: 'numeric' };
    return new Date(dateStr).toLocaleDateString(undefined, options);
  };

  // Helper to check if task is overdue
  const isOverdue = (dateStr) => {
    const today = new Date().setHours(0, 0, 0, 0);
    const taskDate = new Date(dateStr).setHours(0, 0, 0, 0);
    return taskDate < today;
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'Active') return !todo.completed;
    if (filter === 'Completed') return todo.completed;
    return true;
  });

  return (
    <div className="admin-todo-container">
      <div className="todo-card">
        <h2 className="todo-header">Admin Tasks</h2>

        <form onSubmit={handleAddTodo} className="todo-input-row">
          <input
            type="text"
            className="todo-input"
            placeholder="New task..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <input 
            type="date" 
            className="todo-date-input"
            value={dateValue}
            onChange={(e) => setDateValue(e.target.value)}
          />
          <button type="submit" className="btn-add">Add</button>
        </form>

        <div className="todo-filters">
          {['All', 'Active', 'Completed'].map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <ul className="todo-list">
          {filteredTodos.map((todo) => (
            <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <div className="todo-content">
                <input
                  type="checkbox"
                  className="todo-checkbox"
                  checked={todo.completed}
                  onChange={() => toggleComplete(todo.id)}
                />
                <div className="todo-details">
                  <span className="todo-text">{todo.text}</span>
                  <span className={`todo-date-badge ${!todo.completed && isOverdue(todo.dueDate) ? 'overdue' : ''}`}>
                    🗓️ {formatDate(todo.dueDate)}
                  </span>
                </div>
              </div>
              <button className="btn-delete-todo" onClick={() => deleteTodo(todo.id)}>🗑️</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AdminTodo;
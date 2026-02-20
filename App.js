import React, { useEffect, useState } from 'react';
import axios from 'axios';
import TodoList from './components/TodoList';
import AddTodo from './components/AddTodo';

const api = process.env.REACT_APP_API_URL;

function App() {
  const [todos, setTodos] = useState([]);

  const fetchTodos = () => {
    axios.get(`${api}/todos`)
      .then(res => setTodos(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => { fetchTodos(); }, []);

  const addTodo = (description) => {
    axios.post(`${api}/todos/add`, { description })
      .then(() => fetchTodos())
      .catch(err => console.error(err));
  };

  const deleteTodo = (id) => {
    axios.delete(`${api}/todos/${id}`)
      .then(() => fetchTodos())
      .catch(err => console.error(err));
  };

  const toggleComplete = (todo) => {
    const newStatus = todo.status === 'completed' ? 'ongoing' : 'completed';
    axios.put(`${api}/todos/update/${todo._id}`, { status: newStatus })
      .then(() => fetchTodos())
      .catch(err => console.error(err));
  };

  return (
    <div className="container">
      <h1>My ToDo App</h1>
      <AddTodo onAdd={addTodo} />
      <TodoList
        todos={todos}
        onDelete={deleteTodo}
        onToggle={toggleComplete}
      />
    </div>
  );
}

export default App;
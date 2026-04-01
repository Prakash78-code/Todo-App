import { useState, useEffect } from "react";
import { getTodos, addTodo, deleteTodo } from "./data";
import AddTodo from "./AddTodo";
import TodoList from "./TodoList";

function App() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    setTodos(getTodos());
  }, []);

  function handleAdd(text) {
    const newTodo = {
      id: Date.now(),
      text: text,
      done: false,
    };
    addTodo(newTodo);
    setTodos(getTodos());
  }

  function handleDelete(id) {
    deleteTodo(id);
    setTodos(getTodos());
  }

  return (
    <div className="app-container">
      <h1> Todo App</h1>

      <AddTodo onAdd={handleAdd} />

      <TodoList todos={todos} onDelete={handleDelete} />
    </div>
  );
}

export default App;
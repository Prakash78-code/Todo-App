function TodoItem({ todo, onDelete }) {
  return (
    <li>
      {todo.text}

      <button className="delete-btn" onClick={() => onDelete(todo.id)}>
        Delete
      </button>
    </li>
  );
}

export default TodoItem;
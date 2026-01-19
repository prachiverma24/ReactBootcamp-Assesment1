import "./TodoItem.css";

function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <div className={`item ${todo.completed ? "done" : ""}`}>
      <div className="left">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo._id || todo.id, todo.completed)}
          aria-label={`Mark ${todo.title} as ${todo.completed ? "active" : "completed"}`}
        />

        <span>{todo.title}</span>
      </div>

      <button onClick={() => deleteTodo(todo._id || todo.id)} aria-label={`Delete ${todo.title}`}>
        ❌
      </button>
    </div>
  );
}

export default TodoItem;

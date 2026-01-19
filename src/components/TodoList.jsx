import TodoItem from "./TodoItem";
import "./TodoList.css";

function TodoList({
  title,
  todos,
  toggleTodo,
  deleteTodo,
}) {
  return (
    <div className="list">
      <h2>
        {title} ({todos.length})
      </h2>

      {todos.length === 0 ? (
        <div className="empty">No todos here</div>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo._id || todo.id}
            todo={todo}
            toggleTodo={toggleTodo}
            deleteTodo={deleteTodo}
          />
        ))
      )}
    </div>
  );
}

export default TodoList;

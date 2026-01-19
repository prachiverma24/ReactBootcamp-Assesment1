import { useEffect, useState } from "react";
import "./App.css";
import TodoList from "./components/TodoList";
import AddTodoForm from "./components/AddTodoForm";

const API_URL = "https://backendapi-cwp7.onrender.com/api/todos";

function normalize(todo) {
  return { ...todo, id: todo.id || todo._id, _id: todo._id || todo.id };
}

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    setError("");
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
      const data = await res.json();
      setTodos((data || []).map(normalize));
    } catch (err) {
      setError(err.message || "Failed to load todos");
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (title) => {
    setError("");
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || `Add failed: ${res.status}`);
      }
      const newTodo = await res.json();
      const n = normalize(newTodo);
      setTodos((prev) => [...prev, n]);
      return n;
    } catch (err) {
      setError(err.message || "Failed to add todo");
      throw err;
    }
  };

  const toggleTodo = async (id, completed) => {
    setError("");
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ completed: !completed }),
      });
      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || `Update failed: ${res.status}`);
      }
      const updated = normalize(await res.json());
      setTodos((prev) => prev.map((todo) => (todo._id === id || todo.id === id ? updated : todo)));
    } catch (err) {
      setError(err.message || "Failed to update todo");
    }
  };

  const deleteTodo = async (id) => {
    setError("");
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || `Delete failed: ${res.status}`);
      }
      setTodos((prev) => prev.filter((t) => t._id !== id && t.id !== id));
    } catch (err) {
      setError(err.message || "Failed to delete todo");
    }
  };

  const active = todos.filter((t) => !t.completed);
  const completed = todos.filter((t) => t.completed);

  return (
    <div className="app">
      <h1>Todo App</h1>

      <AddTodoForm addTodo={addTodo} />

      {loading && <p className="muted">Loading...</p>}
      {error && <p className="error">{error}</p>}

      <TodoList title="Active" todos={active} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />

      <TodoList title="Completed" todos={completed} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />
    </div>
  );
}

export default App;

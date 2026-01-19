import { useState } from "react";
import "./AddTodoForm.css";

function AddTodoForm({ addTodo }) {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [localError, setLocalError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError("");

    if (!text.trim()) {
      setLocalError("Please enter a todo");
      return;
    }

    try {
      setLoading(true);
      await addTodo(text.trim());
      setText("");
    } catch (err) {
      setLocalError(err?.message || "Failed to add todo");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form" aria-label="Add todo">
      <input
        type="text"
        placeholder="Add a todo..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={loading}
        aria-label="Todo title"
      />

      <button disabled={!text.trim() || loading} aria-disabled={!text.trim() || loading}>
        {loading ? "Adding..." : "Add"}
      </button>

      {localError && <div className="formError">{localError}</div>}
    </form>
  );
}

export default AddTodoForm;

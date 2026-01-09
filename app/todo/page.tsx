"use client";
import { useEffect, useState } from "react";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
  archived: boolean;
};

export default function TodoPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  // LOAD FROM LOCAL STORAGE
  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) {
      setTodos(JSON.parse(saved));
    }
  }, []);

  // SAVE TO LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // ADD / UPDATE TODO
  const addTodo = () => {
    if (!input.trim()) return;

    if (editId !== null) {
      setTodos(
        todos.map((t) =>
          t.id === editId ? { ...t, text: input } : t
        )
      );
      setEditId(null);
    } else {
      setTodos([
        ...todos,
        {
          id: Date.now(),
          text: input,
          completed: false,
          archived: false,
        },
      ]);
    }

    setInput("");
  };

  // DELETE
  const deleteTodo = (id: number) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  // COMPLETE
  const toggleComplete = (id: number) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // ARCHIVE
  const archiveTodo = (id: number) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, archived: true } : t
      )
    );
  };

  // EDIT
  const editTodo = (todo: Todo) => {
    setInput(todo.text);
    setEditId(todo.id);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Todo App</h1>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter todo"
      />
      <button onClick={addTodo}>
        {editId ? "Update" : "Add"}
      </button>

      <h2>All Todos</h2>
      {todos.filter(t => !t.archived).map((todo) => (
        <div key={todo.id} style={{ marginBottom: 8 }}>
          <span
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
            }}
          >
            {todo.text}
          </span>

          <button onClick={() => toggleComplete(todo.id)}>
            ✔
          </button>
          <button onClick={() => editTodo(todo)}>✏️</button>
          <button onClick={() => archiveTodo(todo.id)}>
            📦
          </button>
          <button onClick={() => deleteTodo(todo.id)}>
            ❌
          </button>
        </div>
      ))}

      <h2>Archived</h2>
      {todos.filter(t => t.archived).map((todo) => (
        <div key={todo.id}>
          {todo.text}
        </div>
      ))}
    </div>
  );
}

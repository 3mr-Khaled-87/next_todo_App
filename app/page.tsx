'use client';

import "./main.css";
import { Check, Pen, Trash, X } from "lucide-react";
import { FormEvent, KeyboardEvent, useRef, useState } from "react";

interface TodoItem {
  id: string;
  completed: boolean;
  text: string;
}

const createTodoId = () =>
  typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

export default function Home() {
  const [todos, setTodos] = useState<TodoItem[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);

  const handleAddTodo = (e?: FormEvent<HTMLFormElement>) => {
    e?.preventDefault();
    if (!inputRef.current) return;

    const text = inputRef.current.value.trim();
    if (!text) return;

    const newItem: TodoItem = {
      id: createTodoId(),
      completed: false,
      text,
    };

    setTodos((prev) => [...prev, newItem]);
    inputRef.current.value = "";
    inputRef.current.focus();
  };

  const handleToggleDone = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteItem = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setEditingText("");
    }
  };

  const handleStartEdit = (todo: TodoItem) => {
    setEditingId(todo.id);
    setEditingText(todo.text);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditingText("");
  };

  const handleSaveEditing = (id: string) => {
    const trimmed = editingText.trim();
    if (trimmed) {
      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === id ? { ...todo, text: trimmed } : todo
        )
      );
    }
    setEditingId(null);
    setEditingText("");
  };

  const handleEditKeyDown = (
    e: KeyboardEvent<HTMLInputElement>,
    id: string
  ) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSaveEditing(id);
    } else if (e.key === "Escape") {
      e.preventDefault();
      handleCancelEdit();
    }
  };

  return (
    <main className="mainDiv">
      <h1>To Do List</h1>

      <div className="to-do-container">
        <form className="addTask" onSubmit={handleAddTodo}>
          <input
            type="text"
            ref={inputRef}
            placeholder="Add New Task ..."
            aria-label="New task"
          />
          <button type="submit">Add</button>
        </form>

        <div className="tasks">
          {todos.length === 0 ? (
            <p className="emptyState">No tasks yet. Add one above!</p>
          ) : (
            <ul>
              {todos.map((todo) => {
                const isEditing = editingId === todo.id;

                return (
                  <li
                    key={todo.id}
                    className={todo.completed ? "done" : ""}
                  >
                    <div
                      className="taskText"
                      onClick={() => !isEditing && handleToggleDone(todo.id)}
                    >
                      {isEditing ? (
                        <input
                          className="newInputText"
                          type="text"
                          value={editingText}
                          autoFocus
                          aria-label="Edit task"
                          onChange={(e) => setEditingText(e.target.value)}
                          onKeyDown={(e) => handleEditKeyDown(e, todo.id)}
                          onBlur={() => handleSaveEditing(todo.id)}
                        />
                      ) : (
                        <span className="text">{todo.text}</span>
                      )}
                    </div>

                    <div className="icons">
                      {isEditing ? (
                        <>
                          <button
                            type="button"
                            className="iconBtn save"
                            aria-label="Save task"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => handleSaveEditing(todo.id)}
                          >
                            <Check size={18} />
                          </button>
                          <button
                            type="button"
                            className="iconBtn cancel"
                            aria-label="Cancel editing"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={handleCancelEdit}
                          >
                            <X size={18} />
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          className="iconBtn edit"
                          aria-label="Edit task"
                          onClick={() => handleStartEdit(todo)}
                        >
                          <Pen size={18} />
                        </button>
                      )}
                      <button
                        type="button"
                        className="iconBtn trash"
                        aria-label="Delete task"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => handleDeleteItem(todo.id)}
                      >
                        <Trash size={18} />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </main>
  );
}

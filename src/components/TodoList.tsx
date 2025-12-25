// src/components/TodoList.tsx
import React from "react";
import { Todo } from "../types";

interface TodoListProps {
    todos: Todo[];
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onToggle, onDelete }) => {
    return (
        <ul>
            {todos.map((todo) => (
                <li key={todo.id}>
          <span
              style={{
                  textDecoration: todo.completed ? "line-through" : "none",
                  cursor: "pointer",
              }}
              onClick={() => onToggle(todo.id)}
          >
            {todo.text}
          </span>
                    <button onClick={() => onDelete(todo.id)}>Delete</button>
                </li>
            ))}
        </ul>
    );
};

export default TodoList;
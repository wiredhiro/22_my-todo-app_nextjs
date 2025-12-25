// src/pages/index.tsx
import { NextPage } from "next";
import { useTodoStore } from "../hooks/useTodoStore";
import TodoList from "../components/TodoList";
import TodoForm from "../components/TodoForm";

const Home: NextPage = () => {
    const { todos, addTodo, toggleTodo, deleteTodo } = useTodoStore();

    return (
        <div>
            <h1>My To-Do List</h1>
            <TodoForm onAdd={addTodo} />
            <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
        </div>
    );
};

export default Home;
import React, { useState } from "react";

const Todo = () => {
    const [todos, setTodos] = useState([]);
    const [text, setText] = useState("");


    const addTodo = () => {
        if (!text.trim()) return;
        const newTodo = {
            id: Date.now(),
            text,
            completed: false,
        };
        setTodos([...todos, newTodo]);
        setText("");
    };


    const deleteTodo = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };

    const toggleTodo = (id) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id
                    ? { ...todo, completed: !todo.completed }
                    : todo
            )
        );
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">
            <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">
                <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
                    Todo App
                </h1>


                <div className="flex gap-2 mb-6">
                    <input
                          type="text"
                        placeholder="Enter a todo..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && addTodo()}
                        className="flex-1 border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
                    />

                    <button
                        onClick={addTodo}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg transition"
                    >
                        Add
                    </button>
                </div>

                {todos.length === 0 ? (
                    <p className="text-center text-gray-500">No todos yet.</p>
                ) : (
                    <ul className="space-y-3">
                        {todos.map((todo) => (
                            <li
                                key={todo.id}
                                className="flex items-center justify-between bg-gray-50 p-3 rounded-lg shadow-sm"
                            >
                                <span
                                    className={`flex-1 ${todo.completed
                                            ? "line-through text-gray-400"
                                            : "text-gray-800"
                                        }`}
                                >
                                    {todo.text}
                                </span>

                                <div className="flex gap-2">
                                    <button
                                        onClick={() => toggleTodo(todo.id)}
                                        className={`px-3 py-1 rounded text-white transition ${todo.completed
                                                ? "bg-green-500 hover:bg-green-600"
                                                : "bg-yellow-500 hover:bg-yellow-600"
                                            }`}
                                    >
                                        {todo.completed ? "Done" : "Pending"}
                                    </button>
                                    <button
                                        onClick={() => deleteTodo(todo.id)}
                                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default Todo;
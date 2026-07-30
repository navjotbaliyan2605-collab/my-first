import React, { useState } from 'react'

const Todo = () => {
    const [todos, setTodos] = useState([]);
    const [text, setText] = useState("")

    const addTodo = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        const newTodo = {
            id: Date.now(),
            text,
            completed: false,
        }
        setTodos([...todos, newTodo])
        setText("")
        console.log("Your Todos", todos)
    }

    const deleteTodo = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id))
        console.log("delete btn", id)

    }

    const toggleTodo = (id) => {
        setTodos(
            todos.map((todo) =>
                todo.id === id
                    ? { ...todo, completed: !todo.completed }
                    : todo));
        console.log("Called toggle function", id)
    }

    return (
        <div className='bg-green-300 p-3'>
            <h1 className='text-center p-3 text-2xl'>Todo List</h1>

            <label htmlFor=""> Add Todo</label>
            <input type="text"
                value={text}
                placeholder='Enter todo'
                onChange={(e) => setText(e.target.value)}
                className='p-2 bg-gray-200 rounded-md ml-5'
            />
            <button
                className='w-40 bg-green-600 m-3 p-2 rounded-md text-white'
                onClick={addTodo}
            >Add Todo</button>

            {todos.length == 0 ? <p>Not Added Todo  Yet</p> : (
                todos.map((todo) => (

                    <div className='flex bg-red-400 m-2 justify-between' key={todo.id}>
                        <div className=' p-2 ml-1 m-3'>{todo.text}</div>

                        <div

                            // className='flex bg-green-700 p-2  m-3 rounded-md
                            //  text-white'
                            className={`${todo.completed ? "bg-green-500" : "bg-red-500"} 
                            text-white m-3 p-3 rounded-md`}

                            onClick={(e) => toggleTodo(todo.id)}

                        >{todo.completed ? "Done" : "Pending"}</div>

                        <button
                            className='flex bg-red-700 p-2  m-3 rounded-md
                             text-white'
                            onClick={(e) => deleteTodo(todo.id)}
                        >Delete</button>
                    </div>

                ))
            )}

        </div>
    )
}

export default Todo

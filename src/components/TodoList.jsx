import axios from "axios"
import { useEffect, useState } from "react"
import AddTodo from "./AddTodo"
import TodoItem from "./TodoItem"


export default function TodoList () {
    const [todo,setTodo] = useState([
        {id: 1, title: "React",completed: false},
        {id: 2, title: "JS", completed: false}
    ])
    const [error,setError] = useState("")

    const deleteTodo = (id) => {
        setTodo(todo.filter(item => item.id !== id))
    }

    const completeTodo = (id) => {

   const newTodos = todo.map((item) => {
    if (item.id === id) {
      item.completed = !item.completed;
    }

    return item;
    });

        setTodo(newTodos);
    };
    
    
    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/todos?_limit=5")
        .then(res => {
            setTodo(res.data)
        })
        .catch(() => {
            setError("Eroor: no connect internet")
        })

    },[])

    return (
        <div>
            <h1>Todo List</h1>
            <AddTodo setTodo={setTodo} setError={setError} />

            {error && <p>{error}</p>}

            {todo.map(todo => (
                <TodoItem
                    key={todo.id}
                    item={todo}
                    onDelete={deleteTodo}
                    onComplete={completeTodo}
                />
            ))}
        </div>
    )
}
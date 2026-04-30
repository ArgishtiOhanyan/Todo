import { useState } from "react";

export default function AddTodo({ setTodo, setError }) {
  const [text, setText] = useState("");

  const addTodo = () => {

    if (text === "") {
      setError("cannot be empty");
      return;
    }

    setError("");

    setTodo(prev => [
      ...prev,
      {
        id: Date.now(),
        title: text,
        completed: false
      }
    ]);

    setText("");
  };

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="task!!!"
      />

      <button onClick={addTodo}>
        Add
      </button>
    </div>
  );
}
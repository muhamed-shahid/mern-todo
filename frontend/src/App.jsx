import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const App = () => {
  const API = "http://localhost:5055";

  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    axios.get(`${API}/api/todos`)
      .then(res => setTodos(res.data))
      .catch(err => console.log(err));
  }, []);

  const addTodo = () => {
    axios.post(`${API}/api/todos`, { text })
      .then(res => {
        setTodos([...todos, res.data]);
        setText("");
      });
  };

  return (
  <div className="container">
    <div className="todoapp">
      <h2>Todo App</h2>

      <div className="row">
        <input
          type="text"
          placeholder="Add Todo Item"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <ul>
        {todos.map(todo => (
          <li className="checked" key={todo._id}>{todo.text}</li>
        ))}
      </ul>
    </div>
  </div>
);

};

export default App;

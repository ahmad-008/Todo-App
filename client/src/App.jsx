import { useState, useEffect } from 'react';


function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const loadTodos = async () => {
      const res = await fetch("http://localhost:5000/api/todos");
      const data = await res.json();
      setTodos(data);
    };
    loadTodos();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:5000/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    const data = await res.json();
    if (!res.ok) {
      return setError(data.message);
    }
    setTodos([...todos, data]);
    setText("");
    setError("");
  }

  const handleDelete = async (id) => {
  const res =  await fetch(`http://localhost:5000/api/todos/${id}`,{
      method: "DELETE",
    });
  const data = await res.json();
    if (!res.ok){
      return setError(data.message);
    }
    setTodos(todos.filter((t)=> t._id !== id));
    setError("");
  }

  const handleToggle = async (id) => {
    const res = await fetch(`http://localhost:5000/api/todos/${id}`,{
      method: "PATCH",
    });
    const data = await res.json();
    if (!res.ok){
      return setError(data.message);
    }
    setTodos(todos.map((t)=> (t._id === id ? data : t)));
    setError("");
  }


  return (
    <div>
      <h1>Todos</h1>
      {todos.map((todo) => (
        <div key={todo._id}>
           <p>{todo.text}</p>
        <button onClick={() => handleDelete(todo._id)}>Delete Todo</button>
        <button onClick={()=> handleToggle(todo._id)} >{todo.done ? "Done" : "Pending"}</button>
        </div>
       
      ))}

      {error && <p>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input type='text' value={text} onChange={(e) => setText(e.target.value)} />
        <button type='submit'>Add Todo</button>
      </form>
    </div>
  );
}

export default App;
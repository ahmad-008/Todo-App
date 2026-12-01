import { useState, useEffect } from 'react';

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const loadTodos = async () => {
      const res = await fetch(`${API_URL}/api/todos`);
      const data = await res.json();
      setTodos(data);
    };
    loadTodos();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API_URL}/api/todos`, {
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
    const res = await fetch(`${API_URL}/api/todos/${id}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (!res.ok) {
      return setError(data.message);
    }
    setTodos(todos.filter((t) => t._id !== id));
    setError("");
  }

  const handleToggle = async (id) => {
    const res = await fetch(`${API_URL}/api/todos/${id}`, {
      method: "PATCH",
    });
    const data = await res.json();
    if (!res.ok) {
      return setError(data.message);
    }
    setTodos(todos.map((t) => (t._id === id ? data : t)));
    setError("");
  }


  return (
    <div className='max-w-2xl mx-auto p-8'>
      <h1 className='text-3xl font-bold mb-6'>Todos</h1>

     <form onSubmit={handleSubmit} className='flex gap-2 mb-6'>
        <input type='text' value={text} onChange={(e) => setText(e.target.value)} className='flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500' />
        <button type='submit' className='px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700'>Add Todo</button>
        
      </form>
      {error && <p className='text-red-600 text-sm mb-4'>{error}</p>}


      <div className='flex flex-col gap-2 mb-6' >
        {todos.map((todo) => (
          <div key={todo._id} className='flex justify-between items-center border border-gray-200 rounded px-4 py-2'>
           
            <p className={`${todo.done ? "line-through text-gray-400" :""}`}>{todo.text}</p>

            <div className='flex gap-2' >
              <button onClick={() => handleDelete(todo._id)} className='px-3 py-1  rounded bg-red-600 text-white hover:bg-red-700' >Delete Todo</button>
              <button onClick={() => handleToggle(todo._id)} className={`px-3 py-1 rounded  text-white ${todo.done ?   "bg-green-600  hover:bg-green-700"  : "bg-gray-500 hover:bg-gray-600"  }`}>{todo.done ? "Done" : "Pending"}</button>
            </div>

          </div>

        ))}

        
      </div>


     
    </div>
  );
}

export default App;
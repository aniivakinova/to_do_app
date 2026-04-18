import { useEffect, useState } from 'react';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [filterUser, setFilterUser] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const [completedSort, setCompletedSort] = useState('desc');

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos')
      .then((res) => res.json())
      .then((data) => setTodos(data.map((t) => ({ ...t, completedAt: null }))));
  }, []);

  const handleComplete = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, completed: true, completedAt: new Date() }
          : todo
      )
    );
  };

  const handleUndo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: false, completedAt: null } : todo
      )
    );
  };

  const filteredTodos = todos.filter((todo) =>
    filterUser ? todo.userId === Number(filterUser) : true
  );

  const uncompleted = filteredTodos
    .filter((t) => !t.completed)
    .sort((a, b) =>
      sortOrder === 'asc'
        ? a.title.localeCompare(b.title)
        : b.title.localeCompare(a.title)
    );

  const completed = filteredTodos
    .filter((t) => t.completed)
    .sort((a, b) => {
      if (!a.completedAt) return 1;
      if (!b.completedAt) return -1;

      return completedSort === 'asc'
        ? new Date(a.completedAt) - new Date(b.completedAt)
        : new Date(b.completedAt) - new Date(a.completedAt);
    });

  return (
    <div
      style={{
        display: 'flex',
        gap: '40px',
        padding: '30px',
        fontFamily: 'Arial',
        background: '#eef1f5',
        minHeight: '100vh',
      }}
    >
      <div
        style={{
          background: 'white',
          padding: '20px',
          borderRadius: '12px',
          width: '320px',
          boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
        }}
      >
        <h2>Uncompleted</h2>

        <select
          style={{ marginRight: '10px', marginBottom: '10px' }}
          onChange={(e) => setFilterUser(e.target.value)}
        >
          <option value="">All Users</option>
          {[...new Set(todos.map((t) => t.userId))].map((id) => (
            <option key={id} value={id}>
              User {id}
            </option>
          ))}
        </select>

        <select
          style={{ marginBottom: '10px' }}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="asc">A-Z</option>
          <option value="desc">Z-A</option>
        </select>

        {uncompleted.map((todo) => (
          <div
            key={todo.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              margin: '10px 0',
              padding: '12px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              alignItems: 'center',
            }}
          >
            <span style={{ fontSize: '14px' }}>{todo.title}</span>
            <button
              onClick={() => handleComplete(todo.id)}
              style={{
                background: '#28a745',
                color: 'white',
                border: 'none',
                padding: '6px 10px',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              Complete
            </button>
          </div>
        ))}
      </div>

      <div
        style={{
          background: 'white',
          padding: '20px',
          borderRadius: '12px',
          width: '320px',
          boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
        }}
      >
        <h2>Completed</h2>

        <select
          style={{ marginBottom: '10px' }}
          onChange={(e) => setCompletedSort(e.target.value)}
        >
          <option value="desc">Newest</option>
          <option value="asc">Oldest</option>
        </select>

        {completed.map((todo) => (
          <div
            key={todo.id}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              margin: '10px 0',
              padding: '12px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              alignItems: 'center',
            }}
          >
            <div>
              <span style={{ fontSize: '14px' }}>{todo.title}</span>
              {todo.completedAt && (
                <div style={{ fontSize: '12px', color: '#777' }}>
                  {new Date(todo.completedAt).toLocaleString()}
                </div>
              )}
            </div>

            <button
              onClick={() => handleUndo(todo.id)}
              style={{
                background: '#ff9800',
                color: 'white',
                border: 'none',
                padding: '6px 10px',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              Undo
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

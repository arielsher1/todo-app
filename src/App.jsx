import { useState, useEffect } from 'react';
import TodoInput from './TodoInput';
import TodoList from './TodoList';

function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [filter, setFilter] = useState('All');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    const newTodo = {
      id: Math.floor(Math.random() * 9000) + 1000, 
      text: text,
      isCompleted: false,
      inProgress: false
    };
    setTodos([...todos, newTodo]);
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted, inProgress: false } : todo
    ));
  };

  const toggleInProgress = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, inProgress: !todo.inProgress, isCompleted: false } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'Active') return !todo.isCompleted;
    if (filter === 'Completed') return todo.isCompleted;
    return true;
  });

  return (
    <div style={{
      maxWidth: '700px',
      margin: '80px auto',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: '#f9f9f9',
      padding: '40px',
      borderRadius: '20px',
      boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
      direction: 'rtl'
    }}>
      <h1 style={{
        textAlign: 'center',
        color: '#2c3e50',
        marginBottom: '40px',
        fontWeight: '300',
        fontSize: '3rem',
        letterSpacing: '-1px'
      }}>המשימות שלי</h1>
      
      <TodoInput addTodo={addTodo} />

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '10px',
        marginBottom: '30px',
        padding: '10px 0',
        borderBottom: '1px solid #eee'
      }}>
        {['All', 'Active', 'Completed'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '10px 20px',
              backgroundColor: filter === f ? '#3498db' : '#fff',
              color: filter === f ? '#fff' : '#7f8c8d',
              border: '1px solid',
              borderColor: filter === f ? '#3498db' : '#e0e0e0',
              borderRadius: '30px',
              cursor: 'pointer',
              fontWeight: filter === f ? 'bold' : 'normal',
              transition: 'all 0.2s ease',
              outline: 'none',
              boxShadow: filter === f ? '0 4px 10px rgba(52, 152, 219, 0.3)' : 'none'
            }}
          >
            {f === 'All' ? 'הכל' : f === 'Active' ? 'פעילות' : 'בוצעו'}
          </button>
        ))}
      </div>

      <TodoList
        todos={filteredTodos}
        toggleComplete={toggleComplete}
        toggleInProgress={toggleInProgress}
        deleteTodo={deleteTodo}
        editTodo={editTodo}
      />
    </div>
  );
}

export default App;
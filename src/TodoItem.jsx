import { useState } from 'react';

function TodoItem({ todo, toggleComplete, toggleInProgress, deleteTodo, editTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEditSubmit = () => {
    if (editText.trim() !== '') {
      editTodo(todo.id, editText);
      setIsEditing(false);
    }
  };

  const getBorderColor = () => {
    if (todo.isCompleted) return '#bdc3c7';
    if (todo.inProgress) return '#f39c12'; 
    return '#3498db';
  };

  const getBackgroundColor = () => {
    if (todo.inProgress && !todo.isCompleted) return '#fffdf9';
    return '#fff';
  };

  return (
    <li style={{
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      backgroundColor: getBackgroundColor(),
      padding: '15px 20px',
      marginBottom: '15px',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.02)',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      borderRight: `5px solid ${getBorderColor()}`,
    }}
    onMouseOver={(e) => {
      e.currentTarget.style.transform = 'translateY(-3px)';
      e.currentTarget.style.boxShadow = '0 6px 12px rgba(0,0,0,0.05)';
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.transform = 'translateY(0)';
      e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.02)';
    }}
    >
      <input
        type="checkbox"
        checked={todo.isCompleted}
        onChange={() => toggleComplete(todo.id)}
        title="סמן כבוצע"
        style={{ width: '22px', height: '22px', cursor: 'pointer', accentColor: '#3498db' }}
      />

      <span style={{
        backgroundColor: '#ecf0f1',
        color: '#7f8c8d',
        padding: '3px 8px',
        borderRadius: '6px',
        fontSize: '0.8rem',
        fontWeight: 'bold',
        userSelect: 'none'
      }}>
        #{todo.id}
      </span>

      {isEditing ? (
        <div style={{ display: 'flex', gap: '10px', flexGrow: 1 }}>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            style={{
              flexGrow: 1,
              padding: '8px 12px',
              border: '1px solid #ddd',
              borderRadius: '6px',
              outline: 'none',
              direction: 'rtl'
            }}
          />
          <button onClick={handleEditSubmit} style={{
            padding: '8px 15px',
            backgroundColor: '#2ecc71',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}>
            שמור
          </button>
        </div>
      ) : (
        <span
          style={{
            textDecoration: todo.isCompleted ? 'line-through' : 'none',
            color: todo.isCompleted ? '#bdc3c7' : '#2c3e50',
            flexGrow: 1,
            fontSize: '1.1rem',
            transition: 'color 0.2s ease',
            direction: 'rtl',
            wordBreak: 'break-word'
          }}
        >
          {todo.text}
          {todo.inProgress && !todo.isCompleted && (
            <span style={{
              marginLeft: '10px',
              marginRight: '10px',
              backgroundColor: '#f39c12',
              color: 'white',
              fontSize: '0.75rem',
              padding: '2px 6px',
              borderRadius: '4px',
              fontWeight: 'bold'
            }}>בביצוע</span>
          )}
        </span>
      )}

      {!isEditing && (
        <div style={{ display: 'flex', gap: '8px' }}>
          <button onClick={() => toggleInProgress(todo.id)} title="סמן כבביצוע" style={{
            padding: '8px 12px',
            backgroundColor: todo.inProgress ? '#e67e22' : '#f39c12',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            opacity: todo.isCompleted ? 0.5 : 0.9
          }} disabled={todo.isCompleted}>
            ⏳
          </button>
          
          <button onClick={() => setIsEditing(true)} title="ערוך מטלה" style={{
            padding: '8px 12px',
            backgroundColor: '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            opacity: 0.9
          }}>
            ✏️
          </button>

          <button onClick={() => deleteTodo(todo.id)} title="מחק מטלה" style={{
            padding: '8px 12px',
            backgroundColor: '#e74c3c',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            opacity: 0.9
          }}>
            🗑️
          </button>
        </div>
      )}
    </li>
  );
}

export default TodoItem;
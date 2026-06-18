import { useState } from 'react';

function TodoInput({ addTodo }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;
    addTodo(inputValue);
    setInputValue('');
  };

  return (
    <form onSubmit={handleSubmit} style={{
      display: 'flex',
      gap: '15px',
      marginBottom: '40px'
    }}>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="מה יש לנו לעשות היום?..."
        style={{
          flexGrow: 1,
          padding: '15px 20px',
          fontSize: '1.1rem',
          border: '2px solid #e0e0e0',
          borderRadius: '12px',
          outline: 'none',
          transition: 'border-color 0.2s ease',
          direction: 'rtl'
        }}
        onFocus={(e) => e.target.style.borderColor = '#3498db'}
        onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
      />
      <button type="submit" style={{
        padding: '15px 30px',
        backgroundColor: '#2ecc71',
        color: 'white',
        border: 'none',
        borderRadius: '12px',
        fontSize: '1.1rem',
        fontWeight: 'bold',
        cursor: 'pointer',
        transition: 'background-color 0.2s ease',
        boxShadow: '0 4px 10px rgba(46, 204, 113, 0.2)'
      }}
      onMouseOver={(e) => e.target.style.backgroundColor = '#27ae60'}
      onMouseOut={(e) => e.target.style.backgroundColor = '#2ecc71'}
      >
        הוסף
      </button>
    </form>
  );
}

export default TodoInput;
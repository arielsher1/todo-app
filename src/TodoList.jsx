import TodoItem from './TodoItem';

function TodoList({ todos, toggleComplete, toggleInProgress, deleteTodo, editTodo }) {
  return (
    <ul style={{
      listStyleType: 'none',
      padding: 0,
      margin: 0
    }}>
      {todos.length === 0 ? (
        <li style={{ textAlign: 'center', color: '#bdc3c7', padding: '30px 0', fontSize: '1.2rem' }}>
          אין משימות כרגע, אפשר לנוח!
        </li>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            toggleComplete={toggleComplete}
            toggleInProgress={toggleInProgress}
            deleteTodo={deleteTodo}
            editTodo={editTodo}
          />
        ))
      )}
    </ul>
  );
}

export default TodoList;
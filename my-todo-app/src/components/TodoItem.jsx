function TodoItem({ todo, onToggle }) {
  return (
    <li
      onClick={() => onToggle(todo.id)}
      className={`p-2 border rounded cursor-pointer ${
        todo.completed ? 'line-through bg-green-100' : ''
      }`}
    >
      {todo.text}
    </li>
  )
}

export default TodoItem
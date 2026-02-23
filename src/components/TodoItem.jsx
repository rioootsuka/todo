export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="todo-item">
      <div
        className={`todo-item-checkbox${todo.completed ? ' checked' : ''}`}
        onClick={() => onToggle(todo.id)}
      />
      <span className={`todo-item-text${todo.completed ? ' completed' : ''}`}>
        {todo.text}
      </span>
      <button className="todo-item-delete" onClick={() => onDelete(todo.id)}>
        ×
      </button>
    </div>
  )
}

import './TodoItem.css'

function TodoItem({ task, onToggle, onDelete, isCompleted }) {
  return (
    <div className={`todo-item ${isCompleted ? 'completed' : ''}`}>
      <div className="todo-item-main">
        <input
          type="checkbox"
          className="todo-checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <div className="todo-content">
          <span className="todo-date">{task.date}</span>
          <span className="todo-text">{task.content}</span>
        </div>
      </div>
      <button
        className="delete-button"
        onClick={() => onDelete(task.id)}
        title="删除任务"
      >
        ✕
      </button>
    </div>
  )
}

export default TodoItem


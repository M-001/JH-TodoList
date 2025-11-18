import TodoItem from './TodoItem'
import './TodoList.css'

function TodoList({ title, tasks, onToggle, onDelete, emptyMessage, isCompleted }) {
  return (
    <div className="todo-list-section">
      <div className="section-header">
        <h2>{title}</h2>
        <span className="task-count">{tasks.length}</span>
      </div>
      
      {tasks.length === 0 ? (
        <div className="empty-message">{emptyMessage}</div>
      ) : (
        <div className="todo-list">
          {tasks.map(task => (
            <TodoItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
              isCompleted={isCompleted}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default TodoList


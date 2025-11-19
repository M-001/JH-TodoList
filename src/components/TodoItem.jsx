import { useState, memo } from 'react'
import { priorityColors, difficultyColors } from '../utils/selectColor'
import './TodoItem.css'

const TodoItem = memo(function TodoItem({ 
  task, 
  onToggle, 
  onEdit, 
  onDelete, 
  onDragStart,
  onDragOver,
  onDragEnd,
  isDragging,
  isCompleted 
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [isNotesExpanded, setIsNotesExpanded] = useState(false)
  const [editValue, setEditValue] = useState(task.content)
  const [editNotes, setEditNotes] = useState(task.notes || '')
  const [editPriority, setEditPriority] = useState(task.priority || 'P2')
  const [editDifficulty, setEditDifficulty] = useState(task.difficulty || '中')

  const handleEdit = () => {
    const contentChanged = editValue.trim() && editValue !== task.content
    const notesChanged = editNotes.trim() !== (task.notes || '')
    const priorityChanged = editPriority !== task.priority
    const difficultyChanged = editDifficulty !== task.difficulty
    
    if (contentChanged || notesChanged || priorityChanged || difficultyChanged) {
      const updates = {}
      if (contentChanged) updates.content = editValue.trim()
      if (notesChanged) updates.notes = editNotes.trim()
      if (priorityChanged) updates.priority = editPriority
      if (difficultyChanged) updates.difficulty = editDifficulty
      
      onEdit(task.id, updates)
    } else {
      // 恢复原值
      setEditValue(task.content)
      setEditNotes(task.notes || '')
      setEditPriority(task.priority || 'P2')
      setEditDifficulty(task.difficulty || '中')
    }
    setIsEditing(false)
  }
  
  const handleStartEdit = () => {
    setIsEditing(true)
    setEditValue(task.content)
    setEditNotes(task.notes || '')
    setEditPriority(task.priority || 'P2')
    setEditDifficulty(task.difficulty || '中')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { // 允许 Shift+Enter 换行
      e.preventDefault()
      handleEdit()
    } else if (e.key === 'Escape') {
      setEditValue(task.content)
      setEditNotes(task.notes || '')
      setEditPriority(task.priority || 'P2')
      setEditDifficulty(task.difficulty || '中')
      setIsEditing(false)
    }
  }

  return (
    <div 
      className={`todo-item ${isCompleted ? 'completed' : ''} ${isDragging ? 'dragging' : ''}`}
      draggable={!isEditing}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragEnd={onDragEnd}
    >
      <div className="todo-item-main">
        <span className="drag-handle" title="拖动排序">⋮⋮</span>
        <input
          type="checkbox"
          className="todo-checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <div className="todo-content">
          <div className="todo-meta">
            {isEditing ? (
              <>
                <select 
                  className="priority-select-edit"
                  value={editPriority}
                  onChange={(e) => setEditPriority(e.target.value)}
                  style={{ background: priorityColors[editPriority] }}
                >
                  <option value="P1">P1</option>
                  <option value="P2">P2</option>
                  <option value="P3">P3</option>
                  <option value="P4">P4</option>
                </select>
                <select 
                  className="difficulty-select-edit"
                  value={editDifficulty}
                  onChange={(e) => setEditDifficulty(e.target.value)}
                  style={{ background: difficultyColors[editDifficulty] }}
                >
                  <option value="易">易</option>
                  <option value="中">中</option>
                  <option value="难">难</option>
                </select>
              </>
            ) : (
              <>
                <span className={`priority-badge priority-${task.priority || 'P2'}`}>
                  {task.priority || 'P2'}
                </span>
                <span className={`difficulty-badge difficulty-${task.difficulty || '中'}`}>
                  {task.difficulty || '中'}
                </span>
              </>
            )}
          </div>
          {isEditing ? (
            <>
              <input
                type="text"
                className="todo-edit-input"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onKeyDown={handleKeyDown}
                autoFocus
                placeholder="任务内容"
              />
              <textarea
                className="todo-edit-notes"
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                placeholder="备注 (可选)"
                rows={2}
              />
            </>
          ) : (
            <>
              <span className="todo-text" onDoubleClick={handleStartEdit}>
                {task.content}
              </span>
              {task.notes && (
                <div className="todo-notes-section">
                  <button 
                    className={`notes-toggle-sm ${isNotesExpanded ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation()
                      setIsNotesExpanded(!isNotesExpanded)
                    }}
                  >
                    {isNotesExpanded ? '▼ 收起备注' : '▶ 查看备注'}
                  </button>
                  {isNotesExpanded && (
                    <div className="todo-notes-content">
                      {task.notes}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
      <div className="todo-actions">
        {isEditing ? (
          <>
            <button
              className="save-button"
              onClick={handleEdit}
              title="保存修改"
            >
              ✓
            </button>
              <button
              className="cancel-button"
              onClick={() => {
                setEditValue(task.content)
                setEditNotes(task.notes || '')
                setEditPriority(task.priority || 'P2')
                setEditDifficulty(task.difficulty || '中')
                setIsEditing(false)
              }}
              title="取消编辑"
            >
              ✕
            </button>
          </>
        ) : (
          <>
            <button
              className="edit-button"
              onClick={handleStartEdit}
              title="编辑任务"
            >
              ✎
            </button>
            <button
              className="delete-button"
              onClick={() => onDelete(task.id)}
              title="删除任务"
            >
              ✕
            </button>
          </>
        )}
      </div>
    </div>
  )
})

export default TodoItem


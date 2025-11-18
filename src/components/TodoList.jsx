import { useState } from 'react'
import TodoItem from './TodoItem'
import { groupTasksByDate } from '../utils/dateUtils'
import './TodoList.css'

function TodoList({ title, tasks, onToggle, onEdit, onDelete, onReorder, allTasks, emptyMessage, isCompleted }) {
  const [draggedTask, setDraggedTask] = useState(null)
  const [draggedGroup, setDraggedGroup] = useState(null)

  // 按日期分组
  const groupedTasks = groupTasksByDate(tasks)

  const handleDragStart = (e, task, groupLabel) => {
    setDraggedTask(task)
    setDraggedGroup(groupLabel)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e, targetTask, targetGroupLabel) => {
    e.preventDefault()
    if (!draggedTask || draggedTask.id === targetTask.id) return
    
    // 只允许在同一日期组内拖拽
    if (draggedGroup !== targetGroupLabel) return

    const newTasks = [...tasks]
    const draggedIndex = newTasks.findIndex(t => t.id === draggedTask.id)
    const targetIndex = newTasks.findIndex(t => t.id === targetTask.id)
    
    if (draggedIndex === -1 || targetIndex === -1) return

    // 移除拖拽的任务
    newTasks.splice(draggedIndex, 1)
    // 插入到新位置
    newTasks.splice(targetIndex, 0, draggedTask)

    // 更新完整的任务列表
    const otherTasks = allTasks.filter(t => t.completed !== tasks[0]?.completed)
    const updatedAllTasks = isCompleted 
      ? [...otherTasks, ...newTasks]
      : [...newTasks, ...otherTasks]

    onReorder(updatedAllTasks)
  }

  const handleDragEnd = () => {
    setDraggedTask(null)
    setDraggedGroup(null)
  }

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
          {groupedTasks.map((group) => (
            <div key={group.label} className="date-group">
              <div className="date-group-header">
                <span className="date-label">{group.label}</span>
                <span className="date-count">{group.tasks.length}</span>
              </div>
              <div className="date-group-tasks">
                {group.tasks.map((task) => (
                  <TodoItem
                    key={task.id}
                    task={task}
                    onToggle={onToggle}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onDragStart={(e) => handleDragStart(e, task, group.label)}
                    onDragOver={(e) => handleDragOver(e, task, group.label)}
                    onDragEnd={handleDragEnd}
                    isDragging={draggedTask?.id === task.id}
                    isCompleted={isCompleted}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default TodoList


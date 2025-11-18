import { useState } from 'react'
import './TodoInput.css'

function TodoInput({ onAddTask }) {
  const [input, setInput] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmedInput = input.trim()
    
    if (trimmedInput) {
      onAddTask(trimmedInput)
      setInput('')
    }
  }

  return (
    <form className="todo-input-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input"
        placeholder="添加新任务..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button type="submit" className="add-button">
        添加
      </button>
    </form>
  )
}

export default TodoInput


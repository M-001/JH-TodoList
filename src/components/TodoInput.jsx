import { useState } from 'react'
import { priorityColors, difficultyColors } from '../utils/selectColor'
import './TodoInput.css'

function TodoInput({ onAddTask }) {
  const [input, setInput] = useState('')
  const [priority, setPriority] = useState('P2')
  const [difficulty, setDifficulty] = useState('中')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmedInput = input.trim()
    
    if (trimmedInput) {
      onAddTask(trimmedInput, priority, difficulty)
      setInput('')
      setPriority('P2')
      setDifficulty('中')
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
      
      <div className="todo-selectors">
        <select 
          className="priority-select"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          style={{ background: priorityColors[priority] }}
        >
          <option value="P1">P1</option>
          <option value="P2">P2</option>
          <option value="P3">P3</option>
          <option value="P4">P4</option>
        </select>

        <select 
          className="difficulty-select"
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          style={{ background: difficultyColors[difficulty] }}
        >
          <option value="易">易</option>
          <option value="中">中</option>
          <option value="难">难</option>
        </select>
      </div>

      <button type="submit" className="add-button">
        添加
      </button>
    </form>
  )
}

export default TodoInput


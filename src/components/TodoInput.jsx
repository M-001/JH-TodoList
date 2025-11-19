import { useState } from 'react'
import { priorityColors, difficultyColors } from '../utils/selectColor'
import './TodoInput.css'

function TodoInput({ onAddTask }) {
  const [input, setInput] = useState('')
  const [notes, setNotes] = useState('')
  const [showNotes, setShowNotes] = useState(false)
  const [priority, setPriority] = useState('P2')
  const [difficulty, setDifficulty] = useState('中')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmedInput = input.trim()
    
    if (trimmedInput) {
      onAddTask(trimmedInput, priority, difficulty, notes)
      setInput('')
      setNotes('')
      setPriority('P2')
      setDifficulty('中')
      setShowNotes(false)
    }
  }

  return (
    <form className={`todo-input-form ${showNotes ? 'expanded' : ''}`} onSubmit={handleSubmit}>
      <div className="input-row">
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

        <button 
          type="button" 
          className={`notes-toggle-button ${showNotes ? 'active' : ''}`}
          onClick={() => setShowNotes(!showNotes)}
          title={showNotes ? "收起备注" : "添加备注"}
        >
          📝
        </button>

        <button type="submit" className="add-button">
          添加
        </button>
      </div>
      
      {showNotes && (
        <div className="notes-input-container">
          <textarea
            className="todo-notes-input"
            placeholder="添加备注信息..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
          />
        </div>
      )}
    </form>
  )
}

export default TodoInput


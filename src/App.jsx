import { useState, useEffect } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import './App.css'

const STORAGE_KEY = 'jh-todolist-tasks'

function App() {
  const [tasks, setTasks] = useState([])

  // 从localStorage加载数据
  useEffect(() => {
    const savedTasks = localStorage.getItem(STORAGE_KEY)
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks))
      } catch (error) {
        console.error('加载任务数据失败:', error)
      }
    }
  }, [])

  // 保存到localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  // 添加任务
  const addTask = (content) => {
    const newTask = {
      id: Date.now().toString(),
      content: content,
      date: new Date().toISOString().split('T')[0], // YYYY-MM-DD
      completed: false,
      createdAt: Date.now()
    }
    setTasks([newTask, ...tasks])
  }

  // 切换任务状态
  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  // 删除任务
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  // 分离未完成和已完成任务
  const activeTasks = tasks.filter(task => !task.completed)
  const completedTasks = tasks.filter(task => task.completed)

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>📝 TodoList</h1>
          <p className="subtitle">高效管理你的任务</p>
        </header>

        <TodoInput onAddTask={addTask} />

        <div className="tasks-container">
          <TodoList
            title="未完成"
            tasks={activeTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            emptyMessage="暂无待办任务"
          />

          <TodoList
            title="已完成"
            tasks={completedTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            emptyMessage="暂无已完成任务"
            isCompleted
          />
        </div>
      </div>
    </div>
  )
}

export default App


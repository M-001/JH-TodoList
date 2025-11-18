import { useState, useEffect } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import * as api from './services/api'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // 从服务器加载数据
  useEffect(() => {
    loadTasks()
  }, [])

  const loadTasks = async () => {
    try {
      setLoading(true)
      const data = await api.fetchTasks()
      setTasks(data)
      setError(null)
    } catch (error) {
      console.error('加载任务失败:', error)
      setError('无法连接到服务器，请确保后端已启动')
    } finally {
      setLoading(false)
    }
  }

  // 添加任务
  const addTask = async (content, priority, difficulty) => {
    try {
      const newTask = await api.createTask(content, priority, difficulty)
      setTasks([newTask, ...tasks])
    } catch (error) {
      console.error('添加任务失败:', error)
      alert('添加任务失败')
    }
  }

  // 切换任务状态
  const toggleTask = async (id) => {
    const task = tasks.find(t => t.id === id)
    if (!task) return

    try {
      await api.updateTask(id, { completed: !task.completed })
      setTasks(tasks.map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
      ))
    } catch (error) {
      console.error('更新任务失败:', error)
      alert('更新任务失败')
    }
  }

  // 编辑任务
  const editTask = async (id, updates) => {
    try {
      await api.updateTask(id, updates)
      setTasks(tasks.map(task => 
        task.id === id ? { ...task, ...updates } : task
      ))
    } catch (error) {
      console.error('编辑任务失败:', error)
      alert('编辑任务失败')
    }
  }

  // 删除任务
  const deleteTask = async (id) => {
    try {
      await api.deleteTask(id)
      setTasks(tasks.filter(task => task.id !== id))
    } catch (error) {
      console.error('删除任务失败:', error)
      alert('删除任务失败')
    }
  }

  // 拖拽排序
  const reorderTasks = async (newTasks) => {
    setTasks(newTasks)
    try {
      await api.reorderTasks(newTasks)
    } catch (error) {
      console.error('更新排序失败:', error)
      // 失败时重新加载
      loadTasks()
    }
  }

  // 分离未完成和已完成任务
  const activeTasks = tasks.filter(task => !task.completed)
  const completedTasks = tasks.filter(task => task.completed)

  if (loading) {
    return (
      <div className="app">
        <div className="container">
          <div className="loading">加载中...</div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="app">
        <div className="container">
          <div className="error">
            <p>⚠️ {error}</p>
            <button onClick={loadTasks}>重试</button>
          </div>
        </div>
      </div>
    )
  }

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
            onEdit={editTask}
            onDelete={deleteTask}
            onReorder={reorderTasks}
            allTasks={tasks}
            emptyMessage="暂无待办任务"
          />

          <TodoList
            title="已完成"
            tasks={completedTasks}
            onToggle={toggleTask}
            onEdit={editTask}
            onDelete={deleteTask}
            onReorder={reorderTasks}
            allTasks={tasks}
            emptyMessage="暂无已完成任务"
            isCompleted
          />
        </div>
      </div>
    </div>
  )
}

export default App


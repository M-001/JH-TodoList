import { useState, useEffect, useCallback } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'
import * as api from './services/api'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // 从服务器加载数据
  const loadTasks = useCallback(async () => {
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
  }, [])

  useEffect(() => {
    loadTasks()
  }, [loadTasks])

  // 添加任务
  const addTask = useCallback(async (content, priority, difficulty, notes) => {
    try {
      const newTask = await api.createTask(content, priority, difficulty, notes)
      setTasks(prev => [newTask, ...prev])
    } catch (error) {
      console.error('添加任务失败:', error)
      alert('添加任务失败')
    }
  }, [])

  // 切换任务状态
  const toggleTask = useCallback(async (id) => {
    setTasks(prev => {
      const task = prev.find(t => t.id === id)
      if (!task) return prev
      
      // 乐观更新 UI
      const newTasks = prev.map(t => 
        t.id === id ? { ...t, completed: !t.completed } : t
      )
      
      // 异步更新后端
      api.updateTask(id, { completed: !task.completed }).catch(err => {
        console.error('更新任务失败:', err)
        // 如果失败，回滚状态 (这里简化处理，实际项目可重新拉取或提示)
        loadTasks()
      })
      
      return newTasks
    })
  }, [loadTasks])

  // 编辑任务
  const editTask = useCallback(async (id, updates) => {
    try {
      // 乐观更新
      setTasks(prev => prev.map(task => 
        task.id === id ? { ...task, ...updates } : task
      ))
      await api.updateTask(id, updates)
    } catch (error) {
      console.error('编辑任务失败:', error)
      alert('编辑任务失败')
      loadTasks() // 回滚
    }
  }, [loadTasks])

  // 删除任务
  const deleteTask = useCallback(async (id) => {
    try {
      // 乐观更新
      setTasks(prev => prev.filter(task => task.id !== id))
      await api.deleteTask(id)
    } catch (error) {
      console.error('删除任务失败:', error)
      alert('删除任务失败')
      loadTasks() // 回滚
    }
  }, [loadTasks])

  // 拖拽排序
  const reorderTasks = useCallback(async (newTasks) => {
    setTasks(newTasks)
    try {
      await api.reorderTasks(newTasks)
    } catch (error) {
      console.error('更新排序失败:', error)
      loadTasks()
    }
  }, [loadTasks])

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


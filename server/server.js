import express from 'express'
import cors from 'cors'
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = 3001
const TASKS_FILE = path.join(__dirname, 'data', 'tasks.json')

// 中间件
app.use(cors())
app.use(express.json())

// 确保数据目录存在
async function ensureDataDir() {
  const dataDir = path.join(__dirname, 'data')
  try {
    await fs.access(dataDir)
  } catch {
    await fs.mkdir(dataDir, { recursive: true })
  }
}

// 读取任务
async function readTasks() {
  try {
    const data = await fs.readFile(TASKS_FILE, 'utf-8')
    return JSON.parse(data)
  } catch (error) {
    // 文件不存在则返回空数组
    return []
  }
}

// 写入任务
async function writeTasks(tasks) {
  await fs.writeFile(TASKS_FILE, JSON.stringify(tasks, null, 2), 'utf-8')
}

// API 路由

// 获取所有任务
app.get('/api/tasks', async (req, res) => {
  try {
    const tasks = await readTasks()
    res.json(tasks)
  } catch (error) {
    res.status(500).json({ error: '读取任务失败' })
  }
})

// 添加任务
app.post('/api/tasks', async (req, res) => {
  try {
    const { content, priority, difficulty, notes } = req.body
    
    // 输入验证
    if (!content || typeof content !== 'string' || !content.trim()) {
      return res.status(400).json({ error: '任务内容不能为空' })
    }
    
    const validPriorities = ['P1', 'P2', 'P3', 'P4']
    const validDifficulties = ['易', '中', '难']
    
    const finalPriority = validPriorities.includes(priority) ? priority : 'P2'
    const finalDifficulty = validDifficulties.includes(difficulty) ? difficulty : '中'

    const tasks = await readTasks()
    const newTask = {
      id: Date.now().toString(),
      content: content.trim(),
      notes: notes ? notes.trim() : '', // 新增备注字段
      date: new Date().toISOString().split('T')[0],
      completed: false,
      createdAt: Date.now(),
      order: 0, // 新任务排在最前面
      priority: finalPriority,
      difficulty: finalDifficulty
    }

    // 更新其他任务的 order
    const updatedTasks = tasks.map(task => ({
      ...task,
      order: task.order + 1
    }))

    const allTasks = [newTask, ...updatedTasks]
    await writeTasks(allTasks)
    res.status(201).json(newTask)
  } catch (error) {
    res.status(500).json({ error: '添加任务失败' })
  }
})

// 更新任务
app.put('/api/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params
    const updates = req.body

    const tasks = await readTasks()
    const taskIndex = tasks.findIndex(task => task.id === id)

    if (taskIndex === -1) {
      return res.status(404).json({ error: '任务不存在' })
    }

    tasks[taskIndex] = { ...tasks[taskIndex], ...updates }
    await writeTasks(tasks)
    res.json(tasks[taskIndex])
  } catch (error) {
    res.status(500).json({ error: '更新任务失败' })
  }
})

// 删除任务
app.delete('/api/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params
    const tasks = await readTasks()
    const filteredTasks = tasks.filter(task => task.id !== id)

    if (filteredTasks.length === tasks.length) {
      return res.status(404).json({ error: '任务不存在' })
    }

    await writeTasks(filteredTasks)
    res.json({ message: '删除成功' })
  } catch (error) {
    res.status(500).json({ error: '删除任务失败' })
  }
})

// 批量更新任务顺序
app.put('/api/tasks/reorder/batch', async (req, res) => {
  try {
    const { tasks: reorderedTasks } = req.body
    await writeTasks(reorderedTasks)
    res.json({ message: '排序更新成功' })
  } catch (error) {
    res.status(500).json({ error: '更新排序失败' })
  }
})

// 启动服务器
async function startServer() {
  await ensureDataDir()
  app.listen(PORT, () => {
    console.log(`🚀 服务器运行在 http://localhost:${PORT}`)
    console.log(`📁 数据文件: ${TASKS_FILE}`)
  })
}

startServer()


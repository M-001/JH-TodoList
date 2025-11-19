const API_BASE_URL = 'http://localhost:3001/api'

// 获取所有任务
export async function fetchTasks() {
  const response = await fetch(`${API_BASE_URL}/tasks`)
  if (!response.ok) throw new Error('获取任务失败')
  return response.json()
}

// 添加任务
export async function createTask(content, priority, difficulty, notes) {
  const response = await fetch(`${API_BASE_URL}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content, priority, difficulty, notes })
  })
  if (!response.ok) throw new Error('添加任务失败')
  return response.json()
}

// 更新任务
export async function updateTask(id, updates) {
  const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates)
  })
  if (!response.ok) throw new Error('更新任务失败')
  return response.json()
}

// 删除任务
export async function deleteTask(id) {
  const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
    method: 'DELETE'
  })
  if (!response.ok) throw new Error('删除任务失败')
  return response.json()
}

// 批量更新任务顺序
export async function reorderTasks(tasks) {
  const response = await fetch(`${API_BASE_URL}/tasks/reorder/batch`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ tasks })
  })
  if (!response.ok) throw new Error('更新排序失败')
  return response.json()
}


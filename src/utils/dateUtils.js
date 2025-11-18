// 日期工具函数

// 获取日期的友好显示文本
export function getDateLabel(dateString) {
  const taskDate = new Date(dateString)
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  // 重置时间部分，只比较日期
  const taskDateOnly = new Date(taskDate.getFullYear(), taskDate.getMonth(), taskDate.getDate())
  const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const yesterdayOnly = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate())

  if (taskDateOnly.getTime() === todayOnly.getTime()) {
    return '今天'
  } else if (taskDateOnly.getTime() === yesterdayOnly.getTime()) {
    return '昨天'
  } else {
    // 其他日期都显示具体日期格式
    const year = taskDate.getFullYear()
    const month = taskDate.getMonth() + 1
    const day = taskDate.getDate()
    const currentYear = today.getFullYear()
    
    // 如果是当年，不显示年份
    if (year === currentYear) {
      return `${month}月${day}日`
    } else {
      return `${year}年${month}月${day}日`
    }
  }
}

// 优先级权重
const priorityWeight = {
  'P1': 4,
  'P2': 3,
  'P3': 2,
  'P4': 1
}

// 按日期分组任务
export function groupTasksByDate(tasks) {
  const groups = {}
  
  tasks.forEach(task => {
    const dateLabel = getDateLabel(task.date)
    if (!groups[dateLabel]) {
      groups[dateLabel] = {
        label: dateLabel,
        date: task.date,
        tasks: []
      }
    }
    groups[dateLabel].tasks.push(task)
  })

  // 按日期排序分组（最新的在前面）
  const sortedGroups = Object.values(groups).sort((a, b) => {
    return new Date(b.date) - new Date(a.date)
  })

  // 同一日期内按优先级排序（P1 > P2 > P3 > P4）
  sortedGroups.forEach(group => {
    group.tasks.sort((a, b) => {
      const priorityA = priorityWeight[a.priority || 'P2'] || 0
      const priorityB = priorityWeight[b.priority || 'P2'] || 0
      return priorityB - priorityA
    })
  })

  return sortedGroups
}

// 获取日期分组的排序权重（用于排序）
export function getDateWeight(dateLabel) {
  if (dateLabel === '今天') return 1000
  if (dateLabel === '昨天') return 900
  // 其他日期按照日期字符串自然排序即可
  return 0
}


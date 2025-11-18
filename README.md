# JH-TodoList

一个现代化的任务管理应用，基于 React + Vite 构建。

## ✨ 核心功能

- ✅ **任务管理**：快速创建、标记和删除任务
- 📅 **日期标记**：自动为每个任务添加创建日期
- 🔄 **状态切换**：一键切换任务完成状态
- 📊 **列表分离**：未完成和已完成任务分别展示
- 💾 **数据持久化**：使用 localStorage 本地存储
- 🎨 **现代UI**：响应式设计，美观易用

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 📦 技术栈

- **前端框架**：React 18
- **构建工具**：Vite 5
- **状态管理**：React Hooks (useState, useEffect)
- **数据存储**：localStorage
- **样式方案**：CSS Modules

## 🏗️ 项目结构

```
JH-TodoList/
├── src/
│   ├── components/
│   │   ├── TodoInput.jsx      # 任务输入组件
│   │   ├── TodoList.jsx       # 任务列表组件
│   │   ├── TodoItem.jsx       # 任务项组件
│   │   └── *.css             # 组件样式
│   ├── App.jsx               # 主应用组件
│   ├── main.jsx              # 应用入口
│   └── index.css             # 全局样式
├── index.html                # HTML 模板
├── vite.config.js            # Vite 配置
└── package.json              # 项目配置
```

## 📝 数据结构

```javascript
{
  id: string,           // 唯一标识
  content: string,      // 任务内容
  date: string,         // 创建日期 (YYYY-MM-DD)
  completed: boolean,   // 完成状态
  createdAt: timestamp  // 创建时间戳
}
```

## 🎯 功能特性

### 任务创建
- 输入任务内容后点击"添加"按钮
- 自动添加当前日期前缀
- 新任务显示在未完成列表顶部

### 状态管理
- 点击复选框切换任务状态
- 完成的任务自动转移到"已完成"列表
- 取消完成会回到"未完成"列表

### 数据持久化
- 所有操作实时保存到本地
- 刷新页面数据不丢失
- 关闭浏览器后重新打开数据依然存在

## 📄 License

MIT


#!/bin/bash

echo "🚀 正在启动 JH-TodoList..."
echo ""

# 获取脚本所在目录
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

# 检查依赖是否已安装
if [ ! -d "node_modules" ]; then
    echo "📦 安装前端依赖..."
    npm install
fi

if [ ! -d "server/node_modules" ]; then
    echo "📦 安装后端依赖..."
    (cd server && npm install)
fi

echo ""
echo "✅ 依赖安装完成"
echo ""

# 启动后端服务器
echo "🔧 启动后端服务器 (http://localhost:3001)..."
(cd server && npm start) &
SERVER_PID=$!

# 等待后端启动
sleep 2

# 启动前端开发服务器
echo "🎨 启动前端开发服务器..."
npm run dev &
FRONTEND_PID=$!

echo ""
echo "✨ 应用已启动！"
echo "📝 前端地址: http://localhost:5173"
echo "🔧 后端地址: http://localhost:3001"
echo "📁 数据文件: server/data/tasks.json"
echo ""
echo "按 Ctrl+C 停止所有服务"

# 等待用户中断
trap "kill $SERVER_PID $FRONTEND_PID 2>/dev/null; exit" INT
wait


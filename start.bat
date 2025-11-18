@echo off
chcp 65001 >nul
echo 🚀 正在启动 JH-TodoList...
echo.

REM 检查前端依赖
if not exist "node_modules" (
    echo 📦 安装前端依赖...
    call npm install
)

REM 检查后端依赖
if not exist "server\node_modules" (
    echo 📦 安装后端依赖...
    cd server
    call npm install
    cd ..
)

echo.
echo ✅ 依赖安装完成
echo.

REM 启动后端
echo 🔧 启动后端服务器 (http://localhost:3001)...
start "TodoList-Server" cmd /k "cd server && npm start"

REM 等待后端启动
timeout /t 3 /nobreak >nul

REM 启动前端
echo 🎨 启动前端开发服务器...
start "TodoList-Frontend" cmd /k "npm run dev"

echo.
echo ✨ 应用已启动！
echo 📝 前端地址: http://localhost:5173
echo 🔧 后端地址: http://localhost:3001
echo 📁 数据文件: server\data\tasks.json
echo.
echo 关闭窗口可停止服务
pause


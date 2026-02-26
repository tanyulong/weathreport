#!/bin/bash
# 启动应用的脚本

echo "正在启动 CodeBuddy 应用..."

# 设置 JAVA_HOME
export JAVA_HOME="/c/Program Files/AdoptOpenJDK/jdk-17.0.0.20-hotspot"

echo "启动后端服务..."
cd /c/Users/tanyulong/CodeBuddy/Projects/test/backend-java
/c/Users/tanyulong/CodeBuddy/Projects/test/frontend-vue/apache-maven-3.9.9/bin/mvn spring-boot:run > backend_output.log 2>&1 &

BACKEND_PID=$!
echo "后端服务已启动，PID: $BACKEND_PID"

sleep 10

echo "启动前端服务..."
cd /c/Users/tanyulong/CodeBuddy/Projects/test/frontend-vue
nohup npm run dev > frontend_output.log 2>&1 &

FRONTEND_PID=$!
echo "前端服务已启动，PID: $FRONTEND_PID"

echo ""
echo "=========================================="
echo "应用已启动！"
echo "前端访问地址: http://localhost:3000 或 http://localhost:3001"
echo "后端 API 地址: http://localhost:8080"
echo "=========================================="
echo ""

echo "要停止服务，请运行: pkill -f 'java.*AppApiApplication' && pkill -f 'npm run dev'"
@echo off
echo 正在启动后端服务...

REM 设置 JAVA_HOME
set JAVA_HOME=C:\Program Files\AdoptOpenJDK\jdk-17.0.0.20-hotspot
set PATH=%JAVA_HOME%\bin;%PATH%

REM 启动后端服务，使用不同的端口
cd /d C:\Users\tanyulong\CodeBuddy\Projects\test\backend-java
echo 启动 Spring Boot 应用...
start "CodeBuddy Backend" /min java -jar -Dserver.port=8081 target\app-api-0.3.15.jar

echo 后端服务启动完成，请访问 http://localhost:8081
pause
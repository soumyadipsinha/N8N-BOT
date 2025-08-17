@echo off
echo ========================================
echo   SubspaceMoney Chatbot Startup Script
echo ========================================
echo.

echo Starting n8n backend...
docker-compose up -d
echo.

echo Waiting for n8n to be ready...
timeout /t 10 /nobreak >nul

echo.
echo Installing dependencies...
npm install
echo.

echo Starting React app...
npm start
echo.

echo ========================================
echo   Project is starting up!
echo ========================================
echo.
echo Frontend: http://localhost:3000
echo n8n Backend: http://localhost:5678
echo n8n Login: admin / admin123
echo.
echo Press any key to stop...
pause >nul

echo Stopping services...
docker-compose down
echo.
echo Goodbye!

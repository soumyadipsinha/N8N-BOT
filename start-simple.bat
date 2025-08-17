@echo off
echo ========================================
echo   SubspaceMoney Chatbot (Simple Mode)
echo ========================================
echo.

echo Starting simple backend...
cd simple-backend
npm install
start "Backend" cmd /k "npm start"
cd ..

echo.
echo Waiting for backend to start...
timeout /t 5 /nobreak >nul

echo.
echo Installing React dependencies...
npm install

echo.
echo Starting React app...
start "React App" cmd /k "npm start"

echo.
echo ========================================
echo   Project is starting up!
echo ========================================
echo.
echo Frontend: http://localhost:3000
echo Simple Backend: http://localhost:5678
echo.
echo Both windows will open automatically.
echo Keep them open while using the chatbot.
echo.
echo Press any key to close this window...
pause >nul

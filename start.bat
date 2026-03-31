@echo off
echo ==========================================
echo   COCOMO Estimator -- Quick Start
echo ==========================================

echo.
echo [1/3] Building and starting Backend...
cd backend
start "COCOMO Backend" cmd /k "mvn clean install -DskipTests && mvn spring-boot:run"
cd ..

echo Waiting 20 seconds for backend startup...
timeout /t 20

echo.
echo [2/3] Starting Frontend...
cd frontend
start "COCOMO Frontend" cmd /k "npm install && npm run dev"
cd ..

echo.
echo ==========================================
echo   App: http://localhost:5173
echo   API: http://localhost:8080/api
echo ==========================================
echo.
echo Login: admin@cocomo.com / Admin@123
pause

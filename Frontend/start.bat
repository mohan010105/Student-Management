@echo off
echo =========================================
echo    Starting AcademX Web Application
echo =========================================
echo.
echo Installing any missing dependencies...
call npm install
echo.
echo Launching the development server...
call npm run dev
pause

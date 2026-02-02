@echo off
echo ========================================
echo   Saksham Backend - Quick Deploy
echo ========================================
echo.
echo This script will help you deploy your backend
echo so it can connect to khushiteachergapevalution.lovable.app
echo.
echo Starting backend server...
echo.

start "Saksham Backend" cmd /k "python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000"

timeout /t 3 /nobreak >nul

echo.
echo ========================================
echo   Backend is running at:
echo   http://127.0.0.1:8000
echo ========================================
echo.
echo To make it accessible from the internet:
echo.
echo OPTION 1 - Quick Test (ngrok):
echo   1. Download ngrok from: https://ngrok.com/download
echo   2. Run: ngrok http 8000
echo   3. Copy the https URL ngrok gives you
echo   4. Update your Lovable app with that URL
echo.
echo OPTION 2 - Production (Railway):
echo   1. Install Railway: npm install -g @railway/cli
echo   2. Login: railway login
echo   3. Deploy: railway init then railway up
echo   4. Get URL: railway domain
echo   5. Update your Lovable app with that URL
echo.
echo See DEPLOYMENT_GUIDE.md for detailed instructions
echo.
pause

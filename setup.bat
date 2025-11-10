@echo off
REM Node.js Complete Architecture Guide - Setup Script (Windows)
REM Author: Arosha RJ

echo.
echo ========================================
echo Node.js Complete Architecture Guide - Setup
echo ========================================
echo.

REM Check Node.js
echo Checking Node.js version...
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js is not installed. Please install Node.js 18+ first.
    exit /b 1
)

node -v
echo [OK] Node.js is installed
echo.

REM Check npm
echo Checking npm...
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] npm is not installed.
    exit /b 1
)

npm -v
echo [OK] npm is installed
echo.

REM Install dependencies
echo Installing dependencies...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to install dependencies
    exit /b 1
)
echo [OK] Dependencies installed successfully
echo.

REM Create .env file
if not exist .env (
    echo Creating .env file...
    copy .env.example .env >nul
    echo [OK] .env file created from .env.example
    echo [WARNING] Please update .env with your configuration
) else (
    echo [OK] .env file already exists
)
echo.

REM Create logs directory
echo Creating logs directory...
if not exist logs mkdir logs
echo [OK] Logs directory created
echo.

REM Build TypeScript
echo Building TypeScript...
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] TypeScript build failed
    exit /b 1
)
echo [OK] TypeScript build successful
echo.

REM Summary
echo.
echo ========================================
echo [OK] Setup completed successfully!
echo.
echo Next steps:
echo   1. Update .env with your configuration
echo   2. Run 'npm run dev' to start development server
echo   3. Run examples: 'npx ts-node src/examples/01-event-loop.ts'
echo   4. Read documentation in docs/ folder
echo.
echo Quick commands:
echo   npm run dev      - Start development server
echo   npm run build    - Build TypeScript
echo   npm start        - Start production server
echo   npm test         - Run tests
echo.
echo Documentation:
echo   README.md        - Main documentation
echo   QUICK-START.md   - Quick start guide
echo   docs/            - Detailed guides
echo.
echo Happy coding!
echo ========================================
echo.

pause

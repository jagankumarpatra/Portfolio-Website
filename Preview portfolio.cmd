@echo off
setlocal
cd /d "%~dp0"
set "PORTFOLIO_NEXT_DIST_DIR=.next-career-build"
if not exist node_modules\.bin\next.cmd (
  call npm ci
  if errorlevel 1 exit /b 1
)
call npm run build
if errorlevel 1 exit /b 1
call npm start -- --hostname 127.0.0.1

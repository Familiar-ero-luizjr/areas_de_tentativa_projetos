@echo off
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel%==0 (
  py -3 servir.py --open
) else (
  python servir.py --open
)
pause

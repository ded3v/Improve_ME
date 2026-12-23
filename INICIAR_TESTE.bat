@echo off
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel%==0 (py integrations\server.py --abrir) else (python integrations\server.py --abrir)
pause

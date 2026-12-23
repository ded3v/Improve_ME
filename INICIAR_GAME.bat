@echo off
setlocal
cd /d "%~dp0"
if errorlevel 1 goto erro

rem Procura uma instalacao compativel do Python 3.
py -3 -c "import sys; sys.exit(sys.version_info < (3, 10))" >nul 2>&1
if not errorlevel 1 goto iniciar_py
python -c "import sys; sys.exit(sys.version_info < (3, 10))" >nul 2>&1
if not errorlevel 1 goto iniciar_python

echo Python 3.10 ou superior nao encontrado.
echo Instale em https://www.python.org/downloads/ e abra este arquivo novamente.
echo Consulte INICIAR_GAME.md para outras formas de iniciar.
pause
exit /b 1

:iniciar_py
py -3 integrations\server.py --abrir
if errorlevel 1 goto erro
exit /b 0

:iniciar_python
python integrations\server.py --abrir
if errorlevel 1 goto erro
exit /b 0

:erro
echo.
echo Nao foi possivel iniciar o jogo. Consulte INICIAR_GAME.md.
pause
exit /b 1

@echo off
REM Zweitaktgemisch - Start Script für Windows

echo.
echo ========================================
echo  Zweitaktgemisch - Entwicklungsserver
echo ========================================
echo.

REM Überprüfe ob pnpm installiert ist
where pnpm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo FEHLER: pnpm ist nicht installiert!
    echo.
    echo Installiere pnpm mit:
    echo   npm install -g pnpm
    echo.
    pause
    exit /b 1
)

REM Überprüfe ob node_modules existiert
if not exist "node_modules" (
    echo Dependencies werden installiert...
    echo.
    call pnpm install
    echo.
)

REM Starte den Entwicklungsserver
echo Starte Entwicklungsserver...
echo.
echo Die App läuft unter: http://localhost:5173
echo.
echo Drücke Ctrl+C um den Server zu beenden.
echo.

call pnpm dev

pause

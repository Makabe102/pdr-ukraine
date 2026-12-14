@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ========================================================
echo   ПДР України 2026 — Тренажер Іспиту ГСЦ МВС (Кат. B)
echo   Відкриваємо локальний сервер: http://localhost:8089
echo ========================================================
start "" http://localhost:8089
where python >nul 2>&1
if %ERRORLEVEL%==0 (
  python -m http.server 8089 --bind localhost
  goto :eof
)
where npx >nul 2>&1
if %ERRORLEVEL%==0 (
  npx --yes http-server -p 8089 -a localhost -c-1
  goto :eof
)
echo Не знайдено Python або Node.js. Відкриваємо index.html напряму...
start "" "%~dp0index.html"

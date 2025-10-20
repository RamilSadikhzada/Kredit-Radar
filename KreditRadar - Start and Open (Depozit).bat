@echo off
setlocal ENABLEDELAYEDEXPANSION

REM Change to project directory (this script's folder)
cd /d "%~dp0"

echo === Bank Radar Starter ===

REM Check Node.js
where node >nul 2>nul
if errorlevel 1 (
  echo [X] Node.js tapilmadi. Lutfen Node.js qurasdirin.
  start "" "https://nodejs.org/en/download"
  pause
  exit /b 1
)

REM Check npm
where npm >nul 2>nul
if errorlevel 1 (
  echo [X] npm tapilmadi. Lutfen Node.js (npm) qurasdirin.
  start "" "https://nodejs.org/en/download"
  pause
  exit /b 1
)

REM Install deps if needed
if not exist node_modules (
  echo [ ] Asililiqlar qurasdirilir (npm install)...
  call npm install || goto :fail
)

REM Start dev server in a new terminal window
echo [ ] Server ishe salinir: npm run dev
start "Bank Radar Dev Server" cmd /k npm run dev

REM Wait until server responds on http://localhost:4321
echo [ ] Server hazir olana qeder gozleyin...
powershell -NoProfile -Command "for($i=0;$i -lt 60;$i++){ try { $r=Invoke-WebRequest -Uri http://localhost:4321 -UseBasicParsing -TimeoutSec 2; if($r.StatusCode -ge 200){ exit 0 } } catch { }; Start-Sleep -Seconds 1 }; exit 1"
if errorlevel 1 (
  echo [!] Servere qosulmaq mumkun olmadi. Yeniden yoxlanilir.
)

set "URL=http://localhost:4321/depozit"

REM Try Chrome explicit paths first, then fallback to default browser
set "CHROME1=C:\Program Files\Google\Chrome\Application\chrome.exe"
set "CHROME2=C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"

if exist "%CHROME1%" (
  start "" "%CHROME1%" "%URL%"
  goto :end
)
if exist "%CHROME2%" (
  start "" "%CHROME2%" "%URL%"
  goto :end
)

start "" "%URL%"
goto :end

:fail
echo [X] Qurasdirma ve ya ishe salma zamani xeta bash verdi.
pause
exit /b 1

:end
echo [OK] Bank Radar acildi: %URL%
endlocal


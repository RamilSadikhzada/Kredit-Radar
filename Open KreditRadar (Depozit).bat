@echo off
setlocal
set "URL=http://localhost:4321/depozit"
set "CHROME1=C:\Program Files\Google\Chrome\Application\chrome.exe"
set "CHROME2=C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"

if exist "%CHROME1%" (
  start "" "%CHROME1%" "%URL%"
  goto :eof
)
if exist "%CHROME2%" (
  start "" "%CHROME2%" "%URL%"
  goto :eof
)
start "" chrome "%URL%"
endlocal


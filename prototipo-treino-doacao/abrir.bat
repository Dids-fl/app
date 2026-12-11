@echo off
rem Abre o prototipo "Pote" como janela de app vertical no Microsoft Edge.
rem Serve a pasta em http://127.0.0.1:8765 (o modelo .onnx nao carrega via file://).
setlocal
set "PORTA=8765"
set "PASTA=%~dp0"
set "PASTA=%PASTA:~0,-1%"
set "URL=http://127.0.0.1:%PORTA%/index.html"

rem Servidor ja rodando? Entao so abre a janela.
powershell -NoProfile -Command "try{Invoke-WebRequest -UseBasicParsing -TimeoutSec 1 '%URL%' | Out-Null; exit 0}catch{exit 1}"
if not errorlevel 1 goto abrir

where py >nul 2>nul
if errorlevel 1 goto arquivo
start "Pote - servidor local (pode minimizar)" /min py -3.12 -m http.server %PORTA% --bind 127.0.0.1 --directory "%PASTA%"
powershell -NoProfile -Command "for($i=0;$i -lt 20;$i++){try{Invoke-WebRequest -UseBasicParsing -TimeoutSec 1 '%URL%' | Out-Null; exit 0}catch{Start-Sleep -Milliseconds 300}}; exit 1"
if errorlevel 1 goto arquivo

:abrir
start "" msedge --app="%URL%" --window-size=430,900
if errorlevel 1 start "" "%URL%"
goto :eof

:arquivo
rem Sem Python: abre direto do arquivo (o modelo treinado fica desligado, so o zero-shot).
set "HTML=%~dp0index.html"
set "FURL="
for /f "usebackq delims=" %%U in (`powershell -NoProfile -ExecutionPolicy Bypass -Command "([System.Uri]$env:HTML).AbsoluteUri"`) do set "FURL=%%U"
if not defined FURL (start "" "%HTML%" & goto :eof)
start "" msedge --app="%FURL%" --window-size=430,900
if errorlevel 1 start "" "%HTML%"

@echo off
REM Inicia la guía interactiva de Hematopoyesis y la abre en el navegador.
REM Si el servidor ya está encendido, solo abre el navegador.
curl -s -o nul http://localhost:5173/ && (
  echo La guia ya esta en marcha: abriendo http://localhost:5173
  start "" http://localhost:5173/
  exit /b 0
)
cd /d "%~dp0app"
if not exist node_modules (
  echo Instalando dependencias por primera vez...
  call npm install
)
call npm run dev -- --open

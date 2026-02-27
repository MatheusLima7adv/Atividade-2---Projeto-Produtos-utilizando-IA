@echo off
REM Script para iniciar MySQL no Windows

echo.
echo ========================================
echo  Iniciando MySQL...
echo ========================================
echo.

REM Opção 1: Usando net start (se MySQL está instalado como serviço)
echo Tentando iniciar MySQL como serviço...
net start MySQL80

if errorlevel 1 (
    echo.
    echo MySQL não encontrado como serviço.
    echo.
    echo Tente uma das opções abaixo:
    echo.
    echo 1. Abra o MySQL Workbench
    echo 2. Use o Services do Windows (Services.msc) e procure por MySQL80
    echo 3. Abra um CMD como Administrador e execute:
    echo    net start MySQL80
    echo.
    echo Se MySQL não está instalado, baixe em:
    echo https://dev.mysql.com/downloads/mysql/
    echo.
    pause
) else (
    echo.
    echo ✓ MySQL iniciado com sucesso!
    echo.
    pause
)

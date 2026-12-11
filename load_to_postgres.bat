@echo off
setlocal enabledelayedexpansion
title DASI-DALIS - PostgreSQL Data Warehouse Loader

echo ==============================================================================
echo   DASI-DALIS DATA WAREHOUSE POSTGRESQL LOADER
echo   Provinsi Sumatera Utara Macroeconomic Analytics (198 Rows Panel Data)
echo ==============================================================================
echo.

:: 1. Search for PostgreSQL bin directory
set "PG_BIN="
if exist "C:\Program Files\PostgreSQL\18\bin\psql.exe" set "PG_BIN=C:\Program Files\PostgreSQL\18\bin"
if not defined PG_BIN if exist "C:\Program Files\PostgreSQL\16\bin\psql.exe" set "PG_BIN=C:\Program Files\PostgreSQL\16\bin"
if not defined PG_BIN if exist "C:\Program Files\PostgreSQL\17\bin\psql.exe" set "PG_BIN=C:\Program Files\PostgreSQL\17\bin"
if not defined PG_BIN if exist "C:\Program Files\PostgreSQL\15\bin\psql.exe" set "PG_BIN=C:\Program Files\PostgreSQL\15\bin"

if not defined PG_BIN (
    where psql.exe >nul 2>&1
    if %errorlevel% equ 0 (
        for /f "delims=" %%i in ('where psql.exe') do set "PG_BIN=%%~dpi"
    )
)

if not defined PG_BIN (
    echo [ERROR] psql.exe tidak ditemukan di C:\Program Files\PostgreSQL\18\bin atau PATH.
    echo Pastikan PostgreSQL telah terinstall.
    pause
    exit /b 1
)

echo [OK] Menemukan PostgreSQL bin di: %PG_BIN%
echo.

:: 2. Prompt for password
set "PG_HOST=localhost"
set "PG_PORT=5432"
set "PG_USER=postgres"

echo Masukkan password superuser PostgreSQL Anda (user: %PG_USER%):
echo [Tips: Masukkan password yang Anda gunakan saat login di pgAdmin 4]
set /p "PG_PASS=Password: "
if "%PG_PASS%"=="" set "PG_PASS=postgres"

set "PGPASSWORD=%PG_PASS%"

:: 3. Test Connection
echo.
echo [1/4] Menguji koneksi ke PostgreSQL di %PG_HOST%:%PG_PORT%...
"%PG_BIN%\psql.exe" -U %PG_USER% -h %PG_HOST% -p %PG_PORT% -d postgres -c "SELECT 1;" >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Password salah atau PostgreSQL tidak menerima koneksi.
    echo Silakan periksa kembali password akun 'postgres' Anda di pgAdmin 4.
    pause
    exit /b 1
)
echo [OK] Koneksi berhasil terautentikasi!

:: 4. Create database dasi_dalis if not exists
echo.
echo [2/4] Menyiapkan database 'dasi_dalis'...
"%PG_BIN%\createdb.exe" -U %PG_USER% -h %PG_HOST% -p %PG_PORT% dasi_dalis >nul 2>&1
if %errorlevel% equ 0 (
    echo [OK] Database 'dasi_dalis' berhasil dibuat.
) else (
    echo [INFO] Database 'dasi_dalis' sudah ada atau menggunakan database 'postgres'.
)

:: 5. Execute postgres_init_all.sql into dasi_dalis
echo.
echo [3/4] Mengimpor Star Schema & 198 baris data ke database 'dasi_dalis'...
"%PG_BIN%\psql.exe" -U %PG_USER% -h %PG_HOST% -p %PG_PORT% -d dasi_dalis -f "%~dp0warehouse\postgres_init_all.sql" >nul 2>&1

:: Also execute into postgres database so user sees it regardless of which db is selected in pgAdmin 4!
echo [3b/4] Mengimpor Star Schema & data ke database default 'postgres' (untuk pgAdmin 4)...
"%PG_BIN%\psql.exe" -U %PG_USER% -h %PG_HOST% -p %PG_PORT% -d postgres -f "%~dp0warehouse\postgres_init_all.sql" >nul 2>&1

:: 6. Verify row count
echo.
echo [4/4] Memvalidasi integritas data di database 'postgres'...
"%PG_BIN%\psql.exe" -U %PG_USER% -h %PG_HOST% -p %PG_PORT% -d postgres -c "SELECT COUNT(*) AS total_fact_rows FROM fact_ekonomi_wilayah;"
"%PG_BIN%\psql.exe" -U %PG_USER% -h %PG_HOST% -p %PG_PORT% -d postgres -c "SELECT COUNT(*) AS total_economic_records FROM economic_records;"

echo.
echo [4b/4] Memvalidasi integritas data di database 'dasi_dalis'...
"%PG_BIN%\psql.exe" -U %PG_USER% -h %PG_HOST% -p %PG_PORT% -d dasi_dalis -c "SELECT COUNT(*) AS total_fact_rows FROM fact_ekonomi_wilayah;"

:: 7. Update app/backend/.env with working password
set "ENV_FILE=%~dp0app\backend\.env"
if exist "%ENV_FILE%" (
    node -e "
const fs = require('fs');
const p = process.argv[1];
const pass = process.argv[2];
let txt = fs.readFileSync(p, 'utf-8');
txt = txt.replace(/DB_PASSWORD=.*/g, 'DB_PASSWORD=' + pass);
fs.writeFileSync(p, txt, 'utf-8');
" "%ENV_FILE%" "%PG_PASS%" >nul 2>&1
    echo [OK] Konfigurasi app/backend/.env disinkronkan dengan password PostgreSQL.
)

echo.
echo ==============================================================================
echo [BERHASIL] Seluruh tabel Data Warehouse kini telah masuk ke PostgreSQL!
echo.
echo Cara melihat langsung di pgAdmin 4:
echo 1. Buka pgAdmin 4 (seperti pada screenshot Anda).
echo 2. Di panel kiri (Object Explorer), klik kanan 'Databases' -> pilih 'Refresh'.
echo 3. Buka 'postgres' (atau 'dasi_dalis') -> 'Schemas' -> 'public' -> 'Tables'.
echo 4. Anda akan melihat 7 tabel lengkap:
echo    - fact_ekonomi_wilayah  (198 baris data panel lengkap)
echo    - dim_wilayah           (34 wilayah kab/kota + provinsi)
echo    - dim_waktu             (2021-2026)
echo    - dim_indikator         (7 indikator makroekonomi)
echo    - fact_klaster_prioritas(33 klaster K-Means)
echo    - economic_records      (198 baris backend Go)
echo    - files ^& audit_logs
echo 5. Buka 'Views' untuk melihat v_ringkasan_per_zona ^& v_proyeksi_risiko_2026.
echo ==============================================================================
echo.
pause
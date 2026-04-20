@echo off
setlocal

echo ==================================================
echo Starting MT MODA CREAZ Platform Natively
echo ==================================================

set USE_NATIVE=True

echo.
echo [1/4] Setting up Python backend...
cd backend
if not exist venv (
    echo Creating virtual environment...
    python -m venv venv
)
call venv\Scripts\activate
echo Installing requirements...
pip install -r requirements.txt

echo.
echo [2/4] Running database migrations...
python manage.py migrate

echo.
echo [3/4] Starting backend server in background...
start cmd /k "call venv\Scripts\activate & set USE_NATIVE=True & python manage.py runserver"

echo.
echo [4/4] Starting frontend development server...
cd ..\frontend
if not exist node_modules (
    echo Installing npm dependencies...
    call npm install
)
echo Starting Vite server...
call npm run dev

endlocal

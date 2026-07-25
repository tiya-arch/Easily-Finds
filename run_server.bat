@echo off
python -m pip install --user virtualenv >nul 2>&1
if not exist ".venv" (
    python -m venv .venv
)
call .venv\Scripts\activate
pip install -r requirements.txt
python server.py
pause

@echo off
REM GEO ESCAPE - local web server
cd /d "%~dp0"
echo Starting GEO ESCAPE on http://localhost:8765
echo Open this address in your browser. Press Ctrl+C to stop.
python -m http.server 8765

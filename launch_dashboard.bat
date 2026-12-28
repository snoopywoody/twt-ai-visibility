@echo off
title ATLAS GEO // The Whole Truth Foods Cockpit
echo Starting ATLAS GEO Decision Cockpit on http://localhost:8090 ...
start "" "http://localhost:8090"
python -m http.server 8090 --directory "%~dp0web"

@echo off
setlocal
cd /d "%~dp0"
set "QUIZ_ROOT=%CD%"
powershell -NoProfile -ExecutionPolicy Bypass -Command "Add-Type -AssemblyName System.Web; $root = $env:QUIZ_ROOT; $src = Join-Path $root 'data\questions.txt'; if (-not (Test-Path -LiteralPath $src)) { Write-Host 'Missing data\questions.txt'; exit 1 }; $utf8 = New-Object System.Text.UTF8Encoding $false; function Read-Optional([string]$rel) { $p = Join-Path $root $rel; if (Test-Path -LiteralPath $p) { return [System.IO.File]::ReadAllText($p, $utf8) }; return '' }; function Js([string]$value) { return [char]34 + [System.Web.HttpUtility]::JavaScriptStringEncode($value) + [char]34 }; $text = [System.IO.File]::ReadAllText($src, $utf8); $nl = [Environment]::NewLine; $js = 'window.QUIZ_SOURCE = ' + (Js $text) + ';' + $nl + 'window.TEAMS_SOURCE = ' + (Js (Read-Optional 'data\teams.txt')) + ';' + $nl + 'window.PRELIMS_SOURCE = ' + (Js (Read-Optional 'data\prelims.txt')) + ';' + $nl + 'window.QUIZ_NAME = ' + (Js (Read-Optional 'data\quiz_name.txt')) + ';' + $nl + 'window.QUIZ_SUBTITLE = ' + (Js (Read-Optional 'data\subtitle.txt')) + ';' + $nl + 'window.QUIZ_LOGO = ' + (Js (Read-Optional 'data\logo.txt')) + ';' + $nl + 'window.QUIZ_RULES = ' + (Js (Read-Optional 'data\rules.txt')) + ';'; $dest = Join-Path $root 'data\pack.js'; $header = '// Generated from the data folder by Start Quiz.bat. Do not edit.' + $nl; [System.IO.File]::WriteAllText($dest, $header + $js + $nl, $utf8)"
if errorlevel 1 (
  echo Could not prepare the question pack.
  pause
  exit /b 1
)
start "" "%~dp0index.html"
endlocal

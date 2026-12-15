# Synchronizes the file-based NoSQL database (db.json) into db.js.
# This allows index.html to load the database directly via file:// without a local HTTP server.
$ErrorActionPreference = "Stop"
$dir = Split-Path -Parent $MyInvocation.MyCommand.Path
$jsonPath = Join-Path $dir "db.json"
$jsPath = Join-Path $dir "db.js"

$rawJson = Get-Content -Path $jsonPath -Raw -Encoding UTF8

# Validate JSON syntax before writing db.js
$null = $rawJson | ConvertFrom-Json

$jsContent = "// Auto-generated from db.json by sync-db.ps1 — do not edit manually.`r`nwindow.KNOWHOW_DB = $rawJson;`r`n"
[System.IO.File]::WriteAllText($jsPath, $jsContent, (New-Object System.Text.UTF8Encoding($false)))
Write-Host "Synchronized db.js from db.json ($jsPath)"

param(
    [string]$TaskName = "NotesApp-KeepAlive",
    [string]$ScriptPath,
    [string]$BaseUrl = "http://localhost:3000"
)

$ErrorActionPreference = "Stop"

if (-not $ScriptPath) {
    $ScriptPath = Join-Path $PSScriptRoot "keep-alive.ps1"
}

$action = New-ScheduledTaskAction -Execute "powershell.exe" `
    -Argument "-NoProfile -WindowStyle Hidden -File `"$ScriptPath`" -BaseUrl `"$BaseUrl`""

$trigger = New-ScheduledTaskTrigger -Daily -At "06:00"

$principal = New-ScheduledTaskPrincipal -UserId "SYSTEM" -LogonType ServiceAccount -RunLevel Highest

$settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable

try {
    Register-ScheduledTask -TaskName $TaskName `
        -Action $action `
        -Trigger $trigger `
        -Principal $principal `
        -Settings $settings `
        -Force

    Write-Output "Task '$TaskName' registered. Triggers daily at 06:00 and 18:00."

    $secondTrigger = New-ScheduledTaskTrigger -Daily -At "18:00"
    $task = Get-ScheduledTask -TaskName $TaskName
    $task.Triggers += $secondTrigger
    $task | Set-ScheduledTask

    Write-Output "Second trigger added at 18:00."
    Write-Output "The app will ping $BaseUrl/api/heartbeat twice daily."
} catch {
    Write-Error "Failed to register task: $($_.Exception.Message)"
    exit 1
}

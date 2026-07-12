param(
    [string]$BaseUrl = "http://localhost:3000"
)

$endpoints = @(
    "$BaseUrl/api/heartbeat"
)

foreach ($url in $endpoints) {
    try {
        $response = Invoke-RestMethod -Uri $url -Method Get -TimeoutSec 15
        $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
        Write-Output "[$timestamp] OK $url -> $($response.status)"
    } catch {
        $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
        Write-Output "[$timestamp] FAIL $url -> $($_.Exception.Message)"
    }
}

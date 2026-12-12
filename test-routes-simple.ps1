# Simple ZT Lounge Route Verification Script

$baseUrl = "http://localhost:3000"
$routes = @(
    @{ name = "Home"; path = "/" },
    @{ name = "Gallery"; path = "/gallery" },
    @{ name = "Contact"; path = "/contact" },
    @{ name = "Conference"; path = "/business/conference" },
    @{ name = "Events"; path = "/business/events" },
    @{ name = "Grooming Care"; path = "/business/grooming-care" },
    @{ name = "Lounge"; path = "/experiences/lounge" },
    @{ name = "Restaurant"; path = "/experiences/restaurant" },
    @{ name = "Restaurant Menu"; path = "/experiences/restaurant-menu" },
    @{ name = "VIP"; path = "/experiences/vip" }
)

Write-Host "🚀 Starting ZT Lounge Route Verification" -ForegroundColor Green
Write-Host "📍 Base URL: $baseUrl" -ForegroundColor Cyan
Write-Host "📋 Routes to test: $($routes.Length)" -ForegroundColor Cyan

$passed = 0
$failed = 0

foreach ($route in $routes) {
    Write-Host "🔍 Testing $($route.name) ($($route.path))..." -ForegroundColor Yellow
    
    try {
        $response = Invoke-WebRequest -Uri "$baseUrl$route.path" -Method GET -TimeoutSec 10 -ErrorAction Stop
        $passed++
        Write-Host "✅ $($route.name): SUCCESS (Status: $($response.StatusCode))" -ForegroundColor Green
    }
    catch {
        $failed++
        Write-Host "❌ $($route.name): FAILED" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "📊 Test Results Summary:" -ForegroundColor Cyan
Write-Host "   ✅ Passed: $passed" -ForegroundColor Green
Write-Host "   ❌ Failed: $failed" -ForegroundColor Red
Write-Host "   📋 Total: $($routes.Length)" -ForegroundColor Cyan

if ($failed -eq 0) {
    Write-Host ""
    Write-Host "🎉 All routes are working correctly!" -ForegroundColor Green
}
else {
    Write-Host ""
    Write-Host "⚠️  Some routes failed. Check the logs above for details." -ForegroundColor Yellow
}

# Save results
$timestamp = Get-Date -Format "o"
$result = @{
    Timestamp = $timestamp
    BaseUrl = $baseUrl
    TotalRoutes = $routes.Length
    PassedRoutes = $passed
    FailedRoutes = $failed
}

# Ensure results directory exists
if (-not (Test-Path "test-results")) {
    New-Item -ItemType Directory -Path "test-results" | Out-Null
}

# Save results
$result | ConvertTo-Json -Depth 10 | Out-File -FilePath "test-results\route-verification-results.json"

Write-Host ""
Write-Host "📁 Results saved to: test-results\route-verification-results.json" -ForegroundColor Cyan
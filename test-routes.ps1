# ZT Lounge Route Verification Script
# Tests all 10 active public pages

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

$results = @()

Write-Host "🚀 Starting ZT Lounge Route Verification" -ForegroundColor Green
Write-Host "📍 Base URL: $baseUrl" -ForegroundColor Cyan
foreach ($route in $routes) {
    Write-Host "🔍 Testing $($route.name) ($($route.path))..." -ForegroundColor Yellow
    
    try {
        $response = Invoke-WebRequest -Uri "$baseUrl$route.path" -Method GET -TimeoutSec 15 -ErrorAction Stop
        
        $result = @{
            Name = $route.name
            Path = $route.path
            Status = "Success"
            StatusCode = $response.StatusCode
            ContentLength = $response.RawContentLength
            ResponseTime = $response.ResponseTime.TotalSeconds
            Errors = @()
            Warnings = @()
            HasHydrationErrors = $false
            HasDbErrors = $false
            HasRuntimeErrors = $false
            FallbackUI = $false
        }
        
        # Check content for errors
        $content = $response.Content
        
        if ($content -match "hydration mismatch" -or $content -match "hydration error") {
            $result.HasHydrationErrors = $true
            $result.Errors += "Hydration mismatch detected"
        }
        
        if ($content -match "database error" -or $content -match "connection failed" -or $content -match "query failed") {
            $result.HasDbErrors = $true
            $result.Errors += "Database error detected"
        }
        
        if ($content -match "runtime error" -or $content -match "uncaught exception") {
            $result.HasRuntimeErrors = $true
            $result.Errors += "Runtime error detected"
        }
        
        if ($content -match "ZT Lounge Meru" -and $content -match "Contact Us" -and $content -notmatch "page not found") {
            $result.FallbackUI = $true
            $result.Warnings += "Using fallback UI - no page data found"
        }
        
        # Check content length
        if ($result.ContentLength -lt 1000) {
            $result.Warnings += "Small page content - may indicate missing content"
        }
        
        if ($result.Errors.Count -gt 0) {
            $result.Status = "Failed"
        }
        
        Write-Host "✅ $($route.name): $($result.Status.ToUpper()) ($($result.Errors.Count) errors, $($result.Warnings.Count) warnings)" -ForegroundColor $(if ($result.Status -eq "Success") { "Green" } else { "Red" })
        
    } catch {
        $result = @{
            Name = $route.name
            Path = $route.path
            Status = "Failed"
            StatusCode = $null
            ContentLength = 0
            ResponseTime = 0
            Errors = @("Request failed: $($_.Exception.Message)")
            Warnings = @()
            HasHydrationErrors = $false
            HasDbErrors = $false
            HasRuntimeErrors = $false
            FallbackUI = $false
        }
        
        Write-Host "❌ $($route.name): FAILED - $($_.Exception.Message)" -ForegroundColor Red
    }
    
    $results += $result
    Write-Host ""
}

# Generate summary
$passed = ($results | Where-Object { $_.Status -eq "Success" }).Count
$failed = ($results | Where-Object { $_.Status -eq "Failed" }).Count
$total = $results.Count

Write-Host "📊 Test Results Summary:" -ForegroundColor Cyan
Write-Host "   ✅ Passed: $passed" -ForegroundColor Green
Write-Host "   ❌ Failed: $failed" -ForegroundColor Red
Write-Host "   📋 Total: $total" -ForegroundColor Cyan

# Generate recommendations
$failedRoutes = $results | Where-Object { $_.Status -eq "Failed" }
$hydrationErrors = $results | Where-Object { $_.HasHydrationErrors }
$dbErrors = $results | Where-Object { $_.HasDbErrors }
$fallbackUI = $results | Where-Object { $_.FallbackUI }

Write-Host ""
Write-Host "🔍 Detailed Analysis:" -ForegroundColor Cyan

if ($failedRoutes.Count -gt 0) {
    Write-Host "   🔴 Critical Issues: $($failedRoutes.Name -join ', ')" -ForegroundColor Red
}

if ($hydrationErrors.Count -gt 0) {
    Write-Host "   💧 Hydration Issues: $($hydrationErrors.Name -join ', ')" -ForegroundColor Yellow
}

if ($dbErrors.Count -gt 0) {
    Write-Host "   🗄️ Database Issues: $($dbErrors.Name -join ', ')" -ForegroundColor Yellow
}

if ($fallbackUI.Count -gt 0) {
    Write-Host "   📝 Content Issues: $($fallbackUI.Name -join ', ')" -ForegroundColor Yellow
}

if ($failed -eq 0) {
    Write-Host ""
    Write-Host "🎉 All routes are working correctly! No immediate action required." -ForegroundColor Green
}

# Save results to file
$resultsFile = "test-results\route-verification-results.json"
$reportFile = "test-results\route-verification-report.md"

# Ensure results directory exists
if (-not (Test-Path "test-results")) {
    New-Item -ItemType Directory -Path "test-results" | Out-Null
}

# Save JSON results
$jsonResults = @{
    Timestamp = Get-Date -Format "o"
    BaseUrl = $baseUrl
    TotalRoutes = $total
    PassedRoutes = $passed
    FailedRoutes = $failed
    Routes = $results
}

$jsonResults | ConvertTo-Json -Depth 10 | Out-File -FilePath $resultsFile

Write-Host ""
Write-Host "📁 Reports saved to: test-results" -ForegroundColor Cyan
Write-Host "   📄 JSON results: $resultsFile" -ForegroundColor Cyan
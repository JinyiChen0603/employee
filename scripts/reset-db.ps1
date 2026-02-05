# Complete database reset (clear all tables)
# For complete restart

Write-Host ""
Write-Host "================================" -ForegroundColor Red
Write-Host "  Complete Database Reset" -ForegroundColor Red
Write-Host "================================" -ForegroundColor Red
Write-Host ""
Write-Host "WARNING: This will delete ALL data in all tables!" -ForegroundColor Red
Write-Host ""

# First confirmation
$confirmation1 = Read-Host "Confirm complete database reset? (yes/no)"
if ($confirmation1 -ne 'yes') {
    Write-Host "Operation cancelled" -ForegroundColor Yellow
    exit
}

# Second confirmation
Write-Host ""
Write-Host "Final confirmation: All data will be permanently deleted!" -ForegroundColor Red
$confirmation2 = Read-Host "Type RESET to confirm"
if ($confirmation2 -ne 'RESET') {
    Write-Host "Operation cancelled" -ForegroundColor Yellow
    exit
}

Write-Host ""
Write-Host "Resetting database..." -ForegroundColor Yellow
Write-Host ""

try {
    # Use TRUNCATE to clear all tables (CASCADE handles foreign keys)
    $sql = @"
TRUNCATE TABLE 
    exam_results,
    exams,
    status_history,
    onboarding_docs,
    applications,
    resumes,
    jobs,
    audit_logs,
    users 
CASCADE;
"@

    docker exec postgres-recruitment psql -U postgres -d employee_recruitment -c $sql 2>&1 | Out-Null

    Write-Host "[OK] All tables cleared" -ForegroundColor Green
    
    Write-Host ""
    Write-Host "Verifying..." -ForegroundColor Yellow
    
    # Verify table counts
    $tables = @("users", "resumes", "applications", "exams", "exam_results")
    Write-Host ""
    Write-Host "Current statistics:" -ForegroundColor Cyan
    
    foreach ($table in $tables) {
        $count = docker exec postgres-recruitment psql -U postgres -d employee_recruitment -t -c "SELECT COUNT(*) FROM $table;" 2>&1
        $count = $count.Trim()
        Write-Host "  $table : $count" -ForegroundColor White
    }
    
    Write-Host ""
    Write-Host "================================" -ForegroundColor Green
    Write-Host "  [OK] Reset completed!" -ForegroundColor Green
    Write-Host "================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "Ready to start fresh!" -ForegroundColor Cyan
    Write-Host ""
    
} catch {
    Write-Host ""
    Write-Host "[ERROR] Reset failed: $_" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please ensure:" -ForegroundColor Yellow
    Write-Host "  1. Docker Desktop is running" -ForegroundColor White
    Write-Host "  2. postgres-recruitment container is running" -ForegroundColor White
    Write-Host ""
    exit 1
}

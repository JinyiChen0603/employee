# Clear database users and resumes
# For quick testing restart

Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
Write-Host "  Database Cleanup Script" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Confirmation
$confirmation = Read-Host "Clear all users and resumes data? (y/n)"
if ($confirmation -ne 'y') {
    Write-Host "Operation cancelled" -ForegroundColor Yellow
    exit
}

Write-Host ""
Write-Host "Clearing database..." -ForegroundColor Yellow
Write-Host ""

try {
    # Clear users table
    docker exec postgres-recruitment psql -U postgres -d employee_recruitment -c "DELETE FROM users;" 2>&1 | Out-Null
    Write-Host "[OK] Users table cleared" -ForegroundColor Green

    # Clear resumes table
    docker exec postgres-recruitment psql -U postgres -d employee_recruitment -c "DELETE FROM resumes;" 2>&1 | Out-Null
    Write-Host "[OK] Resumes table cleared" -ForegroundColor Green

    # Clear exam results table
    docker exec postgres-recruitment psql -U postgres -d employee_recruitment -c "DELETE FROM exam_results;" 2>&1 | Out-Null
    Write-Host "[OK] Exam results table cleared" -ForegroundColor Green

    Write-Host ""
    Write-Host "Verifying..." -ForegroundColor Yellow
    
    # Verify user count
    $userCount = docker exec postgres-recruitment psql -U postgres -d employee_recruitment -t -c "SELECT COUNT(*) FROM users;" 2>&1
    $userCount = $userCount.Trim()
    
    Write-Host ""
    Write-Host "Current statistics:" -ForegroundColor Cyan
    Write-Host "  Users count: $userCount" -ForegroundColor White
    
    Write-Host ""
    Write-Host "================================" -ForegroundColor Green
    Write-Host "  [OK] Cleanup completed!" -ForegroundColor Green
    Write-Host "================================" -ForegroundColor Green
    Write-Host ""
    Write-Host "Register new users:" -ForegroundColor Cyan
    Write-Host "  Company HR: http://localhost:3000/register?role=company" -ForegroundColor White
    Write-Host "  Teacher: http://localhost:3000/register?role=candidate" -ForegroundColor White
    Write-Host ""
    
} catch {
    Write-Host ""
    Write-Host "[ERROR] Cleanup failed: $_" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please ensure:" -ForegroundColor Yellow
    Write-Host "  1. Docker Desktop is running" -ForegroundColor White
    Write-Host "  2. postgres-recruitment container is running" -ForegroundColor White
    Write-Host ""
    exit 1
}

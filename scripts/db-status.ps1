# Check database status
# Display data count for each table

Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
Write-Host "  Database Status" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

try {
    # Check Docker container status
    $containerStatus = docker ps --filter "name=postgres-recruitment" --format "{{.Status}}" 2>&1
    
    if ($containerStatus -match "Up") {
        Write-Host "[OK] Database container is running" -ForegroundColor Green
    } else {
        Write-Host "[ERROR] Database container is not running" -ForegroundColor Red
        exit 1
    }
    
    Write-Host ""
    Write-Host "Table statistics:" -ForegroundColor Cyan
    Write-Host ""
    
    # Query each table count
    $tables = @(
        @{Name="Users"; Table="users"},
        @{Name="Resumes"; Table="resumes"},
        @{Name="Applications"; Table="applications"},
        @{Name="Exams"; Table="exams"},
        @{Name="Exam Results"; Table="exam_results"},
        @{Name="Jobs"; Table="jobs"}
    )
    
    foreach ($item in $tables) {
        $count = docker exec postgres-recruitment psql -U postgres -d employee_recruitment -t -c "SELECT COUNT(*) FROM $($item.Table);" 2>&1
        $count = $count.Trim()
        
        $color = if ($count -eq "0") { "Gray" } else { "White" }
        Write-Host ("  {0,-20} : {1}" -f $item.Name, $count) -ForegroundColor $color
    }
    
    Write-Host ""
    Write-Host "User role statistics:" -ForegroundColor Cyan
    Write-Host ""
    
    # Statistics by role
    $roleStats = docker exec postgres-recruitment psql -U postgres -d employee_recruitment -t -c "SELECT role, COUNT(*) FROM users GROUP BY role;" 2>&1
    
    if ($roleStats) {
        $lines = $roleStats -split "`n"
        foreach ($line in $lines) {
            $trimmed = $line.Trim()
            if ($trimmed) {
                Write-Host "  $trimmed" -ForegroundColor White
            }
        }
    } else {
        Write-Host "  (No users)" -ForegroundColor Gray
    }
    
    Write-Host ""
    Write-Host "================================" -ForegroundColor Cyan
    Write-Host ""
    
} catch {
    Write-Host ""
    Write-Host "[ERROR] Failed to get status: $_" -ForegroundColor Red
    Write-Host ""
}

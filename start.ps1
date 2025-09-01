


$backendJob = Start-Job -ScriptBlock {
    Set-Location "E:\.NET ASSIGNMENT\EasyGames"
    dotnet run --project .\ECommerceAPI\ --urls "http://localhost:5021"
}

Write-Host "Backend starting... (waiting 5 seconds)" -ForegroundColor Yellow
Start-Sleep -Seconds 5




$frontendJob = Start-Job -ScriptBlock {
    Set-Location "E:\.NET ASSIGNMENT\EasyGames\ecommerce-frontend"
    npm run dev
}

Write-Host "Frontend starting... (waiting 3 seconds)" -ForegroundColor Yellow
Start-Sleep -Seconds 3


Write-Host ""
Write-Host "Frontend App: http://localhost:5173" -ForegroundColor Green
Write-Host "Swagger Docs: http://localhost:5021/swagger" -ForegroundColor Cyan
Write-Host ""
Write-Host "Both servers are running in the background."
Write-Host ""
Write-Host "Your Easy Games application is ready!" -ForegroundColor Magenta

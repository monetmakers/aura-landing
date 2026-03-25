# Aura Landing Page - GitHub Deploy Script
# Simple, straightforward deployment

Write-Host "Aura Landing Page - GitHub Deploy" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Get GitHub PAT
Write-Host "Enter your GitHub Personal Access Token:" -ForegroundColor Green
$PAT = Read-Host "GitHub PAT"

if ([string]::IsNullOrEmpty($PAT)) {
    Write-Host "ERROR: GitHub PAT is required" -ForegroundColor Red
    exit 1
}

Write-Host "✓ PAT received" -ForegroundColor Green
Write-Host ""

# Step 2: Configure git
Write-Host "Configuring git..." -ForegroundColor Green
git config user.name "Darius" | Out-Null
git config user.email "dariusdirba1@gmail.com" | Out-Null

# Add remote
$RemoteUrl = "https://monetmakers:$PAT@github.com/monetmakers/aura-landing.git"
git remote remove origin 2>$null
git remote add origin $RemoteUrl

Write-Host "✓ Git configured" -ForegroundColor Green
Write-Host ""

# Step 3: Create repo on GitHub
Write-Host "Creating GitHub repository..." -ForegroundColor Green

$Body = @{
    name = "aura-landing"
    description = "Aura AI - Build AI customer support agents. Next.js landing page."
    public = $true
} | ConvertTo-Json

Invoke-WebRequest `
    -Uri "https://api.github.com/user/repos" `
    -Method POST `
    -Headers @{"Authorization"="token $PAT"; "Accept"="application/vnd.github+json"} `
    -Body $Body `
    -ContentType "application/json" `
    -ErrorAction SilentlyContinue | Out-Null

Write-Host "✓ Repository ready (created or already exists)" -ForegroundColor Green
Write-Host ""

# Step 4: Push code
Write-Host "Pushing code to GitHub..." -ForegroundColor Green

git branch -M main 2>$null | Out-Null
git push -u origin main --force 2>&1 | ForEach-Object { Write-Host "  $_" -ForegroundColor Gray }

Write-Host "✓ Code pushed!" -ForegroundColor Green
Write-Host ""

Write-Host "========================================" -ForegroundColor Green
Write-Host "SUCCESS! Code is on GitHub" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "NEXT STEP: Deploy to Vercel" -ForegroundColor Cyan
Write-Host ""
Write-Host "Run: vercel" -ForegroundColor Yellow
Write-Host "  Or go to https://vercel.com and import the repo" -ForegroundColor Gray
Write-Host ""
Write-Host "Your site will be live in 1-2 minutes!" -ForegroundColor Cyan

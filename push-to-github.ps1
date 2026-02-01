# 고래야 프로젝트 → GitHub 푸시 스크립트
# https://github.com/gs8079/goreya262

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

Write-Host "1. Git 초기화..." -ForegroundColor Cyan
git init

Write-Host "2. 원격 저장소 연결..." -ForegroundColor Cyan
git remote remove origin 2>$null
git remote add origin https://github.com/gs8079/goreya262.git

Write-Host "3. 파일 스테이징..." -ForegroundColor Cyan
git add .

Write-Host "4. 커밋 생성..." -ForegroundColor Cyan
git commit -m "Initial commit: 고래야 프로젝트"

Write-Host "5. main 브랜치로 푸시..." -ForegroundColor Cyan
git branch -M main
git push -u origin main

Write-Host "`n완료! https://github.com/gs8079/goreya262 에서 확인하세요." -ForegroundColor Green

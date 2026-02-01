@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo 1. Git 초기화...
git init

echo 2. 원격 저장소 연결...
git remote remove origin 2>nul
git remote add origin https://github.com/gs8079/goreya262.git

echo 3. Git 사용자 설정 (커밋용)...
git config user.name "gs8079"
git config user.email "gs8079@users.noreply.github.com"

echo 4. 파일 스테이징...
git add .

echo 5. 커밋 생성...
git commit -m "Initial commit: 고래야 프로젝트"

echo 6. main 브랜치로 푸시...
git branch -M main
git push -u origin main
if errorlevel 1 (
    echo.
    echo [푸시 실패] 원격에 README 등이 있으면 충돌합니다.
    echo --force로 덮어쓰기 시도...
    git push -u origin main --force
)
if errorlevel 1 (
    echo.
    echo [실패] Git 인증 또는 네트워크를 확인하세요.
    echo - GitHub 로그인: git config --global credential.helper store
    echo - 또는 Cursor 소스 제어에서 푸시 시도
) else (
    echo.
    echo 완료! https://github.com/gs8079/goreya262 에서 확인하세요.
)
pause

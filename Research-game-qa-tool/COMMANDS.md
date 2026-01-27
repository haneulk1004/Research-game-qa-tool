# 📝 GitHub 업로드 명령어 모음

**복사-붙여넣기만 하세요!**

---

## ⚠️ 주의사항

1. `USERNAME`을 본인 GitHub 계정명으로 변경
2. 명령어는 **한 줄씩** 실행
3. 오류 나면 멈추고 확인

---

## 🔧 Git 최초 설정 (1회만)

```bash
# 본인 이름으로 변경
git config --global user.name "Kim Haneul"

# 본인 이메일로 변경 (GitHub 이메일과 동일하게!)
git config --global user.email "your-email@example.com"
```

---

## 📂 프로젝트 폴더로 이동

### Windows
```bash
# 프로젝트 폴더가 있는 위치로 이동
cd Desktop\universal-game-qa-tool

# 또는 다운로드 폴더에 있다면
cd Downloads\universal-game-qa-tool
```

### Mac/Linux
```bash
cd ~/Desktop/universal-game-qa-tool

# 또는
cd ~/Downloads/universal-game-qa-tool
```

---

## 🚀 GitHub에 업로드 (순서대로 실행)

### 1. Git 초기화
```bash
git init
```

### 2. 모든 파일 추가
```bash
git add .
```

### 3. 첫 번째 커밋
```bash
git commit -m "Initial commit: Universal Game QA Tool v1.0.0"
```

### 4. 브랜치 이름 설정
```bash
git branch -M main
```

### 5. GitHub 리포지토리 연결
```bash
# ⚠️ USERNAME을 본인 계정으로 변경!
git remote add origin https://github.com/USERNAME/universal-game-qa-tool.git
```

**예시:**
```bash
git remote add origin https://github.com/kim-haneul/universal-game-qa-tool.git
```

### 6. 업로드!
```bash
git push -u origin main
```

**인증 시:**
- Username: 본인 계정명
- Password: Personal Access Token (아래 참조)

---

## 🔑 Personal Access Token 생성

**터미널 명령어 아님! GitHub 웹사이트에서:**

```
1. GitHub 로그인
2. 우측 상단 프로필 → Settings
3. Developer settings (맨 아래)
4. Personal access tokens → Tokens (classic)
5. Generate new token (classic)
6. Note: GitHub Upload
7. Expiration: 90 days
8. ✅ repo (전체 체크)
9. Generate token
10. 토큰 복사! (한 번만 보임)
```

---

## 🔄 파일 수정 후 재업로드

```bash
# 1. 변경사항 확인
git status

# 2. 모든 변경사항 추가
git add .

# 3. 커밋 (메시지 변경 가능)
git commit -m "Add new features"

# 4. 푸시
git push
```

---

## 🆘 문제 해결 명령어

### 현재 상태 확인
```bash
git status
```

### 연결된 GitHub URL 확인
```bash
git remote -v
```

### 잘못된 URL 수정
```bash
# 기존 연결 제거
git remote remove origin

# 올바른 URL로 다시 연결
git remote add origin https://github.com/USERNAME/universal-game-qa-tool.git
```

### 커밋 기록 확인
```bash
git log --oneline
```

### 브랜치 확인
```bash
git branch
```

---

## 📊 유용한 명령어

### 파일 추가 취소
```bash
git reset
```

### 마지막 커밋 메시지 수정
```bash
git commit --amend -m "New commit message"
```

### 특정 파일만 추가
```bash
git add README.md
git add crawler/auto_game_crawler.py
```

### .gitignore 파일 생성 (필요시)
```bash
# Windows
echo. > .gitignore

# Mac/Linux
touch .gitignore
```

---

## 🎨 README.md 업데이트

```bash
# README.md 수정 후
git add README.md
git commit -m "Update README with screenshots"
git push
```

---

## 📁 새 파일 추가

```bash
# 새 파일 생성 후
git add .
git commit -m "Add new crawler script"
git push
```

---

## 🌿 브랜치 작업 (고급)

### 새 브랜치 생성
```bash
git checkout -b feature/new-feature
```

### 브랜치 전환
```bash
git checkout main
```

### 브랜치 병합
```bash
git checkout main
git merge feature/new-feature
```

---

## 🔍 확인 URL

**GitHub 리포지토리:**
```
https://github.com/USERNAME/universal-game-qa-tool
```

**파일 직접 링크:**
```
https://github.com/USERNAME/universal-game-qa-tool/blob/main/README.md
```

---

## 💾 전체 프로세스 (한눈에)

```bash
# 1. 폴더 이동
cd Desktop/universal-game-qa-tool

# 2. Git 초기화 및 업로드
git init
git add .
git commit -m "Initial commit: Universal Game QA Tool v1.0.0"
git branch -M main
git remote add origin https://github.com/USERNAME/universal-game-qa-tool.git
git push -u origin main

# 완료! 🎉
```

---

## 🎯 체크리스트

업로드 전:
- [ ] 폴더 정리 완료
- [ ] README.md 작성 완료
- [ ] .gitignore 추가
- [ ] requirements.txt 확인
- [ ] 민감한 정보 제거 (API 키 등)

업로드 후:
- [ ] GitHub에서 파일 확인
- [ ] README 렌더링 확인
- [ ] About 섹션 설정
- [ ] Topics 추가
- [ ] 링크 테스트

---

## 📞 도움이 필요하면?

**오류 메시지와 함께:**
1. 어느 명령어에서 멈췄는지
2. 전체 오류 메시지
3. `git status` 결과

---

**성공을 기원합니다! 🚀**

**상세 가이드:**
→ GITHUB_BEGINNER_GUIDE.md

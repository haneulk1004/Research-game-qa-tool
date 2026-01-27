# ✅ GitHub 업로드 빠른 체크리스트

**5분 안에 GitHub에 올리기!**

---

## 📋 사전 체크

- [ ] GitHub 계정 있음 (https://github.com)
- [ ] Git 설치됨 (`git --version` 확인)
- [ ] 프로젝트 파일 정리됨

---

## 🚀 빠른 업로드 (7단계)

### 1️⃣ GitHub에서 새 리포지토리 생성
```
1. https://github.com 로그인
2. 우측 상단 "+" → "New repository"
3. Repository name: universal-game-qa-tool
4. Public 선택
5. "Create repository" 클릭
6. URL 복사: https://github.com/USERNAME/universal-game-qa-tool.git
```

### 2️⃣ 프로젝트 폴더에서 터미널 열기
```
Windows: 폴더 주소창에 'cmd' 입력
Mac: 터미널에서 cd ~/Desktop/프로젝트폴더
```

### 3️⃣ Git 초기화
```bash
git init
```

### 4️⃣ 파일 추가
```bash
git add .
```

### 5️⃣ 커밋
```bash
git commit -m "Initial commit: Universal Game QA Tool"
```

### 6️⃣ GitHub 연결
```bash
git branch -M main
git remote add origin https://github.com/USERNAME/universal-game-qa-tool.git
```
**⚠️ USERNAME을 본인 계정으로 변경!**

### 7️⃣ 업로드!
```bash
git push -u origin main
```

**인증 시:**
- Username: 본인 계정명
- Password: Personal Access Token 입력

---

## 🎉 완료!

브라우저에서 확인:
```
https://github.com/USERNAME/universal-game-qa-tool
```

---

## 🔑 Personal Access Token 만들기

**인증 오류 나면:**

1. GitHub → Settings → Developer settings
2. Personal access tokens → Tokens (classic)
3. Generate new token (classic)
4. Note: `GitHub Upload`
5. ✅ repo (전체 체크)
6. Generate token
7. **토큰 복사!** (한 번만 보임)
8. Password에 토큰 붙여넣기

---

## 📁 권장 폴더 구조

```
universal-game-qa-tool/
├── README.md
├── LICENSE
├── .gitignore
├── requirements.txt
├── frontend/
│   └── UniversalGameQATool.jsx
├── crawler/
│   ├── game_review_crawler.py
│   ├── auto_game_crawler.py
│   └── CRAWLING_GUIDE.md
└── examples/
    └── sample_reviews.csv
```

---

## ❌ 오류 해결

### "Permission denied"
→ Personal Access Token 사용

### "Repository not found"
→ URL 다시 확인, USERNAME 맞는지 체크

### "Not a git repository"
→ `git init` 다시 실행

### "Updates were rejected"
```bash
git pull origin main --allow-unrelated-histories
git push
```

---

## 🔄 파일 수정 후 재업로드

```bash
git add .
git commit -m "Update files"
git push
```

**끝!** ✨

---

## 🆘 도움말

막히는 부분 있으면:
1. 오류 메시지 복사
2. 어느 단계인지 확인
3. 질문하기!

**상세 가이드:**
→ GITHUB_BEGINNER_GUIDE.md 참조

---

**화이팅! 🚀**

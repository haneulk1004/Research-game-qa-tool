# 🚀 GitHub 초보자 완전 가이드

**처음부터 끝까지 단계별로 GitHub에 프로젝트 올리기**

Universal Game QA Tool을 GitHub에 업로드하는 완전한 가이드입니다.

---

## 📋 목차

1. [사전 준비](#1-사전-준비)
2. [GitHub 계정 만들기](#2-github-계정-만들기)
3. [Git 설치하기](#3-git-설치하기)
4. [프로젝트 폴더 정리](#4-프로젝트-폴더-정리)
5. [GitHub 리포지토리 만들기](#5-github-리포지토리-만들기)
6. [로컬에서 Git 설정](#6-로컬에서-git-설정)
7. [GitHub에 업로드](#7-github에-업로드)
8. [확인하기](#8-확인하기)

---

## 1. 사전 준비

### ✅ 필요한 것
- [ ] 인터넷 연결
- [ ] 이메일 주소
- [ ] 컴퓨터 (Windows/Mac/Linux)
- [ ] 다운로드받은 프로젝트 파일들

### 📁 다운로드한 파일 확인
```
다운로드 폴더에 있어야 할 파일들:
✓ README.md
✓ LICENSE
✓ .gitignore
✓ requirements.txt
✓ UniversalGameQATool.jsx
✓ game_review_crawler.py
✓ auto_game_crawler.py
✓ CRAWLING_GUIDE.md
✓ INSTALLATION.md
✓ sample_reviews.csv
... (총 10-15개 파일)
```

---

## 2. GitHub 계정 만들기

### 🆕 계정이 없다면

**1단계: GitHub 접속**
- 브라우저에서 https://github.com 접속
- 화면: GitHub 로고와 "Sign up" 버튼이 보임

**2단계: Sign up 클릭**
- 우측 상단 **"Sign up"** 버튼 클릭
- 새 창으로 이동

**3단계: 정보 입력**
```
Email: your-email@example.com
Password: 안전한 비밀번호 (8자 이상)
Username: 원하는 사용자명 (예: game-qa-master)
```
- **중요!** Username은 URL에 사용됨
- 예: github.com/game-qa-master

**4단계: 이메일 인증**
- 입력한 이메일로 인증 코드 발송
- 이메일 확인 → 코드 입력
- "Verify" 클릭

**5단계: 플랜 선택**
- **Free** 선택 (무료로 충분!)
- Continue 클릭

✅ **계정 생성 완료!**

### ✅ 이미 계정이 있다면
- https://github.com 접속
- "Sign in" 클릭
- 로그인

---

## 3. Git 설치하기

Git은 버전 관리 프로그램입니다. GitHub에 업로드하려면 필수!

### 💻 Windows 사용자

**1단계: Git 다운로드**
- https://git-scm.com/download/win 접속
- "Click here to download" 자동 다운로드 시작
- 또는 "64-bit Git for Windows Setup" 클릭

**2단계: 설치**
- 다운로드한 파일 실행 (Git-2.xx.x-64-bit.exe)
- **"Next"만 계속 클릭!** (기본 설정으로 충분)
- "Install" 클릭
- "Finish" 클릭

**3단계: 확인**
- Windows 검색 → `cmd` 입력
- 명령 프롬프트 실행
- 다음 입력:
```bash
git --version
```
- 결과: `git version 2.43.0` (숫자는 다를 수 있음)
- 이렇게 나오면 성공! ✅

### 🍎 Mac 사용자

**방법 1: Homebrew 사용 (권장)**
```bash
# 터미널 열기 (Cmd+Space → 터미널 검색)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Git 설치
brew install git

# 확인
git --version
```

**방법 2: 공식 설치 파일**
- https://git-scm.com/download/mac
- .dmg 파일 다운로드 및 설치

### 🐧 Linux 사용자

```bash
# Ubuntu/Debian
sudo apt update
sudo apt install git

# Fedora
sudo dnf install git

# 확인
git --version
```

### ⚙️ Git 초기 설정 (최초 1회)

터미널/CMD에서 실행:
```bash
# 이름 설정
git config --global user.name "Your Name"

# 이메일 설정 (GitHub 이메일과 동일하게!)
git config --global user.email "your-email@example.com"

# 확인
git config --list
```

**예시:**
```bash
git config --global user.name "Kim Haneul"
git config --global user.email "haneul@example.com"
```

✅ **Git 설치 및 설정 완료!**

---

## 4. 프로젝트 폴더 정리

GitHub에 올릴 파일들을 깔끔하게 정리합니다.

### 📂 폴더 구조 만들기

**1단계: 새 폴더 생성**
- 바탕화면 또는 문서 폴더에 새 폴더 생성
- 폴더명: `universal-game-qa-tool`

**2단계: 하위 폴더 생성**
```
universal-game-qa-tool/
├── frontend/
├── crawler/
├── docs/
└── examples/
```

**Windows에서 폴더 만들기:**
1. 새 폴더 생성 (우클릭 → 새로 만들기 → 폴더)
2. 이름: frontend
3. 반복해서 crawler, docs, examples 생성

**Mac에서 폴더 만들기:**
1. Finder에서 폴더 우클릭
2. "새로운 폴더" 선택

### 📄 파일 정리하기

다운로드받은 파일들을 다음과 같이 이동:

```
universal-game-qa-tool/
│
├── README.md                      ← 여기 이동
├── LICENSE                        ← 여기 이동
├── .gitignore                     ← 여기 이동
├── requirements.txt               ← 여기 이동
├── GITHUB_DEPLOY_GUIDE.md         ← 여기 이동
├── INSTALLATION.md                ← 여기 이동
├── AUTO_COLLECT_GUIDE.md          ← 여기 이동
│
├── frontend/
│   └── UniversalGameQATool.jsx   ← 여기 이동
│
├── crawler/
│   ├── game_review_crawler.py    ← 여기 이동
│   ├── auto_game_crawler.py      ← 여기 이동
│   ├── live_crawler_test.py      ← 여기 이동
│   └── CRAWLING_GUIDE.md         ← 여기 이동
│
└── examples/
    └── sample_reviews.csv         ← 여기 이동
```

**파일 이동 방법:**
1. 다운로드 폴더에서 파일 선택
2. 드래그해서 해당 폴더로 이동
3. 또는 잘라내기(Ctrl+X) → 붙여넣기(Ctrl+V)

✅ **폴더 정리 완료!**

---

## 5. GitHub 리포지토리 만들기

리포지토리 = 프로젝트를 저장하는 공간

### 🆕 새 리포지토리 생성

**1단계: GitHub 로그인**
- https://github.com 접속
- 로그인 되어 있는지 확인

**2단계: New Repository 클릭**
- 우측 상단 **"+"** 버튼 클릭
- **"New repository"** 선택
- 새 페이지로 이동

**3단계: 리포지토리 정보 입력**

```
Repository name: universal-game-qa-tool
```
- **중요!** 띄어쓰기 없이, 하이픈(-)으로 구분
- URL이 됨: github.com/yourusername/universal-game-qa-tool

```
Description (선택):
🎮 Universal Game QA Research Tool - 모든 게임 장르의 유저 리뷰 분석 & QA 인사이트 도출 시스템
```

```
Public / Private:
✓ Public (공개) ← 포트폴리오용이면 Public 선택!
```

```
Initialize this repository with:
□ Add a README file        ← 체크 안 함!
□ Add .gitignore           ← 체크 안 함!
□ Choose a license         ← 체크 안 함!
```
- **중요!** 체크하지 마세요! (로컬에 이미 있음)

**4단계: Create repository 클릭**
- 녹색 버튼 클릭
- 새 페이지가 나타남 (Quick setup 화면)

**5단계: URL 복사**
- 화면에 다음과 같은 URL이 보임:
```
https://github.com/yourusername/universal-game-qa-tool.git
```
- 이 URL을 **복사!** (나중에 사용)

✅ **GitHub 리포지토리 생성 완료!**

---

## 6. 로컬에서 Git 설정

이제 컴퓨터의 프로젝트 폴더와 GitHub를 연결합니다.

### 💻 터미널/CMD 열기

**Windows:**
- `universal-game-qa-tool` 폴더 열기
- 주소창 클릭 → `cmd` 입력 → Enter
- 명령 프롬프트가 해당 폴더에서 열림

**Mac/Linux:**
- 터미널 열기
- 다음 입력:
```bash
cd ~/Desktop/universal-game-qa-tool
# 또는 폴더가 있는 위치
```

### 🔧 Git 명령어 실행

**1단계: Git 초기화**
```bash
git init
```
- 결과: `Initialized empty Git repository...`
- 의미: 이 폴더가 Git 프로젝트가 됨

**2단계: 파일 추가**
```bash
git add .
```
- `.` = 모든 파일
- 의미: 모든 파일을 Git이 추적하도록 설정

**3단계: 커밋 (저장)**
```bash
git commit -m "Initial commit: Universal Game QA Tool v1.0.0"
```
- `-m` = 메시지
- 결과: `X files changed, Y insertions(+)`
- 의미: 현재 상태를 "스냅샷"으로 저장

**4단계: 브랜치 이름 변경**
```bash
git branch -M main
```
- 의미: 메인 브랜치 이름을 "main"으로 설정
- (예전에는 "master"였지만 지금은 "main" 사용)

**5단계: GitHub 연결**
```bash
git remote add origin https://github.com/yourusername/universal-game-qa-tool.git
```
- **주의!** `yourusername`을 본인 GitHub 계정명으로 변경!
- 예: `https://github.com/kim-haneul/universal-game-qa-tool.git`
- 의미: 로컬 프로젝트와 GitHub 리포지토리 연결

**확인:**
```bash
git remote -v
```
- 결과:
```
origin  https://github.com/yourusername/universal-game-qa-tool.git (fetch)
origin  https://github.com/yourusername/universal-game-qa-tool.git (push)
```

✅ **Git 설정 완료!**

---

## 7. GitHub에 업로드

드디어 업로드!

### 📤 Push 하기

**명령어 실행:**
```bash
git push -u origin main
```

**인증 요구 시:**

#### 방법 1: Personal Access Token (권장)

**Token 생성:**
1. GitHub 웹사이트 로그인
2. 우측 상단 프로필 클릭
3. Settings 클릭
4. 왼쪽 메뉴 맨 아래 **"Developer settings"** 클릭
5. **"Personal access tokens"** → **"Tokens (classic)"** 클릭
6. **"Generate new token"** → **"Generate new token (classic)"** 클릭
7. Note: `GitHub Upload` (설명)
8. Expiration: `90 days` (만료 기간)
9. **Select scopes:**
   - ✅ **repo** (전체 체크)
10. **"Generate token"** 클릭
11. **토큰 복사!** (다시 볼 수 없음!)

**사용:**
- Username: 본인 GitHub 계정명
- Password: **방금 복사한 토큰** 붙여넣기

**예시:**
```
Username: kim-haneul
Password: ghp_abcdefghijklmnopqrstuvwxyz123456789 (토큰)
```

#### 방법 2: GitHub CLI (선택)

```bash
# Windows/Mac/Linux
gh auth login
```
- 브라우저로 자동 인증

### ✅ 업로드 완료!

결과:
```
Enumerating objects: 20, done.
Counting objects: 100% (20/20), done.
Delta compression using up to 8 threads
Compressing objects: 100% (15/15), done.
Writing objects: 100% (20/20), 50.23 KiB | 5.02 MiB/s, done.
Total 20 (delta 2), reused 0 (delta 0), pack-reused 0
To https://github.com/yourusername/universal-game-qa-tool.git
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

이렇게 나오면 **성공!** 🎉

---

## 8. 확인하기

### 🌐 웹에서 확인

**1단계: 브라우저에서 GitHub 리포지토리 열기**
```
https://github.com/yourusername/universal-game-qa-tool
```

**2단계: 파일 확인**
- README.md가 보임
- 폴더 구조 확인 (frontend, crawler, examples)
- 파일 개수 확인

**3단계: README 미리보기**
- 자동으로 README.md가 렌더링되어 표시됨
- 프로젝트 설명, 사용법 등이 보임

**4단계: About 섹션 설정**
- 리포지토리 우측 상단 ⚙️ (톱니바퀴) 클릭
- Description: 프로젝트 설명 입력
- Website: 포트폴리오 URL (선택)
- Topics: `game-qa`, `data-analysis`, `python`, `react`, `crawler` 입력
- Save changes

✅ **모든 파일이 잘 올라갔습니다!** 🎉

---

## 🎯 전체 명령어 요약 (한눈에 보기)

```bash
# 1. 프로젝트 폴더로 이동
cd universal-game-qa-tool

# 2. Git 초기화
git init

# 3. 모든 파일 추가
git add .

# 4. 커밋
git commit -m "Initial commit: Universal Game QA Tool v1.0.0"

# 5. 브랜치 이름 설정
git branch -M main

# 6. GitHub 연결
git remote add origin https://github.com/yourusername/universal-game-qa-tool.git

# 7. 업로드
git push -u origin main
```

---

## ❓ 자주 발생하는 오류 & 해결

### 오류 1: "Permission denied"
```
ERROR: Permission denied (publickey)
```
**해결:**
- Personal Access Token 사용
- 위의 "Token 생성" 섹션 참조

### 오류 2: "Updates were rejected"
```
! [rejected] main -> main (fetch first)
```
**해결:**
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

### 오류 3: "Repository not found"
```
ERROR: Repository not found
```
**해결:**
- GitHub 리포지토리 URL 다시 확인
- `git remote -v`로 URL 확인
- 잘못되었다면:
```bash
git remote remove origin
git remote add origin [올바른_URL]
```

### 오류 4: "Not a git repository"
```
fatal: not a git repository
```
**해결:**
- 올바른 폴더에 있는지 확인
- `git init` 다시 실행

---

## 📝 파일 수정 후 다시 업로드하기

나중에 파일을 수정하고 다시 올리려면:

```bash
# 1. 변경사항 확인
git status

# 2. 변경된 파일 추가
git add .

# 3. 커밋 (설명과 함께)
git commit -m "Add auto-collection feature"

# 4. 푸시
git push
```

**간단!** ✨

---

## 🎨 GitHub 리포지토리 꾸미기

### README.md 개선
- 배지 추가
- 스크린샷 추가
- GIF 데모 추가

### Topics 추가
```
game-qa
data-analysis
python
react
web-scraping
claude-ai
```

### About 섹션
- 프로젝트 설명
- 웹사이트 링크
- 관련 토픽

---

## 🎊 축하합니다!

이제 당신의 프로젝트가 GitHub에 있습니다!

**공유 URL:**
```
https://github.com/yourusername/universal-game-qa-tool
```

**다음 단계:**
1. ✅ README.md 확인
2. ✅ 스크린샷 추가
3. ✅ 포트폴리오/이력서에 링크 추가
4. ✅ LinkedIn에 공유
5. ✅ 면접 준비!

---

## 💡 도움이 필요하면?

**막히는 부분이 있다면:**
1. 오류 메시지 전체 복사
2. 어느 단계에서 멈췄는지 확인
3. 스크린샷 캡처
4. 질문하기!

**유용한 자료:**
- [GitHub 공식 문서](https://docs.github.com/)
- [Git 공식 문서](https://git-scm.com/doc)
- [생활코딩 Git](https://opentutorials.org/course/3837)

---

**당신의 첫 GitHub 프로젝트를 응원합니다! 🚀**

# 🚀 GitHub 리포지토리 배포 가이드

Universal Game QA Tool을 GitHub에 업로드하는 완전한 가이드입니다.

---

## 📁 권장 폴더 구조

```
universal-game-qa-tool/
│
├── README.md                      # 프로젝트 메인 문서 ⭐
├── LICENSE                        # MIT 라이센스
├── .gitignore                     # Git 제외 파일
├── requirements.txt               # Python 패키지 목록
│
├── frontend/
│   ├── README.md                 # 프론트엔드 설명
│   └── UniversalGameQATool.jsx   # React 컴포넌트
│
├── crawler/
│   ├── game_review_crawler.py    # 크롤링 스크립트 ⭐
│   ├── CRAWLING_GUIDE.md         # 크롤링 가이드 ⭐
│   └── __init__.py               # Python 패키지 초기화
│
├── docs/
│   ├── INSTALLATION.md           # 설치 가이드
│   ├── USAGE.md                  # 사용 가이드
│   ├── API.md                    # API 문서 (선택)
│   └── screenshots/              # 스크린샷 폴더
│       ├── analysis.png
│       ├── data-management.png
│       ├── crawling-guide.png
│       └── ai-checklist.png
│
├── examples/
│   ├── sample_reviews.csv        # 샘플 데이터
│   └── demo_output.txt           # 데모 체크리스트
│
└── tests/                        # 테스트 (선택)
    ├── test_crawler.py
    └── test_classifier.py
```

---

## 🎯 단계별 배포 가이드

### **1단계: 로컬 Git 저장소 초기화**

```bash
# 프로젝트 폴더로 이동
cd universal-game-qa-tool

# Git 초기화
git init

# 모든 파일 추가
git add .

# 첫 커밋
git commit -m "Initial commit: Universal Game QA Research Tool v1.0.0"
```

### **2단계: GitHub 리포지토리 생성**

1. GitHub 접속: https://github.com
2. 우측 상단 "+" → "New repository" 클릭
3. 리포지토리 설정:
   - **Repository name**: `universal-game-qa-tool`
   - **Description**: `🎮 모든 게임 장르를 지원하는 실시간 유저 리뷰 분석 & QA 인사이트 도출 시스템`
   - **Public** 또는 **Private** 선택
   - **Initialize this repository with** 체크 해제 (이미 로컬에 있음)
4. "Create repository" 클릭

### **3단계: 원격 저장소 연결 및 푸시**

```bash
# GitHub 리포지토리 URL 연결 (본인 username으로 변경)
git remote add origin https://github.com/yourusername/universal-game-qa-tool.git

# 메인 브랜치 이름 확인 및 변경 (필요시)
git branch -M main

# 푸시
git push -u origin main
```

---

## 📝 필수 파일 체크리스트

배포 전 다음 파일들이 준비되었는지 확인하세요:

### ✅ **핵심 파일**
- [x] README.md (프로젝트 소개)
- [x] LICENSE (MIT)
- [x] .gitignore (불필요한 파일 제외)
- [x] requirements.txt (Python 패키지)

### ✅ **코드 파일**
- [x] UniversalGameQATool.jsx (React 컴포넌트)
- [x] game_review_crawler.py (크롤링 스크립트)

### ✅ **문서 파일**
- [x] CRAWLING_GUIDE.md (크롤링 가이드)
- [ ] INSTALLATION.md (설치 가이드) - 선택
- [ ] USAGE.md (사용 가이드) - 선택

### ✅ **샘플 데이터**
- [ ] sample_reviews.csv (샘플 리뷰 데이터)
- [ ] demo_screenshots/ (스크린샷 폴더)

---

## 🖼️ 스크린샷 추가하기

### **방법 1: GitHub Issues 활용**
1. 리포지토리에서 "Issues" → "New issue" 클릭
2. 이미지 드래그 앤 드롭
3. 자동 생성된 URL 복사
4. README.md에 추가:
```markdown
![리뷰 분석](https://user-images.githubusercontent.com/...)
```

### **방법 2: docs/screenshots/ 폴더 사용**
```bash
# 스크린샷 폴더 생성
mkdir -p docs/screenshots

# 이미지 파일 추가
cp /path/to/analysis.png docs/screenshots/
cp /path/to/data-management.png docs/screenshots/

# Git 추가 및 커밋
git add docs/screenshots/
git commit -m "Add project screenshots"
git push
```

---

## 🎨 README 개선 팁

### **1. 배지(Badge) 추가**
```markdown
![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Stars](https://img.shields.io/github/stars/yourusername/universal-game-qa-tool)
```

### **2. GIF 데모 추가**
- 화면 녹화: OBS Studio, ScreenToGif
- GIF 변환: ezgif.com
- README에 추가:
```markdown
![Demo](docs/screenshots/demo.gif)
```

### **3. 목차 자동 생성**
- VS Code 확장: Markdown All in One
- 또는 수동으로 앵커 링크 추가

---

## 🔧 Git 명령어 모음

### **커밋 메시지 컨벤션**
```bash
# 새 기능
git commit -m "feat: Add manual review input feature"

# 버그 수정
git commit -m "fix: Resolve CSV encoding issue"

# 문서 업데이트
git commit -m "docs: Update crawling guide"

# 코드 리팩토링
git commit -m "refactor: Improve crawler performance"

# 스타일 변경
git commit -m "style: Update UI colors"
```

### **브랜치 관리**
```bash
# 새 브랜치 생성
git checkout -b feature/new-feature

# 브랜치 확인
git branch

# 브랜치 병합
git checkout main
git merge feature/new-feature

# 브랜치 삭제
git branch -d feature/new-feature
```

### **변경사항 되돌리기**
```bash
# 마지막 커밋 취소 (변경사항 유지)
git reset --soft HEAD~1

# 특정 파일 되돌리기
git checkout -- filename

# 모든 변경사항 버리기
git reset --hard HEAD
```

---

## 📊 GitHub 리포지토리 설정

### **1. About 섹션 설정**
1. 리포지토리 메인 페이지
2. "⚙️ (톱니바퀴)" 클릭
3. 설정:
   - **Description**: `🎮 모든 게임 장르를 지원하는 실시간 유저 리뷰 분석 & QA 인사이트 도출 시스템`
   - **Website**: 포트폴리오 사이트 URL
   - **Topics**: `game-qa`, `data-analysis`, `python`, `react`, `crawler`, `ai`

### **2. README 꾸미기**
- [shields.io](https://shields.io/) - 배지 생성
- [simpleicons.org](https://simpleicons.org/) - 아이콘
- [carbon.now.sh](https://carbon.now.sh/) - 코드 스크린샷

### **3. GitHub Pages 활성화 (선택)**
1. Settings → Pages
2. Source: Deploy from a branch
3. Branch: main → /docs
4. Save

---

## 🌟 홍보하기

### **1. SNS 공유**
```
🎮 Universal Game QA Research Tool 오픈소스 공개!

모든 게임 장르의 유저 리뷰를 자동으로 수집·분석하는 
QA 전문가를 위한 올인원 툴입니다.

✨ 주요 기능:
- 실시간 리뷰 크롤링 (Google Play / App Store)
- AI 기반 카테고리 자동 분류
- 인터랙티브 데이터 시각화
- Claude AI 체크리스트 자동 생성

⭐ Star 부탁드립니다!
https://github.com/yourusername/universal-game-qa-tool

#GameDev #QA #Python #React #OpenSource
```

### **2. Reddit / 커뮤니티**
- r/gamedev
- r/QualityAssurance
- r/Python
- 국내 게임 개발 커뮤니티

### **3. LinkedIn 포스팅**
포트폴리오 프로젝트로 게시

---

## 🐛 문제 해결

### **Q: Push 권한 오류**
```bash
# SSH 키 설정
ssh-keygen -t ed25519 -C "your_email@example.com"
cat ~/.ssh/id_ed25519.pub  # 출력된 키를 GitHub에 등록

# 또는 Personal Access Token 사용
# GitHub → Settings → Developer settings → Personal access tokens
```

### **Q: 파일 용량 초과**
```bash
# 100MB 이상 파일은 Git LFS 사용
git lfs install
git lfs track "*.csv"
git add .gitattributes
```

### **Q: 실수로 API 키 커밋**
```bash
# 커밋 히스토리에서 완전히 제거
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch path/to/api_key.txt" \
  --prune-empty --tag-name-filter cat -- --all

# 강제 푸시 (주의!)
git push origin --force --all
```

---

## 📈 릴리즈 관리

### **버전 태그 생성**
```bash
# 태그 생성
git tag -a v1.0.0 -m "Release version 1.0.0"

# 태그 푸시
git push origin v1.0.0

# 모든 태그 푸시
git push origin --tags
```

### **GitHub Releases**
1. 리포지토리 → Releases → "Create a new release"
2. Tag version: v1.0.0
3. Release title: v1.0.0 - Initial Release
4. Description: 주요 기능 설명
5. Attach files: ZIP 파일 등
6. "Publish release"

---

## 📋 배포 체크리스트

배포 전 최종 확인:

- [ ] README.md 작성 완료
- [ ] LICENSE 파일 포함
- [ ] .gitignore 설정
- [ ] 민감한 정보 제거 (API 키 등)
- [ ] 코드 주석 정리
- [ ] 샘플 데이터 포함
- [ ] 스크린샷 추가
- [ ] requirements.txt 업데이트
- [ ] 테스트 실행 (있다면)
- [ ] 링크 확인 (모든 하이퍼링크 작동 확인)

---

## 🎓 추가 학습 자료

- [GitHub Docs](https://docs.github.com/)
- [Git Book](https://git-scm.com/book/ko/v2)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Semantic Versioning](https://semver.org/)

---

**Happy Coding! 🚀**

프로젝트 배포 후 README.md에 리포지토리 URL을 업데이트하세요!

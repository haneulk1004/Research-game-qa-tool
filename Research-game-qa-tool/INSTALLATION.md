# 📦 설치 가이드

Universal Game QA Tool 설치 및 실행 가이드입니다.

---

## ⚡ 빠른 시작 (Quick Start)

### **1. 리포지토리 클론**
```bash
git clone https://github.com/yourusername/universal-game-qa-tool.git
cd universal-game-qa-tool
```

### **2. Python 환경 설정**
```bash
# Python 3.7 이상 필요
python --version

# 가상환경 생성 (권장)
python -m venv venv

# 가상환경 활성화
# Windows:
venv\Scripts\activate

# macOS/Linux:
source venv/bin/activate
```

### **3. 패키지 설치**
```bash
pip install -r requirements.txt
```

### **4. 크롤링 스크립트 실행**
```bash
python crawler/game_review_crawler.py
```

### **5. 생성된 CSV 파일 확인**
```bash
# game_reviews_YYYYMMDD_HHMMSS.csv 파일 생성됨
ls *.csv
```

### **6. React 툴 실행**
```bash
# Claude.ai에서 UniversalGameQATool.jsx 코드 사용
# 또는 로컬 React 프로젝트에 통합
```

---

## 🔧 상세 설치

### **시스템 요구사항**

| 항목 | 최소 사양 | 권장 사양 |
|------|----------|----------|
| Python | 3.7+ | 3.10+ |
| RAM | 4GB | 8GB+ |
| 저장공간 | 500MB | 1GB+ |
| OS | Windows 10, macOS 10.14, Ubuntu 18.04 | 최신 버전 |

### **Python 설치**

#### Windows
1. https://www.python.org/downloads/ 접속
2. "Download Python 3.x.x" 클릭
3. 설치 시 "Add Python to PATH" 체크 ✅
4. 설치 완료 후 확인:
```bash
python --version
```

#### macOS
```bash
# Homebrew 사용
brew install python3

# 확인
python3 --version
```

#### Linux (Ubuntu/Debian)
```bash
sudo apt update
sudo apt install python3 python3-pip python3-venv

# 확인
python3 --version
```

---

## 📚 패키지 상세

### **필수 패키지**

| 패키지 | 버전 | 용도 |
|--------|------|------|
| google-play-scraper | 1.2.4+ | Google Play 리뷰 크롤링 |
| app-store-scraper | 0.3.5+ | App Store 리뷰 크롤링 |
| pandas | 1.5.0+ | 데이터 처리 및 CSV 생성 |

### **설치 확인**
```bash
pip list | grep scraper
pip list | grep pandas
```

---

## 🚨 문제 해결

### **문제 1: pip 명령어를 찾을 수 없음**
```bash
# Windows
python -m pip install -r requirements.txt

# macOS/Linux
python3 -m pip install -r requirements.txt
```

### **문제 2: 권한 오류 (Permission Denied)**
```bash
# 가상환경 사용 (권장)
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt

# 또는 --user 플래그 사용
pip install --user -r requirements.txt
```

### **문제 3: SSL 인증서 오류**
```bash
# pip 업그레이드
python -m pip install --upgrade pip

# 신뢰할 수 있는 호스트 추가
pip install --trusted-host pypi.org --trusted-host files.pythonhosted.org -r requirements.txt
```

### **문제 4: 특정 패키지 설치 실패**
```bash
# 하나씩 설치해보기
pip install google-play-scraper
pip install app-store-scraper
pip install pandas

# 캐시 삭제 후 재시도
pip cache purge
pip install -r requirements.txt
```

---

## 🎯 선택적 설정

### **Jupyter Notebook 사용 (데이터 분석용)**
```bash
pip install jupyter notebook

# 실행
jupyter notebook
```

### **개발 도구 설치**
```bash
# 코드 포맷팅
pip install black flake8

# 타입 체킹
pip install mypy
```

---

## 🔄 업데이트

### **최신 버전으로 업데이트**
```bash
# Git pull
git pull origin main

# 패키지 업데이트
pip install --upgrade -r requirements.txt
```

### **특정 버전으로 다운그레이드**
```bash
# 이전 커밋으로 되돌리기
git checkout v1.0.0

# 패키지 재설치
pip install -r requirements.txt
```

---

## 📝 다음 단계

설치가 완료되었다면:

1. [사용 가이드](../CRAWLING_GUIDE.md) 확인
2. [샘플 데이터](../examples/sample_reviews.csv)로 테스트
3. 실제 게임 리뷰 크롤링 시작!

---

## 💬 도움말

문제가 해결되지 않으면:
- [Issues](https://github.com/yourusername/universal-game-qa-tool/issues) 페이지 확인
- [Discussions](https://github.com/yourusername/universal-game-qa-tool/discussions) 포럼 참여

---

**설치 완료! 🎉**

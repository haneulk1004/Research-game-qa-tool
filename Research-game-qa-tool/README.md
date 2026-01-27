# 🎮 Universal Game QA Research Tool

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Python](https://img.shields.io/badge/python-3.7+-yellow.svg)
![React](https://img.shields.io/badge/react-18.0+-purple.svg)

**모든 게임 장르를 지원하는 실시간 유저 리뷰 분석 & QA 인사이트 도출 시스템**

에이스프로젝트 게임 QA 포지션 지원을 위한 포트폴리오 프로젝트입니다.

---

## 📋 목차

- [주요 기능](#-주요-기능)
- [기술 스택](#-기술-스택)
- [빠른 시작](#-빠른-시작)
- [프로젝트 구조](#-프로젝트-구조)
- [사용 방법](#-사용-방법)
- [스크린샷](#-스크린샷)
- [기여하기](#-기여하기)
- [라이센스](#-라이센스)

---

## ✨ 주요 기능

### 🔍 **리뷰 분석**
- 카테고리별 불만 분포 시각화 (밸런스, 과금, 버그 등)
- 게임 장르별 통계 분석
- 실시간 차트 및 그래프

### 📊 **데이터 관리**
- **CSV 파일 업로드**: 드래그 앤 드롭으로 대량 데이터 추가
- **수동 리뷰 입력**: 개별 리뷰 직접 입력 가능
- **데이터 초기화**: 원클릭 리셋 기능

### 🤖 **AI 기반 크롤링**
- Google Play Store 자동 리뷰 수집
- App Store 자동 리뷰 수집
- 키워드 기반 AI 카테고리 자동 분류
- CSV 자동 생성

### 📝 **AI 체크리스트 생성**
- Claude AI API 연동
- 업데이트 유형별 맞춤형 QA 체크리스트
- 다운로드 가능한 TXT 파일

---

## 🛠️ 기술 스택

### **Frontend**
- React 18+
- Recharts (데이터 시각화)
- Tailwind CSS
- Lucide Icons

### **Backend (크롤링)**
- Python 3.7+
- google-play-scraper
- app-store-scraper
- pandas

### **AI**
- Claude Sonnet 4 API (Anthropic)

---

## 🚀 빠른 시작

### **1. 리포지토리 클론**
```bash
git clone https://github.com/yourusername/universal-game-qa-tool.git
cd universal-game-qa-tool
```

### **2. 프론트엔드 실행**
```bash
# React artifact를 Claude.ai에서 실행
# 또는 로컬 React 프로젝트에 통합
```

### **3. 크롤링 스크립트 설정**
```bash
# Python 패키지 설치
pip install -r requirements.txt

# 크롤링 실행
python crawler/game_review_crawler.py
```

### **4. 생성된 CSV 업로드**
1. 툴의 "데이터 관리" 탭 클릭
2. 생성된 `game_reviews_*.csv` 파일을 드래그 앤 드롭
3. "리뷰 분석" 탭에서 실시간 차트 확인

---

## 📁 프로젝트 구조

```
universal-game-qa-tool/
├── README.md                      # 프로젝트 메인 문서
├── LICENSE                        # MIT 라이센스
├── requirements.txt               # Python 패키지 목록
├── .gitignore                     # Git 제외 파일
│
├── frontend/
│   └── UniversalGameQATool.jsx   # React 메인 컴포넌트
│
├── crawler/
│   ├── game_review_crawler.py    # 크롤링 메인 스크립트
│   └── CRAWLING_GUIDE.md         # 크롤링 상세 가이드
│
├── docs/
│   ├── INSTALLATION.md           # 설치 가이드
│   └── USAGE.md                  # 사용 가이드
│
└── examples/
    ├── sample_reviews.csv        # 샘플 데이터
    └── demo_screenshots/         # 데모 스크린샷
```

---

## 📖 사용 방법

### **데이터 수집 (3가지 방법)**

#### **방법 1: 자동 크롤링 (권장)**
```python
# 기본 실행 (5개 인기 게임 자동 수집)
python crawler/game_review_crawler.py

# 특정 게임만 크롤링
from crawler.game_review_crawler import GameReviewCrawler

crawler = GameReviewCrawler()
crawler.crawl_google_play('com.ncsoft.lineagem', '리니지M', 'RPG', 100)
crawler.save_to_csv('lineage_reviews.csv')
```

#### **방법 2: CSV 파일 업로드**
1. 툴의 "데이터 관리" 탭 이동
2. "CSV 템플릿 다운로드" 클릭
3. 템플릿 형식에 맞춰 데이터 작성
4. 드래그 앤 드롭으로 업로드

#### **방법 3: 수동 입력**
1. "데이터 관리" 탭의 "수동 리뷰 입력" 섹션
2. 게임명, 장르, 리뷰 내용 입력
3. 카테고리와 감정 선택 후 "리뷰 추가"

### **AI 체크리스트 생성**
1. "AI 체크리스트" 탭 이동
2. 업데이트 유형 선택 (신규 캐릭터, 밸런스 패치 등)
3. "QA 체크리스트 생성" 버튼 클릭
4. 약 3-5초 후 맞춤형 체크리스트 확인
5. "다운로드" 버튼으로 TXT 파일 저장

---

## 📊 지원 카테고리

| 카테고리 | 키워드 예시 |
|---------|-----------|
| **밸런스** | 밸런스, 너무 강, 너무 약, OP, 사기, 너프, 버프 |
| **과금** | 과금, 돈, 확률, 뽑기, 가챠, P2W, 비싸, 무과금 |
| **버그** | 버그, 오류, 튕김, 렉, 다운, 먹통, 안됨, 느림 |
| **UI/UX** | UI, UX, 조작, 인터페이스, 불편, 직관, 화면 |
| **콘텐츠** | 콘텐츠, 지루, 반복, 할게없, 업데이트, 모드 |
| **재미** | 재미, 중독, 꿀잼, 노잼, 흥미, 플레이 |
| **그래픽** | 그래픽, 화질, 비주얼, 예쁘, 이쁘, 아름, 더러 |

---

## 🎯 지원 게임 장르

- **RPG** (리니지M, 원신, 검은사막 모바일 등)
- **FPS** (배틀그라운드, 콜 오브 듀티 등)
- **MOBA** (리그 오브 레전드: 와일드 리프트 등)
- **전략** (클래시 오브 클랜, 삼국지 전략판 등)
- **스포츠** (FC 모바일, NBA 2K 등)
- **캐주얼** (쿠키런: 킹덤, 애니팡 등)
- **레이싱**, **시뮬레이션**, **카드**, **퍼즐** 등 모든 장르

---

## 🖼️ 스크린샷

### 리뷰 분석 대시보드
![리뷰 분석](docs/screenshots/analysis.png)
*카테고리별 불만 분포 및 게임 장르별 통계*

### 데이터 관리
![데이터 관리](docs/screenshots/data-management.png)
*CSV 업로드 & 수동 입력 인터페이스*

### 크롤링 안내
![크롤링 안내](docs/screenshots/crawling-guide.png)
*실시간 리뷰 수집 가이드*

### AI 체크리스트
![AI 체크리스트](docs/screenshots/ai-checklist.png)
*업데이트별 맞춤형 QA 체크리스트 생성*

---

## 🔧 고급 기능

### **경쟁사 분석**
```python
crawler = GameReviewCrawler()

# 우리 게임
crawler.crawl_google_play('com.our.game', '우리 게임', 'RPG', 200)

# 경쟁사 게임들
crawler.crawl_google_play('com.competitor1', '경쟁사A', 'RPG', 200)
crawler.crawl_google_play('com.competitor2', '경쟁사B', 'RPG', 200)

crawler.save_to_csv('competitive_analysis.csv')
```

### **업데이트 전후 비교**
```python
# 업데이트 전
crawler1 = GameReviewCrawler()
crawler1.crawl_google_play('com.game', '게임', 'RPG', 300)
crawler1.save_to_csv('before_update.csv')

# 업데이트 후
crawler2 = GameReviewCrawler()
crawler2.crawl_google_play('com.game', '게임', 'RPG', 300)
crawler2.save_to_csv('after_update.csv')
```

---

## 🌟 주요 특징

### ✅ **실무 중심 설계**
- 실제 QA 업무 프로세스 반영
- 게임 업계 실무자 인터뷰 기반
- 확장 가능한 아키텍처

### ✅ **자동화 시스템**
- 크롤링부터 분석까지 원클릭
- AI 기반 카테고리 자동 분류
- CSV 자동 생성 및 통합

### ✅ **범용성**
- 모든 게임 장르 지원
- 모바일/PC 게임 모두 가능
- 다국어 리뷰 지원 (한국어 최적화)

---

## 📚 상세 문서

- [크롤링 가이드](crawler/CRAWLING_GUIDE.md)
- [설치 가이드](docs/INSTALLATION.md)
- [사용 가이드](docs/USAGE.md)
- [API 문서](docs/API.md)

---

## 🐛 문제 해결

### Python 패키지 오류
```bash
# 가상환경 생성 (권장)
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 패키지 재설치
pip install -r requirements.txt
```

### 크롤링 오류
- **HTTPError**: API 호출 제한. `time.sleep()` 증가
- **빈 결과**: 패키지명 확인. Google Play URL에서 정확한 값 복사
- **한글 깨짐**: UTF-8 인코딩 사용 (이미 적용됨)

---

## 🤝 기여하기

프로젝트 개선에 기여하고 싶으신가요?

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 로드맵

- [x] 리뷰 분석 대시보드
- [x] CSV 파일 업로드
- [x] 수동 리뷰 입력
- [x] Google Play 크롤링
- [x] App Store 크롤링
- [x] AI 체크리스트 생성
- [ ] 실시간 데이터베이스 연동
- [ ] 백엔드 API 서버 구축
- [ ] 사용자 인증 시스템
- [ ] 팀 협업 기능
- [ ] 리포트 자동 생성
- [ ] 슬랙/디스코드 알림 연동

---

## 📄 라이센스

이 프로젝트는 MIT 라이센스 하에 배포됩니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

---

## 👤 제작자

**김하늘**
- 포지션: Game QA Engineer (지원)
- 프로젝트: 에이스프로젝트 지원 포트폴리오
- Email: your.email@example.com
- LinkedIn: [linkedin.com/in/yourprofile](https://linkedin.com/in/yourprofile)
- Portfolio: [yourportfolio.com](https://yourportfolio.com)

---

## 🙏 감사의 말

- [Anthropic](https://www.anthropic.com/) - Claude AI API 제공
- [google-play-scraper](https://github.com/JoMingyu/google-play-scraper) - 크롤링 라이브러리
- [Recharts](https://recharts.org/) - 차트 라이브러리
- [Tailwind CSS](https://tailwindcss.com/) - UI 프레임워크

---

## ⭐ Star History

프로젝트가 도움이 되셨다면 Star를 눌러주세요!

[![Star History Chart](https://api.star-history.com/svg?repos=yourusername/universal-game-qa-tool&type=Date)](https://star-history.com/#yourusername/universal-game-qa-tool&Date)

---

**Made with ❤️ for Game QA Professionals**

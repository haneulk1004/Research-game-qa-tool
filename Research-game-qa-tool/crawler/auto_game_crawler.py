# 🎮 게임 리뷰 크롤링 가이드

Universal Game QA Tool을 위한 실시간 리뷰 데이터 수집 가이드

---

## 📋 목차
1. [설치 방법](#설치-방법)
2. [빠른 시작](#빠른-시작)
3. [상세 사용법](#상세-사용법)
4. [패키지명 찾기](#패키지명-찾기)
5. [문제 해결](#문제-해결)

---

## 🔧 설치 방법

### 1단계: Python 설치 확인
```bash
python --version
# 또는
python3 --version
```
※ Python 3.7 이상 필요

### 2단계: 필수 패키지 설치
```bash
pip install google-play-scraper app-store-scraper pandas

# 또는 requirements.txt 사용
pip install -r requirements.txt
```

### 3단계: 스크립트 다운로드
`game_review_crawler.py` 파일을 다운로드하세요.

---

## 🚀 빠른 시작

### 기본 실행 (5개 게임 자동 크롤링)
```bash
python game_review_crawler.py
```

**결과:**
- 📱 리니지M (RPG) - 50개 리뷰
- 📱 검은사막 모바일 (RPG) - 50개 리뷰  
- 📱 배틀그라운드 모바일 (FPS) - 50개 리뷰
- 📱 FC 모바일 (스포츠) - 50개 리뷰
- 📱 쿠키런: 킹덤 (캐주얼) - 50개 리뷰

**생성 파일:** `game_reviews_20250127_143022.csv`

---

## 📖 상세 사용법

### 방법 1: 스크립트 직접 수정

`game_review_crawler.py` 파일을 열고 `games` 리스트를 수정하세요:

```python
games = [
    {
        'type': 'google_play',
        'package_name': 'com.your.game',  # ← 변경
        'game_name': '내 게임',            # ← 변경
        'genre': 'RPG',                   # ← 변경
        'count': 100                      # ← 변경
    }
]
```

### 방법 2: Python 대화형 모드

```python
from game_review_crawler import GameReviewCrawler

# 크롤러 생성
crawler = GameReviewCrawler()

# Google Play 크롤링
crawler.crawl_google_play(
    package_name='com.ncsoft.lineagem',
    game_name='리니지M',
    genre='RPG',
    count=100
)

# CSV 저장
crawler.save_to_csv('lineage_reviews.csv')
```

### 방법 3: 여러 플랫폼 동시 크롤링

```python
crawler = GameReviewCrawler()

# Google Play
crawler.crawl_google_play('com.game.android', '게임명', 'RPG', 100)

# App Store
crawler.crawl_app_store('game-name-ios', '게임명', 'RPG', 100)

# 통합 저장
crawler.save_to_csv('all_reviews.csv')
```

---

## 🔍 패키지명 찾는 방법

### Google Play Store
1. 게임 페이지 접속
2. URL 확인: `https://play.google.com/store/apps/details?id=com.ncsoft.lineagem`
3. `id=` 뒤의 값이 패키지명: `com.ncsoft.lineagem`

**예시:**
- 리니지M: `com.ncsoft.lineagem`
- 원신: `com.miHoYo.GenshinImpact`
- 배틀그라운드: `com.pubg.krmobile`

### App Store
1. 게임 페이지 접속
2. URL에서 게임 이름 부분 추출
3. 예: `https://apps.apple.com/kr/app/lineage-m/id1234567890`
4. app_name: `lineage-m`

---

## 📊 출력 CSV 형식

생성되는 CSV 파일 구조:

```csv
게임명,장르,리뷰내용,카테고리,감정,별점,날짜
리니지M,RPG,신규 직업이 너무 강해요,밸런스,불만,2,2025-01-15
원신,RPG,그래픽이 정말 좋아요,그래픽,칭찬,5,2025-01-16
```

**컬럼 설명:**
- **게임명**: 게임 이름
- **장르**: RPG, FPS, MOBA 등
- **리뷰내용**: 유저가 작성한 리뷰
- **카테고리**: 자동 분류 (밸런스, 과금, 버그 등)
- **감정**: 칭찬 (4-5점) / 불만 (1-3점)
- **별점**: 1~5점
- **날짜**: 리뷰 작성일

---

## 🎯 카테고리 자동 분류 키워드

스크립트는 다음 키워드로 자동 분류합니다:

| 카테고리 | 키워드 |
|---------|--------|
| **밸런스** | 밸런스, 너무 강, 너무 약, OP, 사기, 너프, 버프 |
| **과금** | 과금, 돈, 확률, 뽑기, 가챠, P2W, 비싸, 무과금 |
| **버그** | 버그, 오류, 튕김, 렉, 다운, 먹통, 안됨, 느림 |
| **UI/UX** | UI, UX, 조작, 인터페이스, 불편, 직관, 화면 |
| **콘텐츠** | 콘텐츠, 지루, 반복, 할게없, 업데이트, 모드 |
| **재미** | 재미, 중독, 꿀잼, 노잼, 흥미, 플레이 |
| **그래픽** | 그래픽, 화질, 비주얼, 예쁘, 이쁘, 아름, 더러 |

---

## 🔄 Universal Game QA Tool 연동

### 1단계: 크롤링 실행
```bash
python game_review_crawler.py
```

### 2단계: CSV 파일 확인
```bash
# 생성된 파일 확인
game_reviews_20250127_143022.csv
```

### 3단계: 툴에 업로드
1. Universal Game QA Tool 실행
2. **"데이터 관리"** 탭 클릭
3. CSV 파일을 드래그 앤 드롭
4. 자동으로 데이터 추가 완료!

### 4단계: 분석 확인
**"리뷰 분석"** 탭에서 실시간 차트 확인

---

## ⚙️ 고급 설정

### 리뷰 수 조절
```python
# 소량 테스트
crawler.crawl_google_play('com.game', '게임', 'RPG', count=10)

# 대량 수집
crawler.crawl_google_play('com.game', '게임', 'RPG', count=500)
```

### 정렬 방식 변경
```python
from google_play_scraper import Sort

# 최신순
result, _ = reviews(package_name, sort=Sort.NEWEST)

# 평점 낮은순
result, _ = reviews(package_name, sort=Sort.RATING)

# 가장 관련성 높은 순 (기본값)
result, _ = reviews(package_name, sort=Sort.MOST_RELEVANT)
```

### 특정 기간 리뷰만 수집
```python
from datetime import datetime, timedelta

# 최근 30일 리뷰만 필터링
thirty_days_ago = datetime.now() - timedelta(days=30)
filtered_reviews = [r for r in reviews if r['at'] > thirty_days_ago]
```

---

## 🛠️ 문제 해결

### 문제 1: 모듈을 찾을 수 없음
```bash
ModuleNotFoundError: No module named 'google_play_scraper'
```
**해결:**
```bash
pip install google-play-scraper app-store-scraper pandas
```

### 문제 2: 크롤링 중 오류
```bash
❌ 오류 발생: HTTPError
```
**원인:** API 호출 제한
**해결:** `time.sleep(3)` 늘리기

### 문제 3: 빈 리뷰 결과
```bash
✅ 0개 리뷰 수집 완료
```
**원인:** 잘못된 패키지명
**해결:** Google Play URL에서 정확한 패키지명 확인

### 문제 4: 한글 깨짐
**해결:** CSV 저장 시 `encoding='utf-8-sig'` 사용 (이미 적용됨)

---

## 📝 주의사항

### ⚠️ API 호출 제한
- Google Play: 시간당 약 100-200건
- 짧은 시간에 대량 요청 시 차단 가능
- 해결: `time.sleep()` 사용

### 📜 이용 약관
- 크롤링은 개인 학습/연구 목적으로만 사용
- 상업적 이용 시 플랫폼 정책 확인 필요
- 데이터 재배포 금지

### 🔒 개인정보
- 리뷰어 개인정보는 수집하지 않음
- 공개된 리뷰 내용만 수집

---

## 💡 활용 예시

### 경쟁사 분석
```python
crawler = GameReviewCrawler()

# 우리 게임
crawler.crawl_google_play('com.our.game', '우리 게임', 'RPG', 200)

# 경쟁 게임 1
crawler.crawl_google_play('com.competitor1', '경쟁사A', 'RPG', 200)

# 경쟁 게임 2
crawler.crawl_google_play('com.competitor2', '경쟁사B', 'RPG', 200)

crawler.save_to_csv('competitive_analysis.csv')
```

### 업데이트 전후 비교
```python
# 업데이트 전 (과거 데이터)
crawler1 = GameReviewCrawler()
crawler1.crawl_google_play('com.game', '게임', 'RPG', 300)
crawler1.save_to_csv('before_update.csv')

# 업데이트 후 (최신 데이터)
crawler2 = GameReviewCrawler()
crawler2.crawl_google_play('com.game', '게임', 'RPG', 300)
crawler2.save_to_csv('after_update.csv')
```

### 월별 트렌드 분석
매월 자동 실행하여 데이터 축적:
```bash
# crontab 설정 (리눅스/맥)
0 0 1 * * python /path/to/game_review_crawler.py
```

---

## 🎓 추가 학습 자료

- [google-play-scraper 문서](https://github.com/JoMingyu/google-play-scraper)
- [app-store-scraper 문서](https://github.com/cowboy-bebug/app-store-scraper)
- [pandas 문서](https://pandas.pydata.org/)

---

## 📞 지원

문제가 발생하면:
1. 패키지 버전 확인: `pip list`
2. Python 버전 확인: `python --version`
3. 오류 메시지 전문 확인

---

**제작:** Universal Game QA Tool Team  
**버전:** 1.0.0  
**최종 업데이트:** 2025-01-27

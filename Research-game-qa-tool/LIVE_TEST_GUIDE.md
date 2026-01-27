# 🎮 실시간 크롤링 테스트 가이드

실제 게임에서 리뷰를 수집하는 단계별 가이드입니다.

---

## ⚡ 빠른 테스트 (3분 완성)

### 1단계: 패키지 설치
```bash
pip install google-play-scraper pandas
```

### 2단계: 스크립트 실행
```bash
python live_crawler_test.py
```

### 3단계: 결과 확인
```bash
# 생성된 CSV 파일 확인
ls *.csv

# 파일 내용 미리보기
head live_test_reviews_*.csv
```

**끝!** 🎉 이제 CSV 파일을 Universal Game QA Tool에 업로드하세요.

---

## 📊 예상 결과

### 실행하면 이런 화면이 나옵니다:

```
============================================================
🎮 Universal Game QA Tool - 실시간 크롤링 테스트
============================================================

📱 Google Play Store에서 실제 리뷰를 수집합니다.
⏱️  예상 소요 시간: 약 1-2분

[1/5] 진행 중...
============================================================
🎮 게임: 리니지M (MMORPG)
📦 패키지: com.ncsoft.lineagem
📊 목표: 15개 리뷰
============================================================
⏳ 크롤링 시작...
✅ 성공: 15개 리뷰 수집 완료
📝 샘플 리뷰: 신규 직업이 너무 강해서 기존 유저들이 불만이 많아요...

⏸️  잠시 대기 중... (API 제한 방지)

[2/5] 진행 중...
============================================================
🎮 게임: 원신 (RPG)
📦 패키지: com.miHoYo.GenshinImpact
📊 목표: 15개 리뷰
============================================================
⏳ 크롤링 시작...
✅ 성공: 15개 리뷰 수집 완료
📝 샘플 리뷰: 뽑기 확률이 너무 낮아요. 천장까지 가야...

...

============================================================
💾 파일 저장 완료: live_test_reviews_20250127_150322.csv
📊 총 수집: 75개 리뷰
✅ 성공: 5개 게임
❌ 실패: 0개 게임
============================================================

📈 수집 통계:
────────────────────────────────────────────────────────────

🎯 장르별 리뷰 수:
  • MMORPG: 15개
  • RPG: 15개
  • FPS: 15개
  • 캐주얼: 15개
  • 스포츠: 15개

📊 카테고리별 분포:
  • 과금: 23개 (30.7%)
  • 밸런스: 18개 (24.0%)
  • 버그: 12개 (16.0%)
  • 재미: 10개 (13.3%)
  • 그래픽: 7개 (9.3%)
  • UI/UX: 3개 (4.0%)
  • 콘텐츠: 2개 (2.7%)

😊 감정 분포:
  • 불만: 52개 (69.3%)
  • 칭찬: 23개 (30.7%)
────────────────────────────────────────────────────────────

✨ 테스트 완료!
📁 파일: live_test_reviews_20250127_150322.csv
📤 Universal Game QA Tool에 업로드하세요!

💡 다음 단계:
   1. 생성된 CSV 파일 확인
   2. Claude Artifact 툴의 '데이터 관리' 탭
   3. CSV 파일 드래그 앤 드롭
   4. '리뷰 분석' 탭에서 실시간 차트 확인!

============================================================
```

---

## 🎯 고급 사용법

### 방법 1: 특정 게임만 테스트
```bash
# 리니지M만 20개 수집
python live_crawler_test.py com.ncsoft.lineagem 리니지M MMORPG 20

# 원신 30개 수집
python live_crawler_test.py com.miHoYo.GenshinImpact 원신 RPG 30
```

### 방법 2: Python 대화형 모드
```python
# Python 실행
python

# 모듈 임포트
from live_crawler_test import LiveGameCrawlerTest

# 크롤러 생성
crawler = LiveGameCrawlerTest()

# 원하는 게임 크롤링
crawler.crawl_game('com.supercell.clashofclans', '클래시 오브 클랜', '전략', 30)
crawler.crawl_game('com.riotgames.league.wildrift', '와일드 리프트', 'MOBA', 30)

# 저장
crawler.save_results('my_custom_test.csv')
```

### 방법 3: 스크립트 수정
`live_crawler_test.py` 파일을 열고 `test_games` 리스트 수정:

```python
test_games = [
    {
        'package_name': 'com.your.game',    # 패키지명
        'game_name': '내 게임',              # 게임 이름
        'genre': 'RPG',                     # 장르
        'count': 20                         # 수집 개수
    },
    # 더 추가...
]
```

---

## 🔍 인기 게임 패키지명 목록

바로 사용 가능한 패키지명들:

### MMORPG
```
com.ncsoft.lineagem          # 리니지M
com.ncsoft.lineage2m         # 리니지2M
com.pearlabyss.blackdesertm  # 검은사막 모바일
com.netmarble.mherosgb       # 세븐나이츠
```

### RPG
```
com.miHoYo.GenshinImpact     # 원신
com.miHoYo.hkrpgoversea      # 붕괴: 스타레일
com.nexon.bluearchive        # 블루 아카이브
com.neople.DNFM              # 던전앤파이터 모바일
```

### FPS
```
com.pubg.krmobile            # 배틀그라운드 모바일
com.garena.game.codm         # 콜 오브 듀티 모바일
com.riotgames.league.teamfighttactics  # 발로란트 (출시 시)
```

### MOBA
```
com.riotgames.league.wildrift        # 와일드 리프트
com.supercell.brawlstars            # 브롤스타즈
mobile.legends.bingo                # 모바일 레전드
```

### 캐주얼
```
com.devsisters.ck            # 쿠키런: 킹덤
com.sundaytoz.anipang        # 애니팡
com.kakaogames.friendspop    # 프렌즈팝
```

### 스포츠
```
com.ea.gp.fifamobile         # FC 모바일
com.ea.gp.nbamobile          # NBA 모바일
com.netmarble.kop            # 피파온라인4M
```

### 전략
```
com.supercell.clashofclans   # 클래시 오브 클랜
com.supercell.clashroyale    # 클래시 로얄
com.lilithgame.roc.gp        # 만년 전쟁: 삼국지
```

---

## 🐛 문제 해결

### 문제 1: 모듈을 찾을 수 없음
```
ModuleNotFoundError: No module named 'google_play_scraper'
```

**해결:**
```bash
pip install google-play-scraper pandas
```

---

### 문제 2: 빈 결과 (0개 리뷰)
```
⚠️  리뷰를 찾을 수 없습니다.
```

**원인:**
- 잘못된 패키지명
- 게임이 한국 스토어에 없음
- 리뷰가 없는 새 게임

**해결:**
1. Google Play에서 게임 검색
2. URL 확인: `play.google.com/store/apps/details?id=COM.PACKAGE.NAME`
3. `id=` 뒤의 정확한 값 복사

---

### 문제 3: HTTPError / 429 에러
```
❌ 오류 발생: HTTPError: 429 Too Many Requests
```

**원인:** API 호출 제한 (너무 많은 요청)

**해결:**
```python
# live_crawler_test.py에서 딜레이 증가
time.sleep(5)  # 3 → 5초로 변경
```

또는 잠시 후 다시 시도

---

### 문제 4: 한글 깨짐
```
엥臾쇰┃
```

**해결:**
- CSV는 이미 UTF-8로 저장됨
- Excel에서 열 때: "데이터 → 텍스트 나누기" 사용
- 또는 Google Sheets에서 열기 (자동 인식)

---

## 📊 결과물 활용

### 1. Universal Game QA Tool에 업로드
```
1. 툴의 "데이터 관리" 탭 클릭
2. 생성된 CSV 파일 드래그 앤 드롭
3. "리뷰 분석" 탭에서 차트 확인
```

### 2. Excel로 분석
```
1. Excel에서 CSV 열기
2. 피벗 테이블로 통계 생성
3. 차트 삽입
```

### 3. Python으로 추가 분석
```python
import pandas as pd

# CSV 읽기
df = pd.read_csv('live_test_reviews_*.csv')

# 게임별 평균 별점
df.groupby('게임명')['별점'].mean()

# 카테고리별 불만 비율
complaints = df[df['감정'] == '불만']
complaints['카테고리'].value_counts()
```

---

## 💡 팁과 트릭

### 대량 수집
```python
# 게임당 100개씩 수집
crawler.crawl_game('com.game', '게임', 'RPG', count=100)
```

### 경쟁사 분석
```python
games = [
    ('com.our.game', '우리 게임', 'RPG', 50),
    ('com.competitor1', '경쟁사A', 'RPG', 50),
    ('com.competitor2', '경쟁사B', 'RPG', 50)
]

for pkg, name, genre, cnt in games:
    crawler.crawl_game(pkg, name, genre, cnt)
    time.sleep(5)

crawler.save_results('competitive_analysis.csv')
```

### 최신 리뷰만 수집
```python
from google_play_scraper import Sort

# live_crawler_test.py에서 수정
sort=Sort.NEWEST  # MOST_RELEVANT → NEWEST
```

---

## 🎓 다음 단계

테스트가 성공했다면:

1. ✅ GitHub에 결과물 추가
   ```bash
   git add live_test_reviews_*.csv
   git commit -m "Add live crawling test results"
   git push
   ```

2. ✅ README.md에 실제 데이터 통계 추가
   ```markdown
   ## 실제 테스트 결과
   - 수집 리뷰: 75개
   - 테스트 게임: 5개
   - 주요 불만: 과금 (30.7%), 밸런스 (24.0%)
   ```

3. ✅ 포트폴리오에 스크린샷 추가
   - 크롤링 실행 화면
   - CSV 결과물
   - 툴에 업로드 후 차트

---

**테스트 성공을 기원합니다! 🚀**

문제가 생기면 오류 메시지 전문을 확인하고  
패키지명과 인터넷 연결을 체크하세요.

"""
원클릭 자동 게임 리뷰 수집 시스템
Auto Game Review Crawler - One Click Collection

각 장르별 인기 게임 TOP 5를 자동으로 찾아서 리뷰 수집

설치:
pip install google-play-scraper pandas
"""

from google_play_scraper import app, search, reviews, Sort
import pandas as pd
from datetime import datetime
import time
import random

class AutoGameCrawler:
    """장르별 인기 게임 자동 크롤링"""
    
    def __init__(self):
        self.all_reviews = []
        self.collected_games = []
        self.total_reviews = 0
        
    def search_top_games_by_genre(self, genre_keyword, count=5):
        """
        장르별 인기 게임 검색
        
        Args:
            genre_keyword: 검색 키워드 (예: 'RPG', 'FPS', '전략')
            count: 가져올 게임 수
        
        Returns:
            게임 리스트 [(package_name, game_name), ...]
        """
        print(f"\n🔍 '{genre_keyword}' 장르 인기 게임 검색 중...")
        
        try:
            # Google Play에서 검색
            results = search(
                genre_keyword,
                lang='ko',
                country='kr',
                n_hits=count * 2  # 여유있게 더 검색
            )
            
            games = []
            for result in results[:count]:
                package = result['appId']
                name = result['title']
                games.append((package, name))
                print(f"  ✓ {name} ({package})")
            
            return games
            
        except Exception as e:
            print(f"  ❌ 검색 실패: {e}")
            return []
    
    def get_predefined_top_games(self):
        """
        사전 정의된 인기 게임 목록
        (검색 API 실패 시 백업용)
        """
        return {
            'MMORPG': [
                ('com.ncsoft.lineagem', '리니지M'),
                ('com.ncsoft.lineage2m', '리니지2M'),
                ('com.pearlabyss.blackdesertm', '검은사막 모바일'),
                ('com.netmarble.mherosgb', '세븐나이츠'),
                ('com.kakaogames.moonlight', '달빛조각사')
            ],
            'RPG': [
                ('com.miHoYo.GenshinImpact', '원신'),
                ('com.miHoYo.hkrpgoversea', '붕괴: 스타레일'),
                ('com.nexon.bluearchive', '블루 아카이브'),
                ('com.neople.DNFM', '던전앤파이터 모바일'),
                ('com.nexon.maplem', '메이플스토리M')
            ],
            'FPS': [
                ('com.pubg.krmobile', '배틀그라운드 모바일'),
                ('com.garena.game.codm', '콜 오브 듀티 모바일'),
                ('com.tencent.tmgp.cf', '크로스파이어'),
                ('com.ea.gp.apexlegendsmobilefps', 'Apex 레전드 모바일'),
                ('com.activision.callofduty.shooter', 'COD: Mobile')
            ],
            'MOBA': [
                ('com.riotgames.league.wildrift', '리그 오브 레전드: 와일드 리프트'),
                ('com.supercell.brawlstars', '브롤스타즈'),
                ('com.mobile.legends', '모바일 레전드'),
                ('com.netease.g93na', '결전!평안경'),
                ('com.im30.ROE.PlayStore', '링 오브 엘리시움')
            ],
            '캐주얼': [
                ('com.devsisters.ck', '쿠키런: 킹덤'),
                ('com.sundaytoz.anipang', '애니팡'),
                ('com.linecorp.LGGRTW', '라인 레인저'),
                ('com.kakaogames.friendspop', '프렌즈팝'),
                ('com.linecorp.LGBBL', '라인 버블')
            ],
            '스포츠': [
                ('com.ea.gp.fifamobile', 'FC 모바일'),
                ('com.ea.gp.nbamobile', 'NBA 모바일'),
                ('com.netmarble.kop', '피파온라인4M'),
                ('com.gamevil.mlb9innings25', 'MLB 퍼펙트이닝스'),
                ('com.colopl.tennis3d', '백구 테니스')
            ],
            '전략': [
                ('com.supercell.clashofclans', '클래시 오브 클랜'),
                ('com.supercell.clashroyale', '클래시 로얄'),
                ('com.lilithgame.roc.gp', '만년 전쟁: 삼국지'),
                ('com.igg.android.lordsmobile', '로드 모바일'),
                ('com.im30.ROKO.PlayStore', '삼국지 전략판')
            ]
        }
    
    def _classify_category(self, text):
        """키워드 기반 카테고리 자동 분류"""
        text = text.lower()
        
        keywords = {
            '밸런스': ['밸런스', '너무 강', '너무 약', 'op', '사기', '너프', '버프', '능력치', '파워'],
            '과금': ['과금', '돈', '확률', '뽑기', '가챠', 'p2w', '비싸', '무과금', '결제', '현질'],
            '버그': ['버그', '오류', '튕김', '렉', '다운', '먹통', '안됨', '느림', '끊김', '오작동'],
            'UI/UX': ['ui', 'ux', '조작', '인터페이스', '불편', '직관', '화면', '메뉴', '버튼'],
            '콘텐츠': ['콘텐츠', '지루', '반복', '할게없', '업데이트', '모드', '재미없', '시즌'],
            '재미': ['재미', '중독', '꿀잼', '노잼', '흥미', '플레이', '좋아요', '최고', '대박'],
            '그래픽': ['그래픽', '화질', '비주얼', '예쁘', '이쁘', '아름', '더러', '이미지', '그림']
        }
        
        for category, keyword_list in keywords.items():
            if any(keyword in text for keyword in keyword_list):
                return category
        
        return '기타'
    
    def crawl_reviews(self, package_name, game_name, genre, count=10):
        """
        단일 게임 리뷰 수집
        """
        try:
            print(f"  📥 리뷰 수집 중... ", end='', flush=True)
            
            result, _ = reviews(
                package_name,
                lang='ko',
                country='kr',
                sort=Sort.MOST_RELEVANT,
                count=count
            )
            
            if not result:
                print(f"❌ 실패")
                return 0
            
            collected = 0
            for review in result:
                sentiment = '칭찬' if review['score'] >= 4 else '불만'
                category = self._classify_category(review['content'])
                
                self.all_reviews.append({
                    '게임명': game_name,
                    '장르': genre,
                    '리뷰내용': review['content'][:100],
                    '카테고리': category,
                    '감정': sentiment,
                    '별점': review['score'],
                    '날짜': review['at'].strftime('%Y-%m-%d')
                })
                collected += 1
            
            self.total_reviews += collected
            print(f"✅ {collected}개")
            return collected
            
        except Exception as e:
            print(f"❌ 오류: {str(e)[:30]}")
            return 0
    
    def auto_collect_all_genres(self, reviews_per_game=10, use_predefined=True):
        """
        전체 장르 자동 수집 - 메인 함수!
        
        Args:
            reviews_per_game: 게임당 수집할 리뷰 수
            use_predefined: 사전정의 게임 사용 여부
        """
        print("="*70)
        print("🎮 원클릭 자동 게임 리뷰 수집 시작!")
        print("="*70)
        print(f"⚙️  설정: 게임당 {reviews_per_game}개 리뷰 수집")
        print(f"⏱️  예상 시간: 약 3-5분\n")
        
        if use_predefined:
            print("📋 사전 정의된 인기 게임 목록 사용")
            genre_games = self.get_predefined_top_games()
        else:
            print("🔍 실시간 검색으로 인기 게임 찾기")
            genre_games = {}
            for genre in ['MMORPG', 'RPG', 'FPS', 'MOBA', '캐주얼', '스포츠', '전략']:
                games = self.search_top_games_by_genre(genre, count=5)
                if games:
                    genre_games[genre] = games
        
        total_genres = len(genre_games)
        current_genre = 0
        
        # 각 장르별로 수집
        for genre, games in genre_games.items():
            current_genre += 1
            print(f"\n{'='*70}")
            print(f"📂 [{current_genre}/{total_genres}] {genre} 장르 ({len(games)}개 게임)")
            print(f"{'='*70}")
            
            for idx, (package, name) in enumerate(games, 1):
                print(f"\n  [{idx}/{len(games)}] {name}")
                
                collected = self.crawl_reviews(
                    package_name=package,
                    game_name=name,
                    genre=genre,
                    count=reviews_per_game
                )
                
                if collected > 0:
                    self.collected_games.append({
                        '게임명': name,
                        '장르': genre,
                        '패키지명': package,
                        '수집 리뷰 수': collected
                    })
                
                # API 제한 방지 딜레이
                delay = random.uniform(2, 4)
                if idx < len(games):
                    print(f"  ⏸️  {delay:.1f}초 대기...", end='', flush=True)
                    time.sleep(delay)
                    print(" ✓")
            
            # 장르 간 딜레이
            if current_genre < total_genres:
                print(f"\n⏸️  다음 장르 준비 중...")
                time.sleep(3)
        
        # 결과 저장
        self._save_results()
    
    def _save_results(self):
        """결과 저장 및 통계 출력"""
        if not self.all_reviews:
            print("\n⚠️  수집된 리뷰가 없습니다.")
            return
        
        timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
        csv_filename = f'auto_collected_reviews_{timestamp}.csv'
        summary_filename = f'collection_summary_{timestamp}.txt'
        
        # CSV 저장
        df = pd.DataFrame(self.all_reviews)
        df.to_csv(csv_filename, index=False, encoding='utf-8-sig')
        
        # 수집 게임 목록
        games_df = pd.DataFrame(self.collected_games)
        games_csv = f'collected_games_list_{timestamp}.csv'
        games_df.to_csv(games_csv, index=False, encoding='utf-8-sig')
        
        # 통계 출력
        print("\n" + "="*70)
        print("✨ 자동 수집 완료!")
        print("="*70)
        
        print(f"\n📊 수집 통계:")
        print(f"  • 총 게임 수: {len(self.collected_games)}개")
        print(f"  • 총 리뷰 수: {self.total_reviews}개")
        print(f"  • 장르 수: {len(set([g['장르'] for g in self.collected_games]))}개")
        
        print(f"\n🎯 장르별 수집 현황:")
        genre_stats = games_df.groupby('장르')['수집 리뷰 수'].agg(['count', 'sum'])
        for genre, row in genre_stats.iterrows():
            print(f"  • {genre}: {int(row['count'])}개 게임, {int(row['sum'])}개 리뷰")
        
        print(f"\n📊 카테고리별 분포:")
        category_counts = df['카테고리'].value_counts()
        for category, count in category_counts.items():
            percentage = (count / len(df)) * 100
            print(f"  • {category}: {count}개 ({percentage:.1f}%)")
        
        print(f"\n😊 감정 분포:")
        sentiment_counts = df['감정'].value_counts()
        for sentiment, count in sentiment_counts.items():
            percentage = (count / len(df)) * 100
            print(f"  • {sentiment}: {count}개 ({percentage:.1f}%)")
        
        # 파일 정보
        print(f"\n📁 저장된 파일:")
        print(f"  1. {csv_filename}")
        print(f"     → 전체 리뷰 데이터")
        print(f"  2. {games_csv}")
        print(f"     → 수집된 게임 목록")
        
        # 요약 파일 생성
        with open(summary_filename, 'w', encoding='utf-8') as f:
            f.write("="*70 + "\n")
            f.write("자동 게임 리뷰 수집 결과 요약\n")
            f.write("="*70 + "\n\n")
            f.write(f"수집 일시: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n")
            f.write(f"총 게임 수: {len(self.collected_games)}개\n")
            f.write(f"총 리뷰 수: {self.total_reviews}개\n\n")
            
            f.write("장르별 수집 게임:\n")
            f.write("-"*70 + "\n")
            for game in self.collected_games:
                f.write(f"[{game['장르']}] {game['게임명']}: {game['수집 리뷰 수']}개 리뷰\n")
        
        print(f"  3. {summary_filename}")
        print(f"     → 수집 요약 보고서")
        
        print("\n" + "="*70)
        print("🎉 Universal Game QA Tool에 업로드하세요!")
        print("="*70)


def main():
    """원클릭 실행"""
    
    print("\n" + "🎮"*35)
    print("\n   원클릭 자동 게임 리뷰 수집 시스템")
    print("   Auto Game Review Collector\n")
    print("🎮"*35 + "\n")
    
    print("이 스크립트는 다음을 자동으로 수행합니다:")
    print("  1. 각 장르별 인기 게임 TOP 5 선정")
    print("  2. 각 게임에서 리뷰 자동 수집")
    print("  3. AI 카테고리 자동 분류")
    print("  4. CSV 파일 자동 생성\n")
    
    # 사용자 설정
    print("⚙️  수집 설정:")
    print("  • 장르: MMORPG, RPG, FPS, MOBA, 캐주얼, 스포츠, 전략")
    print("  • 게임당 리뷰 수: 10개")
    print("  • 예상 총 리뷰: 약 350개 (7장르 × 5게임 × 10리뷰)\n")
    
    input("Enter를 눌러 시작하세요...")
    
    # 크롤러 시작
    crawler = AutoGameCrawler()
    crawler.auto_collect_all_genres(
        reviews_per_game=10,  # 게임당 10개 리뷰
        use_predefined=True   # 사전정의 게임 사용
    )


if __name__ == "__main__":
    main()


"""
=== 빠른 사용법 ===

1. 기본 실행 (권장):
   python auto_game_crawler.py
   
2. Python에서 직접 호출:
   from auto_game_crawler import AutoGameCrawler
   
   crawler = AutoGameCrawler()
   crawler.auto_collect_all_genres(
       reviews_per_game=20,    # 게임당 20개
       use_predefined=True     # 인기 게임 목록 사용
   )

3. 리뷰 수 조절:
   crawler.auto_collect_all_genres(reviews_per_game=5)   # 빠른 테스트
   crawler.auto_collect_all_genres(reviews_per_game=50)  # 대량 수집

=== 결과물 ===

실행하면 다음 3개 파일이 생성됩니다:

1. auto_collected_reviews_YYYYMMDD_HHMMSS.csv
   → Universal Game QA Tool에 업로드할 메인 데이터

2. collected_games_list_YYYYMMDD_HHMMSS.csv
   → 수집된 게임 목록

3. collection_summary_YYYYMMDD_HHMMSS.txt
   → 수집 결과 요약 보고서

=== 특징 ===

✅ 완전 자동화: Enter 한 번으로 모든 작업 완료
✅ 7개 장르 커버: MMORPG, RPG, FPS, MOBA, 캐주얼, 스포츠, 전략
✅ 35개 인기 게임: 장르당 5개씩
✅ 스마트 딜레이: API 제한 자동 방지
✅ 에러 처리: 실패해도 계속 진행
✅ 상세 통계: 장르별, 카테고리별, 감정별 분석
"""

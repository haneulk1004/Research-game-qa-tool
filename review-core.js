(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.ReviewCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const CATEGORY_RULES = [
    ['버그', ['버그', '오류', '튕김', '튕겨', '렉', '다운', '먹통', '안 돼', '안돼', '느려', '로딩', '핵 유저', '접속']],
    ['과금', ['과금', '확률', '뽑기', '가챠', '천장', 'p2w', '비싸', '무과금', '결제']],
    ['밸런스', ['밸런스', '너무 강', '너무 약', 'op', '사기', '너프', '버프', '인플레', '능력치']],
    ['UI/UX', ['ui', 'ux', '조작', '인터페이스', '불편', '직관', '화면', '최적화', '버튼']],
    ['그래픽', ['그래픽', '화질', '비주얼', '예쁘', '이쁘', '아름', '귀여운', '캐릭터가 좋']],
    ['콘텐츠', ['콘텐츠', '지루', '반복', '할게없', '할 게 없', '업데이트', '모드', '스토리', '자동사냥']],
    ['재미', ['재미', '중독', '꿀잼', '노잼', '흥미', '타격감', '전략성']]
  ];

  const PRAISE_WORDS = ['좋아요', '좋아', '훌륭', '부드럽', '재미있', '잘 됐', '잘됐', '예쁘', '이쁘', '귀여운', '만족'];
  const COMPLAINT_WORDS = ['너무', '심해', '어려워', '낮아', '지루', '불편', '렉', '버그', '오류', '튕', '안 돼', '안돼', '느려', '깨트려'];

  function includesAny(text, words) {
    const lower = String(text || '').toLowerCase();
    return words.some((word) => lower.includes(word.toLowerCase()));
  }

  function classifyReview(text) {
    const value = String(text || '').trim();
    let category = '기타';
    for (const [name, words] of CATEGORY_RULES) {
      if (includesAny(value, words)) {
        category = name;
        break;
      }
    }
    const praise = includesAny(value, PRAISE_WORDS);
    const complaint = includesAny(value, COMPLAINT_WORDS);
    const sentiment = praise && !complaint ? '칭찬' : '불만';
    return { category, sentiment };
  }

  function parseCsv(text) {
    const rows = [];
    let row = [];
    let cell = '';
    let quoted = false;
    const input = String(text || '').replace(/^\uFEFF/, '');
    for (let i = 0; i < input.length; i += 1) {
      const ch = input[i];
      const next = input[i + 1];
      if (quoted) {
        if (ch === '"' && next === '"') {
          cell += '"';
          i += 1;
        } else if (ch === '"') {
          quoted = false;
        } else {
          cell += ch;
        }
      } else if (ch === '"') {
        quoted = true;
      } else if (ch === ',') {
        row.push(cell.trim());
        cell = '';
      } else if (ch === '\n') {
        row.push(cell.trim());
        if (row.some(Boolean)) rows.push(row);
        row = [];
        cell = '';
      } else if (ch !== '\r') {
        cell += ch;
      }
    }
    row.push(cell.trim());
    if (row.some(Boolean)) rows.push(row);
    if (rows.length < 2) return [];

    const headers = rows[0].map((header) => header.trim());
    const indexOf = (names) => headers.findIndex((header) => names.includes(header));
    const gameIndex = indexOf(['게임명', '게임', 'game']);
    const genreIndex = indexOf(['장르', 'genre']);
    const reviewIndex = indexOf(['리뷰내용', '리뷰', '내용', 'review', 'content']);
    const categoryIndex = indexOf(['카테고리', 'category']);
    const sentimentIndex = indexOf(['감정', 'sentiment']);
    if (reviewIndex < 0) throw new Error('리뷰내용 열을 찾지 못했습니다.');

    return rows.slice(1).map((values) => {
      const review = values[reviewIndex] || '';
      const classified = classifyReview(review);
      const suppliedCategory = categoryIndex >= 0 ? values[categoryIndex] : '';
      const suppliedSentiment = sentimentIndex >= 0 ? values[sentimentIndex] : '';
      return {
        game: gameIndex >= 0 && values[gameIndex] ? values[gameIndex] : '이름 없음',
        genre: genreIndex >= 0 && values[genreIndex] ? values[genreIndex] : '미분류',
        review,
        category: suppliedCategory || classified.category,
        sentiment: suppliedSentiment || classified.sentiment,
        labelSource: suppliedCategory || suppliedSentiment ? 'CSV 라벨' : '키워드 규칙'
      };
    }).filter((item) => item.review);
  }

  function summarize(reviews) {
    const byCategory = {};
    const byGenre = {};
    let complaints = 0;
    let praises = 0;
    for (const review of reviews) {
      byCategory[review.category] = (byCategory[review.category] || 0) + 1;
      byGenre[review.genre] = (byGenre[review.genre] || 0) + 1;
      if (review.sentiment === '칭찬') praises += 1;
      else complaints += 1;
    }
    const sortedCategories = Object.entries(byCategory).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'ko'));
    return {
      total: reviews.length,
      complaints,
      praises,
      complaintRate: reviews.length ? Math.round((complaints / reviews.length) * 100) : 0,
      byCategory,
      byGenre,
      sortedCategories
    };
  }

  function buildChecklist(reviews) {
    const summary = summarize(reviews);
    const complaintCounts = {};
    for (const review of reviews) {
      if (review.sentiment !== '칭찬') {
        complaintCounts[review.category] = (complaintCounts[review.category] || 0) + 1;
      }
    }
    const priorities = Object.entries(complaintCounts)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'ko'))
      .slice(0, 4);
    const lines = [
      '# 게임 리뷰 기반 QA 체크리스트 초안',
      '',
      `- 분석 리뷰: ${summary.total}건`,
      `- 불만: ${summary.complaints}건 (${summary.complaintRate}%)`,
      '- 분류 방식: CSV 라벨 우선, 라벨이 없으면 키워드 규칙',
      '',
      '## 우선 확인할 항목'
    ];
    if (!priorities.length) lines.push('- 불만 리뷰가 없어 우선 항목을 만들지 않았습니다.');
    for (const [category, count] of priorities) {
      lines.push(`- [ ] ${category}: 불만 리뷰 ${count}건의 대표 사례를 재현하고 영향 범위를 확인`);
      lines.push(`- [ ] ${category}: 수정 전후 같은 조건으로 회귀 확인`);
    }
    lines.push('', '## 주의', '- 키워드 규칙은 표현이 바뀌면 놓칠 수 있습니다. 대표 리뷰를 사람이 다시 확인하세요.');
    return lines.join('\n');
  }

  return { CATEGORY_RULES, classifyReview, parseCsv, summarize, buildChecklist };
});

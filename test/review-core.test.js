const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { classifyReview, parseCsv, summarize, buildChecklist } = require('../review-core.js');

test('키워드 규칙으로 카테고리와 감정을 분류한다', () => {
  assert.deepEqual(classifyReview('렉이 심해서 게임이 안 돼요'), { category: '버그', sentiment: '불만' });
  assert.deepEqual(classifyReview('그래픽이 정말 좋아요'), { category: '그래픽', sentiment: '칭찬' });
  assert.deepEqual(classifyReview('뽑기 천장이 너무 높아요'), { category: '과금', sentiment: '불만' });
});

test('CSV 라벨이 있으면 라벨을 우선한다', () => {
  const reviews = parseCsv('게임명,장르,리뷰내용,카테고리,감정\n샘플,RPG,"렉, 로딩 문제",UI/UX,불만');
  assert.equal(reviews.length, 1);
  assert.equal(reviews[0].review, '렉, 로딩 문제');
  assert.equal(reviews[0].category, 'UI/UX');
  assert.equal(reviews[0].labelSource, 'CSV 라벨');
});

test('샘플 CSV를 분석하고 체크리스트 초안을 만든다', () => {
  const csv = fs.readFileSync(path.join(__dirname, '..', 'examples', 'sample-reviews.csv'), 'utf8');
  const reviews = parseCsv(csv);
  const summary = summarize(reviews);
  assert.equal(summary.total, 12);
  assert.equal(summary.complaints, 7);
  assert.equal(summary.praises, 5);
  assert.equal(summary.byCategory['밸런스'], 3);
  assert.match(buildChecklist(reviews), /밸런스: 불만 리뷰 3건/);
});

test('리뷰내용 열이 없으면 오류를 낸다', () => {
  assert.throws(() => parseCsv('게임명,장르\n샘플,RPG'), /리뷰내용 열/);
});

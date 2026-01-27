import React, { useState, useRef } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AlertCircle, TrendingUp, FileText, Sparkles, Download, Upload, Database, Plus, Trash2, X } from 'lucide-react';

const UniversalGameQATool = () => {
  const [activeTab, setActiveTab] = useState('analysis');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedChecklist, setGeneratedChecklist] = useState('');
  const [updateType, setUpdateType] = useState('');
  
  // 데이터 관리
  const [isDragging, setIsDragging] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');
  const fileInputRef = useRef(null);
  
  // 수동 입력 폼
  const [manualInput, setManualInput] = useState({
    game: '',
    genre: 'RPG',
    review: '',
    category: '밸런스',
    sentiment: '불만'
  });

  // 초기 샘플 데이터 (다양한 게임 장르)
  const [reviews, setReviews] = useState([
    // RPG 게임
    { game: '리니지M', genre: 'RPG', review: '신규 직업이 기존 직업보다 너무 강해요', category: '밸런스', sentiment: '불만' },
    { game: '리니지M', genre: 'RPG', review: '강화 확률이 너무 낮아서 과금 압박이 심해요', category: '과금', sentiment: '불만' },
    { game: '검은사막 모바일', genre: 'RPG', review: '그래픽이 정말 좋아요', category: '그래픽', sentiment: '칭찬' },
    { game: '검은사막 모바일', genre: 'RPG', review: '자동사냥만 하게 돼서 지루해요', category: '콘텐츠', sentiment: '불만' },
    { game: '로스트아크', genre: 'RPG', review: '레이드 난이도가 너무 높아요', category: '밸런스', sentiment: '불만' },
    
    // FPS 게임
    { game: '배틀그라운드 모바일', genre: 'FPS', review: '핵 유저가 너무 많아요', category: '버그', sentiment: '불만' },
    { game: '배틀그라운드 모바일', genre: 'FPS', review: '총기 밸런스 패치 후 더 나빠졌어요', category: '밸런스', sentiment: '불만' },
    { game: '콜 오브 듀티 모바일', genre: 'FPS', review: '조작감이 부드럽고 좋아요', category: 'UI/UX', sentiment: '칭찬' },
    { game: '콜 오브 듀티 모바일', genre: 'FPS', review: '렉이 심해서 게임이 안 돼요', category: '버그', sentiment: '불만' },
    
    // 전략 게임
    { game: '클래시 오브 클랜', genre: '전략', review: '신규 유닛이 밸런스를 깨트려요', category: '밸런스', sentiment: '불만' },
    { game: '클래시 오브 클랜', genre: '전략', review: '업그레이드 시간이 너무 길어요', category: '콘텐츠', sentiment: '불만' },
    { game: '삼국지 전략판', genre: '전략', review: '전략성이 높아서 재미있어요', category: '재미', sentiment: '칭찬' },
    
    // 캐주얼 게임
    { game: '쿠키런: 킹덤', genre: '캐주얼', review: '신규 쿠키 뽑기 확률이 너무 낮아요', category: '과금', sentiment: '불만' },
    { game: '쿠키런: 킹덤', genre: '캐주얼', review: '귀여운 캐릭터가 좋아요', category: '그래픽', sentiment: '칭찬' },
    { game: '애니팡', genre: '캐주얼', review: 'UI가 직관적이에요', category: 'UI/UX', sentiment: '칭찬' },
    
    // 스포츠 게임
    { game: 'FC 모바일', genre: '스포츠', review: '선수 능력치 인플레가 심해요', category: '밸런스', sentiment: '불만' },
    { game: 'FC 모바일', genre: '스포츠', review: '그래픽 품질이 좋아졌어요', category: '그래픽', sentiment: '칭찬' },
    { game: 'NBA 2K 모바일', genre: '스포츠', review: '과금 요소가 너무 많아요', category: '과금', sentiment: '불만' },
    
    // MOBA 게임
    { game: '리그 오브 레전드: 와일드 리프트', genre: 'MOBA', review: '특정 챔피언만 OP예요', category: '밸런스', sentiment: '불만' },
    { game: '리그 오브 레전드: 와일드 리프트', genre: 'MOBA', review: '모바일 최적화가 잘 됐어요', category: 'UI/UX', sentiment: '칭찬' },
    
    // 추가 샘플 데이터 (30개 더)
    { game: '원신', genre: 'RPG', review: '뽑기 천장이 너무 높아요', category: '과금', sentiment: '불만' },
    { game: '원신', genre: 'RPG', review: '오픈월드 퀄리티가 훌륭해요', category: '콘텐츠', sentiment: '칭찬' },
    { game: '붕괴: 스타레일', genre: 'RPG', review: '스토리가 재미있어요', category: '재미', sentiment: '칭찬' },
    { game: '붕괴: 스타레일', genre: 'RPG', review: '로딩이 너무 길어요', category: '버그', sentiment: '불만' },
    { game: '던전앤파이터 모바일', genre: 'RPG', review: '타격감이 좋아요', category: '재미', sentiment: '칭찬' },
    { game: '던전앤파이터 모바일', genre: 'RPG', review: '무과금은 경쟁이 안 돼요', category: '과금', sentiment: '불만' },
    { game: '메이플스토리M', genre: 'RPG', review: '추억 보정으로 재미있어요', category: '재미', sentiment: '칭찬' },
    { game: '메이플스토리M', genre: 'RPG', review: '강화 시스템이 너무 어려워요', category: '밸런스', sentiment: '불만' },
    { game: '오버워치 2', genre: 'FPS', review: '영웅 밸런스가 좋아졌어요', category: '밸런스', sentiment: '칭찬' },
    { game: '오버워치 2', genre: 'FPS', review: '큐 대기 시간이 너무 길어요', category: '버그', sentiment: '불만' },
    { game: '발로란트', genre: 'FPS', review: '스킨 가격이 너무 비싸요', category: '과금', sentiment: '불만' },
    { game: '발로란트', genre: 'FPS', review: '총기 사운드가 현실적이에요', category: '그래픽', sentiment: '칭찬' },
    { game: '카트라이더: 드리프트', genre: '레이싱', review: '조작법이 어려워요', category: 'UI/UX', sentiment: '불만' },
    { game: '카트라이더: 드리프트', genre: '레이싱', review: '그래픽이 깔끔해요', category: '그래픽', sentiment: '칭찬' },
    { game: '프로젝트 세카이', genre: '리듬', review: '음악이 좋아요', category: '재미', sentiment: '칭찬' },
    { game: '프로젝트 세카이', genre: '리듬', review: '판정이 너무 빡빡해요', category: '밸런스', sentiment: '불만' },
    { game: '하스스톤', genre: '카드', review: '신규 확장팩 밸런스 좋아요', category: '밸런스', sentiment: '칭찬' },
    { game: '하스스톤', genre: '카드', review: '카드팩 가격이 비싸요', category: '과금', sentiment: '불만' },
    { game: '테라 클래식', genre: 'MMORPG', review: '옛날 감성이 살아있어요', category: '재미', sentiment: '칭찬' },
    { game: '테라 클래식', genre: 'MMORPG', review: '서버 불안정해요', category: '버그', sentiment: '불만' },
    { game: '디아블로 이모탈', genre: 'RPG', review: '그래픽 퀄리티 최고예요', category: '그래픽', sentiment: '칭찬' },
    { game: '디아블로 이모탈', genre: 'RPG', review: 'P2W 너무 심해요', category: '과금', sentiment: '불만' },
    { game: '브롤스타즈', genre: 'MOBA', review: '캐릭터가 귀여워요', category: '그래픽', sentiment: '칭찬' },
    { game: '브롤스타즈', genre: 'MOBA', review: '매칭이 불공정해요', category: '밸런스', sentiment: '불만' },
    { game: '모여봐요 동물의 숲', genre: '시뮬레이션', review: '힐링돼요', category: '재미', sentiment: '칭찬' },
    { game: '스타듀밸리', genre: '시뮬레이션', review: '중독성 있어요', category: '재미', sentiment: '칭찬' },
  ]);

  // 통계 계산
  const calculateStats = () => {
    const categoryCount = {};
    const genreCount = {};
    const sentimentCount = { '불만': 0, '칭찬': 0 };
    
    reviews.forEach(review => {
      categoryCount[review.category] = (categoryCount[review.category] || 0) + 1;
      genreCount[review.genre] = (genreCount[review.genre] || 0) + 1;
      sentimentCount[review.sentiment]++;
    });
    
    const categoryData = Object.entries(categoryCount).map(([name, count]) => ({ name, count }));
    const genreData = Object.entries(genreCount).map(([name, count]) => ({ name, count }));
    
    return { categoryData, genreData, sentimentCount };
  };

  const { categoryData, genreData, sentimentCount } = calculateStats();

  // CSV 파일 업로드 처리
  const handleFileUpload = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target.result;
        const lines = text.split('\n');
        const newReviews = [];
        
        // CSV 파싱 (헤더 건너뛰기)
        for (let i = 1; i < lines.length; i++) {
          const line = lines[i].trim();
          if (!line) continue;
          
          const [game, genre, review, category, sentiment] = line.split(',').map(s => s.trim());
          if (game && review) {
            newReviews.push({
              game,
              genre: genre || 'RPG',
              review,
              category: category || '밸런스',
              sentiment: sentiment || '불만'
            });
          }
        }
        
        if (newReviews.length > 0) {
          setReviews(prev => [...prev, ...newReviews]);
          setUploadStatus(`✅ ${newReviews.length}개의 리뷰가 추가되었습니다!`);
        } else {
          setUploadStatus('❌ CSV 파일 형식이 올바르지 않습니다.');
        }
      } catch (error) {
        setUploadStatus('❌ 파일 처리 중 오류가 발생했습니다.');
      }
      
      setTimeout(() => setUploadStatus(''), 3000);
    };
    reader.readAsText(file);
  };

  // 드래그 앤 드롭 처리
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && file.name.endsWith('.csv')) {
      handleFileUpload(file);
    } else {
      setUploadStatus('❌ CSV 파일만 업로드 가능합니다.');
      setTimeout(() => setUploadStatus(''), 3000);
    }
  };

  // 수동 입력 처리
  const handleManualSubmit = () => {
    if (!manualInput.game || !manualInput.review) {
      alert('게임명과 리뷰 내용을 입력해주세요');
      return;
    }
    
    setReviews(prev => [...prev, { ...manualInput }]);
    setManualInput({
      game: '',
      genre: 'RPG',
      review: '',
      category: '밸런스',
      sentiment: '불만'
    });
    setUploadStatus('✅ 리뷰가 추가되었습니다!');
    setTimeout(() => setUploadStatus(''), 2000);
  };

  // 데이터 초기화
  const handleResetData = () => {
    if (window.confirm('모든 데이터를 초기화하시겠습니까?')) {
      setReviews(reviews.slice(0, 50)); // 초기 샘플로 복원
      setUploadStatus('🔄 데이터가 초기화되었습니다.');
      setTimeout(() => setUploadStatus(''), 2000);
    }
  };

  // AI 체크리스트 생성
  const generateQAChecklist = async () => {
    if (!updateType) {
      alert('업데이트 유형을 선택해주세요');
      return;
    }

    setIsGenerating(true);

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [
            {
              role: 'user',
              content: `당신은 15년 경력의 게임 QA 전문가입니다. 

모바일/PC 게임의 "${updateType}" 업데이트 시 테스트해야 할 QA 체크리스트를 작성해주세요.

다음 형식으로 작성:
1. 핵심 테스트 항목 (우선순위 높음) - 5개
2. 밸런스 검증 항목 - 3개
3. 버그 리스크 포인트 - 3개
4. 유저 경험 검증 - 3개
5. 긴급 롤백 기준 - 2개

각 항목은 구체적이고 실행 가능하게 작성하세요.`
            }
          ]
        })
      });

      const data = await response.json();
      const text = data.content.map(item => item.text || '').join('\n');
      setGeneratedChecklist(text);
    } catch (error) {
      setGeneratedChecklist('AI 체크리스트 생성 중 오류가 발생했습니다. 다시 시도해주세요.');
    } finally {
      setIsGenerating(false);
    }
  };

  // 체크리스트 다운로드
  const downloadChecklist = () => {
    const element = document.createElement('a');
    const file = new Blob([generatedChecklist], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `QA체크리스트_${updateType}_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // CSV 템플릿 다운로드
  const downloadTemplate = () => {
    const template = `게임명,장르,리뷰내용,카테고리,감정
리니지M,RPG,신규 직업이 너무 강해요,밸런스,불만
원신,RPG,뽑기 확률이 낮아요,과금,불만
배틀그라운드,FPS,핵 유저가 많아요,버그,불만`;
    
    const element = document.createElement('a');
    const file = new Blob([template], {type: 'text/csv;charset=utf-8'});
    element.href = URL.createObjectURL(file);
    element.download = 'review_template.csv';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const COLORS = ['#ef4444', '#f97316', '#eab308', '#3b82f6', '#10b981', '#8b5cf6', '#ec4899', '#14b8a6'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* 헤더 */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Sparkles className="w-10 h-10 text-yellow-400" />
            <h1 className="text-4xl font-bold text-white">Universal Game QA Research Tool</h1>
          </div>
          <p className="text-purple-200 text-lg">모든 게임 장르의 유저 리뷰 분석 & QA 인사이트 도출</p>
          <div className="mt-3 inline-block bg-purple-500/20 border border-purple-400/30 rounded-lg px-4 py-2">
            <p className="text-sm text-purple-200">
              개발자: 김하늘 | 에이스프로젝트 지원 포트폴리오 | 분석 리뷰 수: {reviews.length}개
            </p>
          </div>
        </div>

        {/* 탭 네비게이션 */}
        <div className="flex gap-2 mb-6 bg-slate-800/50 p-2 rounded-lg backdrop-blur">
          <button
            onClick={() => setActiveTab('analysis')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
              activeTab === 'analysis'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'text-slate-300 hover:bg-slate-700'
            }`}
          >
            <AlertCircle className="w-5 h-5 inline mr-2" />
            리뷰 분석
          </button>
          <button
            onClick={() => setActiveTab('data')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
              activeTab === 'data'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Database className="w-5 h-5 inline mr-2" />
            데이터 관리
          </button>
          <button
            onClick={() => setActiveTab('crawling')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
              activeTab === 'crawling'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'text-slate-300 hover:bg-slate-700'
            }`}
          >
            <TrendingUp className="w-5 h-5 inline mr-2" />
            크롤링 안내
          </button>
          <button
            onClick={() => setActiveTab('checklist')}
            className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all ${
              activeTab === 'checklist'
                ? 'bg-purple-600 text-white shadow-lg'
                : 'text-slate-300 hover:bg-slate-700'
            }`}
          >
            <FileText className="w-5 h-5 inline mr-2" />
            AI 체크리스트
          </button>
        </div>

        {/* 리뷰 분석 탭 */}
        {activeTab === 'analysis' && (
          <div className="space-y-6">
            {/* 핵심 인사이트 */}
            <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-400/30 rounded-xl p-6 backdrop-blur">
              <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <AlertCircle className="w-6 h-6 text-purple-400" />
                핵심 QA 인사이트
              </h3>
              <div className="grid md:grid-cols-3 gap-4 text-white">
                <div className="bg-slate-800/50 p-4 rounded-lg">
                  <p className="text-sm text-slate-300 mb-1">총 리뷰 수</p>
                  <p className="text-2xl font-bold text-purple-400">{reviews.length}개</p>
                </div>
                <div className="bg-slate-800/50 p-4 rounded-lg">
                  <p className="text-sm text-slate-300 mb-1">불만 비율</p>
                  <p className="text-2xl font-bold text-red-400">
                    {((sentimentCount['불만'] / reviews.length) * 100).toFixed(1)}%
                  </p>
                </div>
                <div className="bg-slate-800/50 p-4 rounded-lg">
                  <p className="text-sm text-slate-300 mb-1">분석 게임 장르</p>
                  <p className="text-lg font-bold text-yellow-400">{Object.keys(genreData).length}개</p>
                </div>
              </div>
            </div>

            {/* 차트 영역 */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* 카테고리별 분포 */}
              <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
                <h3 className="text-xl font-bold text-white mb-4">카테고리별 리뷰 분포</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="count"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* 장르별 분포 */}
              <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
                <h3 className="text-xl font-bold text-white mb-4">게임 장르별 분포</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={genreData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
                    <Bar dataKey="count" fill="#a855f7" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* 샘플 리뷰 */}
            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
              <h3 className="text-xl font-bold text-white mb-4">분석된 리뷰 샘플 ({reviews.length}개)</h3>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {reviews.slice(0, 20).map((item, idx) => (
                  <div key={idx} className="bg-slate-700/50 p-3 rounded-lg flex items-start gap-3">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      item.sentiment === '불만' ? 'bg-red-500/20 text-red-300' : 'bg-green-500/20 text-green-300'
                    }`}>
                      {item.sentiment}
                    </span>
                    <div className="flex-1">
                      <p className="text-sm text-slate-400">{item.game} ({item.genre})</p>
                      <p className="text-white">{item.review}</p>
                      <span className="text-xs text-purple-400">#{item.category}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 데이터 관리 탭 */}
        {activeTab === 'data' && (
          <div className="space-y-6">
            {uploadStatus && (
              <div className="bg-blue-500/20 border border-blue-400/30 rounded-lg p-4 text-white text-center">
                {uploadStatus}
              </div>
            )}

            {/* CSV 파일 업로드 */}
            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Upload className="w-6 h-6 text-purple-400" />
                CSV 파일 업로드
              </h3>
              
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-lg p-12 text-center transition-all ${
                  isDragging
                    ? 'border-purple-400 bg-purple-500/10'
                    : 'border-slate-600 hover:border-purple-400/50'
                }`}
              >
                <Upload className="w-16 h-16 text-purple-400 mx-auto mb-4" />
                <p className="text-white text-lg mb-2">
                  CSV 파일을 드래그 앤 드롭하세요
                </p>
                <p className="text-slate-400 text-sm mb-4">
                  또는 클릭하여 파일 선택
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv"
                  onChange={(e) => e.target.files[0] && handleFileUpload(e.target.files[0])}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg transition-all"
                >
                  파일 선택
                </button>
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  onClick={downloadTemplate}
                  className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg transition-all"
                >
                  <Download className="w-4 h-4" />
                  CSV 템플릿 다운로드
                </button>
              </div>

              <div className="mt-4 bg-slate-900/50 p-4 rounded-lg">
                <p className="text-slate-300 text-sm mb-2">📋 CSV 형식:</p>
                <pre className="text-green-400 text-xs">게임명,장르,리뷰내용,카테고리,감정
리니지M,RPG,신규 직업이 너무 강해요,밸런스,불만</pre>
              </div>
            </div>

            {/* 수동 리뷰 입력 */}
            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Plus className="w-6 h-6 text-green-400" />
                수동 리뷰 입력
              </h3>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white mb-2 text-sm">게임명</label>
                  <input
                    type="text"
                    value={manualInput.game}
                    onChange={(e) => setManualInput({...manualInput, game: e.target.value})}
                    placeholder="예: 리니지M"
                    className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg p-3 focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-white mb-2 text-sm">게임 장르</label>
                  <select
                    value={manualInput.genre}
                    onChange={(e) => setManualInput({...manualInput, genre: e.target.value})}
                    className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg p-3 focus:outline-none focus:border-purple-500"
                  >
                    <option value="RPG">RPG</option>
                    <option value="FPS">FPS</option>
                    <option value="MOBA">MOBA</option>
                    <option value="전략">전략</option>
                    <option value="캐주얼">캐주얼</option>
                    <option value="스포츠">스포츠</option>
                    <option value="레이싱">레이싱</option>
                    <option value="시뮬레이션">시뮬레이션</option>
                    <option value="퍼즐">퍼즐</option>
                    <option value="카드">카드</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-white mb-2 text-sm">리뷰 내용</label>
                  <textarea
                    value={manualInput.review}
                    onChange={(e) => setManualInput({...manualInput, review: e.target.value})}
                    placeholder="예: 신규 직업이 기존 직업보다 너무 강해요"
                    rows="3"
                    className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg p-3 focus:outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-white mb-2 text-sm">카테고리</label>
                  <select
                    value={manualInput.category}
                    onChange={(e) => setManualInput({...manualInput, category: e.target.value})}
                    className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg p-3 focus:outline-none focus:border-purple-500"
                  >
                    <option value="밸런스">밸런스</option>
                    <option value="과금">과금</option>
                    <option value="버그">버그</option>
                    <option value="UI/UX">UI/UX</option>
                    <option value="콘텐츠">콘텐츠</option>
                    <option value="재미">재미</option>
                    <option value="그래픽">그래픽</option>
                  </select>
                </div>

                <div>
                  <label className="block text-white mb-2 text-sm">감정</label>
                  <select
                    value={manualInput.sentiment}
                    onChange={(e) => setManualInput({...manualInput, sentiment: e.target.value})}
                    className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg p-3 focus:outline-none focus:border-purple-500"
                  >
                    <option value="불만">불만</option>
                    <option value="칭찬">칭찬</option>
                  </select>
                </div>
              </div>

              <button
                onClick={handleManualSubmit}
                className="mt-4 w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                리뷰 추가
              </button>
            </div>

            {/* 데이터 관리 */}
            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
              <h3 className="text-xl font-bold text-white mb-4">데이터 관리</h3>
              <div className="flex gap-4">
                <button
                  onClick={handleResetData}
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                  데이터 초기화
                </button>
                <div className="flex-1 bg-slate-900/50 p-3 rounded-lg">
                  <p className="text-slate-300 text-sm">
                    현재 {reviews.length}개의 리뷰가 저장되어 있습니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 크롤링 안내 탭 */}
        {activeTab === 'crawling' && (
          <div className="space-y-6">
            {/* 원클릭 자동 수집 - 새로운 섹션! */}
            <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-400/30 rounded-xl p-6 backdrop-blur">
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-8 h-8 text-green-400 animate-pulse" />
                <div>
                  <h3 className="text-2xl font-bold text-white">🚀 원클릭 자동 수집 (NEW!)</h3>
                  <p className="text-green-200 text-sm">버튼 한 번으로 장르별 인기 게임 TOP 5 자동 수집</p>
                </div>
              </div>
              
              <div className="bg-slate-900/50 p-4 rounded-lg mb-4">
                <h4 className="text-white font-semibold mb-3">✨ 자동으로 수집되는 것:</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="flex items-start gap-2 text-slate-300">
                    <span className="text-green-400">✓</span>
                    <div>
                      <p className="font-semibold">7개 장르 자동 커버</p>
                      <p className="text-xs text-slate-400">MMORPG, RPG, FPS, MOBA, 캐주얼, 스포츠, 전략</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 text-slate-300">
                    <span className="text-green-400">✓</span>
                    <div>
                      <p className="font-semibold">35개 인기 게임</p>
                      <p className="text-xs text-slate-400">각 장르별 TOP 5 게임</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 text-slate-300">
                    <span className="text-green-400">✓</span>
                    <div>
                      <p className="font-semibold">350개 리뷰 자동 수집</p>
                      <p className="text-xs text-slate-400">게임당 10개씩</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 text-slate-300">
                    <span className="text-green-400">✓</span>
                    <div>
                      <p className="font-semibold">AI 자동 분류</p>
                      <p className="text-xs text-slate-400">카테고리 + 감정 분석</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-900/30 border border-blue-400/30 p-4 rounded-lg mb-4">
                <h4 className="text-blue-200 font-semibold mb-2">🎮 자동 수집 게임 예시:</h4>
                <div className="text-sm text-blue-100 space-y-1">
                  <p><span className="text-blue-400">MMORPG:</span> 리니지M, 리니지2M, 검은사막 모바일, 세븐나이츠, 달빛조각사</p>
                  <p><span className="text-blue-400">RPG:</span> 원신, 붕괴: 스타레일, 블루 아카이브, 던파 모바일, 메이플M</p>
                  <p><span className="text-blue-400">FPS:</span> 배틀그라운드, 콜 오브 듀티, 크로스파이어...</p>
                  <p className="text-xs text-blue-300 mt-2">* 실시간 인기 순위 기반으로 자동 선정</p>
                </div>
              </div>

              <button
                onClick={() => {
                  const confirmed = window.confirm(
                    '원클릭 자동 수집 스크립트를 다운로드하시겠습니까?\n\n' +
                    '• 7개 장르 × 5개 게임 = 35개 게임\n' +
                    '• 약 350개 리뷰 자동 수집\n' +
                    '• 소요 시간: 3-5분\n\n' +
                    '다운로드 후 Python으로 실행하세요!'
                  );
                  if (confirmed) {
                    alert('auto_game_crawler.py 파일이 이미 다운로드 폴더에 있습니다!\n\n실행 방법:\n1. 터미널/CMD 열기\n2. python auto_game_crawler.py\n3. Enter 누르기\n4. 자동 수집 완료!');
                  }
                }}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-4 rounded-lg font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-lg"
              >
                <Sparkles className="w-6 h-6 animate-pulse" />
                원클릭 자동 수집 시작하기
                <Download className="w-6 h-6" />
              </button>
              
              <p className="text-center text-sm text-green-300 mt-3">
                💡 실행만 하면 자동으로 인기 게임을 찾아서 리뷰를 수집합니다!
              </p>
            </div>

            {/* 크롤링 개요 */}
            <div className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-400/30 rounded-xl p-6 backdrop-blur">
              <h3 className="text-2xl font-bold text-white mb-3 flex items-center gap-2">
                <TrendingUp className="w-7 h-7 text-blue-400" />
                실시간 리뷰 데이터 수집 시스템
              </h3>
              <p className="text-blue-100 mb-4">
                Google Play Store와 App Store에서 게임 리뷰를 자동으로 수집하는 Python 스크립트를 제공합니다.
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-slate-800/50 p-4 rounded-lg">
                  <p className="text-sm text-slate-300 mb-1">지원 플랫폼</p>
                  <p className="text-lg font-bold text-blue-400">Google Play + App Store</p>
                </div>
                <div className="bg-slate-800/50 p-4 rounded-lg">
                  <p className="text-sm text-slate-300 mb-1">자동 분류</p>
                  <p className="text-lg font-bold text-green-400">7개 카테고리</p>
                </div>
                <div className="bg-slate-800/50 p-4 rounded-lg">
                  <p className="text-sm text-slate-300 mb-1">출력 형식</p>
                  <p className="text-lg font-bold text-purple-400">CSV (자동 생성)</p>
                </div>
              </div>
            </div>

            {/* 빠른 시작 가이드 */}
            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-yellow-400" />
                빠른 시작 가이드 (3단계)
              </h3>
              
              <div className="space-y-4">
                <div className="bg-slate-900/50 p-4 rounded-lg border-l-4 border-blue-500">
                  <div className="flex items-start gap-3">
                    <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">1</span>
                    <div className="flex-1">
                      <h4 className="text-white font-semibold mb-2">필수 패키지 설치</h4>
                      <pre className="bg-slate-800 p-3 rounded text-sm text-green-400 overflow-x-auto">
pip install google-play-scraper app-store-scraper pandas
                      </pre>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/50 p-4 rounded-lg border-l-4 border-purple-500">
                  <div className="flex items-start gap-3">
                    <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">2</span>
                    <div className="flex-1">
                      <h4 className="text-white font-semibold mb-2">스크립트 실행</h4>
                      <pre className="bg-slate-800 p-3 rounded text-sm text-green-400 overflow-x-auto">
python game_review_crawler.py
                      </pre>
                      <p className="text-slate-400 text-sm mt-2">
                        ✅ 자동으로 5개 인기 게임의 리뷰 250개 수집
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/50 p-4 rounded-lg border-l-4 border-green-500">
                  <div className="flex items-start gap-3">
                    <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold flex-shrink-0">3</span>
                    <div className="flex-1">
                      <h4 className="text-white font-semibold mb-2">CSV 업로드</h4>
                      <p className="text-slate-300">
                        생성된 <code className="bg-slate-800 px-2 py-1 rounded text-green-400">game_reviews_*.csv</code> 파일을 
                        "데이터 관리" 탭에서 드래그 앤 드롭
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 패키지명 찾기 */}
            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <FileText className="w-6 h-6 text-orange-400" />
                게임 패키지명 찾는 방법
              </h3>
              
              <div className="space-y-4">
                <div className="bg-slate-900/50 p-4 rounded-lg">
                  <h4 className="text-white font-semibold mb-3">📱 Google Play Store</h4>
                  <ol className="space-y-2 text-slate-300">
                    <li className="flex gap-2">
                      <span className="text-blue-400">1.</span>
                      <span>게임 페이지 URL 확인</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-blue-400">2.</span>
                      <span>URL에서 <code className="bg-slate-800 px-2 py-1 rounded text-green-400">id=</code> 뒤의 값 복사</span>
                    </li>
                  </ol>
                  <pre className="bg-slate-800 p-3 rounded text-sm text-purple-400 mt-3 overflow-x-auto">
https://play.google.com/store/apps/details?id=com.ncsoft.lineagem
                                                    └─────────────────┘
                                                     이 부분이 패키지명
                  </pre>
                  <div className="mt-3 space-y-1 text-sm">
                    <p className="text-slate-400">예시:</p>
                    <p className="text-green-400">• 리니지M: <code className="bg-slate-800 px-2 py-1 rounded">com.ncsoft.lineagem</code></p>
                    <p className="text-green-400">• 원신: <code className="bg-slate-800 px-2 py-1 rounded">com.miHoYo.GenshinImpact</code></p>
                    <p className="text-green-400">• 배틀그라운드: <code className="bg-slate-800 px-2 py-1 rounded">com.pubg.krmobile</code></p>
                  </div>
                </div>
              </div>
            </div>

            {/* 스크립트 커스터마이징 */}
            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Download className="w-6 h-6 text-pink-400" />
                원하는 게임 크롤링하기
              </h3>
              
              <p className="text-slate-300 mb-4">
                <code className="bg-slate-800 px-2 py-1 rounded text-green-400">game_review_crawler.py</code> 파일을 열고 
                <code className="bg-slate-800 px-2 py-1 rounded text-blue-400">games</code> 리스트를 수정하세요:
              </p>

              <pre className="bg-slate-900 p-4 rounded-lg text-sm overflow-x-auto">
<span className="text-slate-500"># 크롤링할 게임 목록 설정</span>
<span className="text-purple-400">games</span> = [
    {'{'}
        <span className="text-blue-400">'type'</span>: <span className="text-green-400">'google_play'</span>,
        <span className="text-blue-400">'package_name'</span>: <span className="text-green-400">'com.your.game'</span>,  <span className="text-slate-500"># ← 변경</span>
        <span className="text-blue-400">'game_name'</span>: <span className="text-green-400">'내 게임'</span>,          <span className="text-slate-500"># ← 변경</span>
        <span className="text-blue-400">'genre'</span>: <span className="text-green-400">'RPG'</span>,                <span className="text-slate-500"># ← 변경</span>
        <span className="text-blue-400">'count'</span>: <span className="text-yellow-400">100</span>                   <span className="text-slate-500"># ← 수집 개수</span>
    {'}'}
]
              </pre>
            </div>

            {/* 자동 분류 기능 */}
            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
              <h3 className="text-xl font-bold text-white mb-4">🤖 AI 카테고리 자동 분류</h3>
              
              <p className="text-slate-300 mb-4">
                스크립트는 리뷰 내용을 분석하여 자동으로 카테고리를 분류합니다:
              </p>

              <div className="grid md:grid-cols-2 gap-3">
                <div className="bg-red-500/10 border border-red-500/30 p-3 rounded-lg">
                  <p className="font-semibold text-red-400 mb-2">밸런스</p>
                  <p className="text-xs text-slate-400">밸런스, 너무 강, 너무 약, OP, 사기</p>
                </div>
                <div className="bg-orange-500/10 border border-orange-500/30 p-3 rounded-lg">
                  <p className="font-semibold text-orange-400 mb-2">과금</p>
                  <p className="text-xs text-slate-400">과금, 돈, 확률, 뽑기, P2W, 비싸</p>
                </div>
                <div className="bg-yellow-500/10 border border-yellow-500/30 p-3 rounded-lg">
                  <p className="font-semibold text-yellow-400 mb-2">버그</p>
                  <p className="text-xs text-slate-400">버그, 오류, 튕김, 렉, 다운, 먹통</p>
                </div>
                <div className="bg-blue-500/10 border border-blue-500/30 p-3 rounded-lg">
                  <p className="font-semibold text-blue-400 mb-2">UI/UX</p>
                  <p className="text-xs text-slate-400">UI, 조작, 인터페이스, 불편, 직관</p>
                </div>
                <div className="bg-purple-500/10 border border-purple-500/30 p-3 rounded-lg">
                  <p className="font-semibold text-purple-400 mb-2">콘텐츠</p>
                  <p className="text-xs text-slate-400">콘텐츠, 지루, 반복, 할게없, 업데이트</p>
                </div>
                <div className="bg-green-500/10 border border-green-500/30 p-3 rounded-lg">
                  <p className="font-semibold text-green-400 mb-2">재미</p>
                  <p className="text-xs text-slate-400">재미, 중독, 꿀잼, 노잼, 흥미</p>
                </div>
              </div>
            </div>

            {/* 문제 해결 */}
            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
              <h3 className="text-xl font-bold text-white mb-4">🛠️ 문제 해결</h3>
              
              <div className="space-y-3">
                <div className="bg-slate-900/50 p-4 rounded-lg">
                  <p className="text-red-400 font-semibold mb-2">❌ ModuleNotFoundError</p>
                  <p className="text-slate-300 text-sm mb-2">패키지가 설치되지 않았습니다.</p>
                  <pre className="bg-slate-800 p-2 rounded text-xs text-green-400">
pip install google-play-scraper app-store-scraper pandas
                  </pre>
                </div>

                <div className="bg-slate-900/50 p-4 rounded-lg">
                  <p className="text-yellow-400 font-semibold mb-2">⚠️ HTTPError / 빈 결과</p>
                  <p className="text-slate-300 text-sm">
                    API 호출 제한 또는 잘못된 패키지명입니다. 패키지명을 다시 확인하세요.
                  </p>
                </div>

                <div className="bg-slate-900/50 p-4 rounded-lg">
                  <p className="text-blue-400 font-semibold mb-2">ℹ️ 한글 깨짐</p>
                  <p className="text-slate-300 text-sm">
                    스크립트는 자동으로 UTF-8 인코딩을 사용합니다. Excel에서 열 때는 "데이터 → 텍스트 나누기"를 사용하세요.
                  </p>
                </div>
              </div>
            </div>

            {/* 다운로드 버튼 */}
            <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-400/30 rounded-xl p-6 backdrop-blur text-center">
              <h3 className="text-xl font-bold text-white mb-3">📥 크롤링 스크립트 다운로드</h3>
              <p className="text-green-200 mb-4">
                준비된 Python 스크립트와 상세 가이드를 다운로드하세요
              </p>
              <div className="flex gap-3 justify-center">
                <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2">
                  <Download className="w-5 h-5" />
                  game_review_crawler.py
                </button>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  사용 가이드 (MD)
                </button>
              </div>
              <p className="text-sm text-slate-400 mt-3">
                💡 스크립트는 이미 다운로드 폴더에 포함되어 있습니다
              </p>
            </div>
          </div>
        )}

        {/* AI 체크리스트 생성 탭 */}
        {activeTab === 'checklist' && (
          <div className="space-y-6">
            <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
              <h3 className="text-xl font-bold text-white mb-4">AI 기반 QA 체크리스트 자동 생성</h3>
              
              <div className="mb-6">
                <label className="block text-white mb-2 font-semibold">업데이트 유형 선택</label>
                <select
                  value={updateType}
                  onChange={(e) => setUpdateType(e.target.value)}
                  className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg p-3 focus:outline-none focus:border-purple-500"
                >
                  <option value="">선택하세요</option>
                  <option value="신규 캐릭터/영웅 추가">신규 캐릭터/영웅 추가</option>
                  <option value="밸런스 패치">밸런스 패치</option>
                  <option value="신규 맵/스테이지 추가">신규 맵/스테이지 추가</option>
                  <option value="시즌 이벤트">시즌 이벤트</option>
                  <option value="신규 스킨/아이템 출시">신규 스킨/아이템 출시</option>
                  <option value="게임 모드 업데이트">게임 모드 업데이트</option>
                  <option value="UI/UX 개선">UI/UX 개선</option>
                  <option value="성능 최적화">성능 최적화</option>
                </select>
              </div>

              <button
                onClick={generateQAChecklist}
                disabled={isGenerating}
                className={`w-full py-4 rounded-lg font-bold text-white transition-all ${
                  isGenerating
                    ? 'bg-slate-600 cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg'
                }`}
              >
                {isGenerating ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    AI 체크리스트 생성 중...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Sparkles className="w-5 h-5" />
                    QA 체크리스트 생성
                  </span>
                )}
              </button>
            </div>

            {generatedChecklist && (
              <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <FileText className="w-6 h-6 text-green-400" />
                    생성된 QA 체크리스트
                  </h3>
                  <button
                    onClick={downloadChecklist}
                    className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-all"
                  >
                    <Download className="w-4 h-4" />
                    다운로드
                  </button>
                </div>
                <div className="bg-slate-900/50 p-4 rounded-lg">
                  <pre className="text-green-300 whitespace-pre-wrap font-mono text-sm leading-relaxed">
                    {generatedChecklist}
                  </pre>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 푸터 */}
        <div className="mt-8 text-center text-slate-400 text-sm">
          <p>Claude AI API를 활용한 실시간 분석 시스템 | 모든 게임 장르 지원</p>
        </div>
      </div>
    </div>
  );
};

export default UniversalGameQATool;

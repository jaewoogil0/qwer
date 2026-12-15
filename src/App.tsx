import React, { useState } from 'react';
import {
  AlertTriangle,
  ShieldCheck,
  Skull,
  Crown,
  Eye,
  Swords,
  ChevronRight,
  Volume2,
  VolumeX,
  X,
  ArrowUpRight,
  Search,
  Compass,
  Trees,
  Waves,
  Mountain,
  BookOpen,
  ShieldAlert,
  RotateCcw,
  Ban
} from 'lucide-react';
import {
  FACTIONS_DATA,
  ABNORMALITIES_DATA,
  PLAGUE_DOCTOR_DATA,
  APOCALYPSE_BIRD_DATA,
  THREE_BIRDS_APOCALYPSE_MAP,
  TRIUMVIRATE_DATA,
  URBAN_THREAT_LEVELS,
  CITY_TABOOS_DATA,
  FactionItem,
  AbnormalityItem
} from './data';
import { playTone, playSiren, playAlarmKliphoth } from './audio';
import { InteractiveCanvas } from './InteractiveCanvas';
import { CustomCursor } from './CustomCursor';

interface OutskirtsRegion {
  id: string;
  name: string;
  tag: string;
  dangerLevel: string;
  dangerColor: string;
  summary: string;
  lore: string[];
  keyFeatures: string;
}

const OUTSKIRTS_SPECIAL_REGIONS: OutskirtsRegion[] = [
  {
    id: 'outskirts-general',
    name: '외곽 전역 (The Outskirts / 外郭)',
    tag: '도시 장벽 너머 // 비인가 거주 금지 구역',
    dangerLevel: '측정 불가 (X)',
    dangerColor: 'text-red-500',
    summary: '도시의 거대한 외벽 너머에 존재하는 끝을 알 수 없는 미지의 황무지입니다. 머리가 규정한 인간의 법과 보호가 전혀 미치지 않으며, 도시에서 추방당한 자들과 온갖 이형의 괴물, 고대 유적들이 널려 있습니다.',
    lore: [
      '도시의 법과 인권 부재 : 머리는 외곽에 거주하는 자들을 더 이상 "인간"으로 취급하지 않으며, 외곽 생명체의 도시 침입을 즉결 사살합니다.',
      '추방자와 연구자들의 피난처 : 머리의 금기(인간 감정 AI 연구, 인체 실험 등)를 피해 도망친 학자들의 비밀 연구소(구 구인회, 아인과 카르멘의 최초 연구소 등)가 숨겨져 있습니다.',
      '유적(Ruins)과 유물 : 도시 이전 시대 또는 미지의 고대 문명이 남긴 유물들이 묻혀 있으며, 이를 회수하려는 특색 해결사나 날개의 탐사대조차 십중팔구 전멸합니다.'
    ],
    keyFeatures: '조율자 가리온의 토벌대 습격지, 카르멘 일행의 옛 실험실 소재지'
  },
  {
    id: 'black-forest',
    name: '검은 숲 (The Black Forest / 黑林)',
    tag: '환상체의 요람 // 동화적 재앙의 근원지',
    dangerLevel: '재앙급 (ALEPH 초월)',
    dangerColor: 'text-purple-400',
    summary: '외곽의 깊은 미지에 자리 잡은 울창하고 칠흑 같은 숲입니다. "새들이 숲을 지키려다 괴물이 되었다"는 비극적인 전설이 깃든 장소이자, 로보토미 코퍼레이션에서 가장 끔찍한 환상체들이 기원한 성역입니다.',
    lore: [
      '세 마리 새의 전설 : 숲을 침입자로부터 지키기 위해 [큰새]는 눈을 뽑아 꺼지지 않는 등불을 만들고, [심판새]는 입을 찢어 불공정한 저울을 들었으며, [징벌새]는 날개를 뜯어 죄를 응징하는 커다란 부리를 가졌습니다.',
      '종말새(Apocalypse Bird)의 탄생 : 세 새가 서로의 공포와 광기에 휩싸여 하나로 합쳐진 거대한 괴조. 숲은 물론 도시 전체를 파멸로 몰고 갈 수 있는 전설적인 재앙입니다.',
      '영원한 어둠 : 한 번 발을 들이면 방향 감각을 완전히 상실하며, 내면의 죄책감과 공포가 실체화되어 탐험자의 정신을 영구히 파괴합니다.'
    ],
    keyFeatures: '징벌새(TETH), 큰새(WAW), 심판새(WAW), 종말새(종합 강림체)의 본거지'
  },
  {
    id: 'world-bottom-river',
    name: '세밑강 (세상 가장 밑에 흐르는 강)',
    tag: '세계의 최심층 // 무의식과 가능성의 근원',
    dangerLevel: '근원적 심연',
    dangerColor: 'text-blue-400',
    summary: '"세상 가장 밑에 흐르는 강"의 줄임말입니다. 세계가 태동하기 전부터 지층 가장 깊은 밑바닥에 흘러온 태고의 강이자, 인류의 모든 집단 무의식·마음·가능성·개념이 모이는 세계관의 근원입니다.',
    lore: [
      '코기토(Cogito)와 환상체의 원천 : 로보토미 코퍼레이션의 특이점인 "코기토"는 바로 이 강과 연결된 우물에서 길어 올린 물질입니다. 강물이 인간의 정신과 맞닿을 때 환상체가 추출되며, 감정의 낙차에 따라 E.G.O 또는 뒤틀림이 발현됩니다.',
      '개념과 마음의 물질화 : 세밑강의 물줄기는 눈에 보이지 않는 마음, 기억, 욕망에 물리적인 실체를 부여합니다. 외곽의 균열이나 워더링하이츠 지하처럼 강과 맞닿은 틈새에서는 환상체가 자연 발생하거나 의식이 강에 귀속되기도 합니다.',
      '도시와 외곽을 잇는 거대한 지맥 : 도시의 지하 심층과 외곽의 깊숙한 영역까지 거대하게 뻗어 있으며, 아인과 카르멘의 우물 실험부터 황금가지의 공명까지 프로젝트 문 세계관의 핵심 현상들이 모두 이 강에 뿌리를 두고 있습니다.'
    ],
    keyFeatures: '코기토 우물(아인·카르멘), 환상체·E.G.O·뒤틀림의 근원, 워더링하이츠 지하 지맥'
  },
  {
    id: 'the-library',
    name: '도서관 (The Library / 圖書館)',
    tag: '추방된 불순물 // 빛의 잔향이 깃든 서고',
    dangerLevel: '불순물 (Impuritas Civitatis)',
    dangerColor: 'text-amber-400',
    summary: '과거 L사 본사 둥지 폐허 위에 세워졌던 미지의 공간이었으나, 앤젤라가 인간의 마음을 지닌 채 인간이 되기를 거부하여 머리의 금기를 어긴 "불순물"로 판정되면서 조율자 제나와 발톱 바랄에 의해 도시 바깥 외곽으로 통째로 추방된 거대한 도서관입니다.',
    lore: [
      '머리에 의한 외곽 추방 : 인간과 같은 감정을 지닌 인공지능 앤젤라가 빛을 도시에 해방하자, 머리는 앤젤라를 도시의 질서를 어지럽히는 불순물로 규정하고 도서관 건물 전체를 외곽의 황무지로 사출했습니다.',
      '지정사서들과 최강의 수호자 : 관장 앤젤라와 검은 침묵 롤랑, 그리고 9명의 지정사서들(전 조율자 비나와 전 붉은 안개 게부라 포함)은 조율자 제나와 발톱 바랄의 공세를 버텨낸 뒤, 외곽에 자리 잡은 도서관에서 새로운 여정을 이어가고 있습니다.',
      '초대장과 책의 잔향 : 한때 수많은 해결사와 5대 손가락, 날개의 전력들을 책으로 만들며 도시 전역을 뒤흔들었던 도서관은, 이제 빛과 수많은 기억이 잠든 외곽의 성채로 남아 있습니다.'
    ],
    keyFeatures: '관장 앤젤라, 롤랑(검은 침묵), 9인의 지정사서(비나·게부라 포함), 조율자 제나·발톱 바랄 교전지'
  }
];

export default function App() {
  // Navigation & audio state
  const [audioMuted, setAudioMuted] = useState(false);
  const [activeFactionTab, setActiveFactionTab] = useState<'wings' | 'fingers' | 'associations'>('wings');
  const [activeTabooTab, setActiveTabooTab] = useState<'all' | 'head' | 'regulation' | 'district'>('all');
  const [activeHazardRisk, setActiveHazardRisk] = useState<'ALL' | 'ZAYIN' | 'TETH' | 'HE' | 'WAW' | 'ALEPH'>('ALL');
  const [hazardSearchQuery, setHazardSearchQuery] = useState('');

  // Modals & inspect states
  const [selectedOrganKey, setSelectedOrganKey] = useState<'head' | 'eye' | 'claw' | null>(null);
  const [selectedFaction, setSelectedFaction] = useState<FactionItem | null>(null);
  const [selectedAbnormality, setSelectedAbnormality] = useState<AbnormalityItem | null>(null);
  const [selectedOutskirtsRegion, setSelectedOutskirtsRegion] = useState<OutskirtsRegion | null>(null);
  const [activeStarterTarget, setActiveStarterTarget] = useState<'limbus' | 'ruina' | 'lobotomy'>('limbus');

  // DON'T TOUCH ME / 만지지마 (O-05-47) 강제 종료 상태
  const [pageTerminated, setPageTerminated] = useState(false);
  const [systemMessage, setSystemMessage] = useState('A사 감시 프로토콜 : 26개 구역 및 외곽 경계 모니터링 중');

  const handleDontTouchClick = () => {
    if (!audioMuted) {
      playSiren();
      playAlarmKliphoth();
    }
    document.body.classList.add('catastrophic-glitch');
    document.title = '연결 강제 종료됨 // O-05-47';
    try {
      window.close();
    } catch {
      // 브라우저/iframe 보안 정책상 window.close()가 차단될 경우 강제 종료 화면 전환
    }
    setPageTerminated(true);
  };

  // 역병 의사 (O-01-45) -> 12회 클릭 시 백야 (T-03-46) 각성 기믹
  const [plagueClicks, setPlagueClicks] = useState(0);
  const isWhiteNightAwakened = plagueClicks >= 12;

  const handlePlagueBlessing = (openModalOnAwaken = true) => {
    if (plagueClicks >= 12) return;
    const next = plagueClicks + 1;
    setPlagueClicks(next);

    if (next < 12) {
      if (!audioMuted) playTone(310 + next * 30, 'sine', 0.18, 0.14);
      setSystemMessage(`O-01-45 [역병 의사] : ${next}번째 사도에게 세례의 축복이 내려졌습니다 (${next}/12)`);
    } else {
      if (!audioMuted) {
        playSiren();
        playAlarmKliphoth();
      }
      document.body.classList.add('catastrophic-glitch');
      setTimeout(() => document.body.classList.remove('catastrophic-glitch'), 800);
      setSystemMessage('치명적 각성 : 12사도 완성 // O-01-45 [역병 의사]가 T-03-46 [백야]로 변이했습니다');
      if (activeHazardRisk === 'ZAYIN') {
        setActiveHazardRisk('ALL');
      }
      if (openModalOnAwaken) {
        const whiteNight = ABNORMALITIES_DATA.find(item => item.id === 'T-03-46');
        if (whiteNight) setSelectedAbnormality(whiteNight);
      }
    }
  };

  const handleResetPlagueDoctor = () => {
    setPlagueClicks(0);
    setSelectedAbnormality(null);
    setSystemMessage('윤회 리셋 : T-03-46 [백야] 기록이 O-01-45 [역병 의사] 상태로 되돌려졌습니다');
    if (!audioMuted) playTone(440, 'sine', 0.15, 0.12);
  };

  const codexAbnormalities: AbnormalityItem[] = isWhiteNightAwakened
    ? ABNORMALITIES_DATA
    : [
        ...ABNORMALITIES_DATA.filter(item => item.risk === 'ZAYIN'),
        PLAGUE_DOCTOR_DATA,
        ...ABNORMALITIES_DATA.filter(item => item.risk !== 'ZAYIN' && item.id !== 'T-03-46')
      ];

  const filteredAbnormalities = codexAbnormalities.filter(item => {
    const matchesRisk = activeHazardRisk === 'ALL' || item.risk === activeHazardRisk;
    const matchesSearch =
      item.name.toLowerCase().includes(hazardSearchQuery.toLowerCase()) ||
      item.koreanName.toLowerCase().includes(hazardSearchQuery.toLowerCase()) ||
      item.id.toLowerCase().includes(hazardSearchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(hazardSearchQuery.toLowerCase());
    return matchesRisk && matchesSearch;
  });

  if (pageTerminated) {
    return (
      <div className="fixed inset-0 bg-black text-red-500 font-mono flex flex-col items-center justify-center p-6 text-center select-none z-[99999]">
        <div className="max-w-lg w-full border border-red-900/70 bg-[#050505] p-8 shadow-[0_0_60px_rgba(220,38,38,0.25)]">
          <div className="text-[11px] tracking-[0.25em] text-red-600 font-bold uppercase mb-3">
            [FATAL SYSTEM TERMINATION // O-05-47]
          </div>
          <h1 className="text-2xl sm:text-3xl font-cinzel font-black text-white mb-3 tracking-tight">
            페이지가 강제 종료되었습니다
          </h1>
          <p className="text-xs text-neutral-400 leading-relaxed mb-6">
            금기 개체 <span className="text-red-400 font-bold">&apos;만지지마 (O-05-47)&apos;</span>가 눌려 모든 프로세스와 연결이 즉시 종료되었습니다.
          </p>
          <div className="text-[10px] text-neutral-600 border-t border-neutral-900 pt-4 flex items-center justify-between">
            <span>EXIT CODE : 0x0547_DONT_TOUCH</span>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="text-neutral-500 hover:text-amber-400 underline underline-offset-2 cursor-pointer"
            >
              페이지 다시 열기
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] text-slate-100 selection:bg-amber-500 selection:text-black">
      {/* CRT 스캔라인 및 노이즈 질감 오버레이 */}
      <div className="scanline-overlay" />
      <div className="noise-bg" />

      {/* 커스텀 정밀 타겟 커서 */}
      <CustomCursor />

      {/* 상단 시스템 헤더 & 네비게이션 */}
      <header className="fixed top-0 left-0 w-full z-50 border-b border-neutral-900 bg-[#0a0a0a]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between text-xs font-mono uppercase tracking-widest">
          {/* 브랜드 로고 */}
          <div className="flex items-center gap-4">
            <div className="w-3.5 h-3.5 bg-amber-500 rotate-45 border border-white shadow-[0_0_8px_#f59e0b]" />
            <a href="#" className="font-bold text-sm tracking-[0.25em] text-white flex items-center gap-2 group hover:text-amber-400 transition-colors">
              <span>THE CITY</span>
              <span className="text-neutral-500 text-[10px] font-normal tracking-normal">[도시 // 프로젝트 문 기록보관소]</span>
            </a>
          </div>

          {/* 터미널 네비게이션 메뉴 */}
          <nav className="hidden lg:flex items-center gap-8 text-neutral-400">
            <a href="#overview" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
              <span className="text-amber-500/60">01</span> 둥지·뒷골목·외곽
            </a>
            <a href="#wings" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
              <span className="text-amber-500/60">02</span> 26개 날개와 손가락
            </a>
            <a href="#codex" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
              <span className="text-amber-500/60">03</span> 환상체 위험 도감
            </a>
            <a href="#roadmap" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
              <span className="text-amber-500/60">04</span> 연대기 입문 로드맵
            </a>
          </nav>

          {/* 사운드 토글 및 금기 버튼 */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setAudioMuted(!audioMuted)}
              title={audioMuted ? '음향 효과 켜기' : '음향 효과 끄기'}
              className="p-2 border border-neutral-800 text-neutral-400 hover:text-amber-400 hover:border-neutral-600 transition-colors cursor-pointer"
            >
              {audioMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-amber-500" />}
            </button>

            <div className="hidden sm:flex flex-col text-right font-mono text-[9px] leading-tight">
              <span className="text-amber-500 font-bold">보안 등급 LV.5</span>
              <span className={isWhiteNightAwakened ? 'text-red-500 font-bold animate-pulse' : 'text-neutral-500'}>
                {isWhiteNightAwakened ? '클리포트: 백야 강림' : '클리포트: 정상 유지'}
              </span>
            </div>

            {/* O-05-47 만지지마 강제 종료 버튼 (모바일에서는 숨김) */}
            <button
              onClick={handleDontTouchClick}
              className="hidden md:inline-flex relative group overflow-hidden border px-4 py-2 font-mono text-xs font-bold tracking-widest transition-all duration-300 active:scale-95 cursor-pointer border-red-600/80 bg-red-950/20 text-red-500 hover:bg-red-600 hover:text-black shadow-sharp-crimson"
            >
              <span className="relative z-10 flex items-center gap-2">
                <AlertTriangle className="w-3.5 h-3.5 animate-pulse" />
                <span>만지지마</span>
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* 히어로 섹션 */}
      <section className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 px-6 overflow-hidden border-b border-neutral-900">
        <InteractiveCanvas />

        <div className="max-w-7xl mx-auto w-full relative z-10 my-auto">
          {/* 시스템 상단 정보 티커 */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono tracking-widest text-neutral-500 uppercase mb-8">
            <span className="inline-flex items-center gap-2 text-amber-400">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
              도시 중앙 아카이브
            </span>
            <span>//</span>
            <span>영역 색인 : 26개 둥지 & 무법의 뒷골목 & 미지의 외곽</span>
            <span>//</span>
            <span className={isWhiteNightAwakened ? 'text-red-400 font-bold' : plagueClicks > 0 ? 'text-amber-400 font-bold' : 'text-neutral-400'}>
              {systemMessage}
            </span>
          </div>

          {/* 키네틱 타이포그래피 메인 헤드라인 */}
          <div className="space-y-0 leading-none select-none">
            <div className="overflow-hidden py-1">
              <h1 className="text-6xl sm:text-8xl md:text-9xl lg:text-[11rem] font-black uppercase tracking-tighter text-white font-cinzel leading-none">
                THE CITY
              </h1>
            </div>
            <div className="overflow-hidden py-1 flex items-baseline justify-between flex-wrap gap-4">
              <h2 className="kinetic-stroke text-5xl sm:text-7xl md:text-8xl lg:text-[9.5rem] font-black uppercase tracking-tighter font-cinzel leading-none cursor-pointer">
                도시 (都市)
              </h2>
              <div className="text-right max-w-md font-mono text-xs text-neutral-400 tracking-normal normal-case leading-relaxed pb-4">
                26개의 거대한 자치구로 분할된 초거대 디스토피아 메갈로폴리스.
                각 구역은 특이점을 소유한 26개의 거대 기업 <span className="text-amber-400 font-bold">날개(Wings)</span>가 통치하며,
                그 정점에는 도시의 절대 군주인 <span className="text-white font-bold">머리(The Head)</span>의 냉혹한 규율이 군림합니다.
              </div>
            </div>
          </div>

          {/* 실시간 도시 현황 매트릭스 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-8 border-t border-neutral-800/80 text-xs font-mono">
            <div className="p-4 bg-[#121212]/70 border border-neutral-900 relative">
              <div className="text-neutral-500 mb-1 text-[10px]">최대 위험 현상</div>
              <div className="text-white font-bold tracking-wider text-sm flex items-center gap-2">
                <span>뒤틀림 (Distortion)</span>
                <span className="px-1 py-0.5 bg-red-950 text-red-400 text-[9px] border border-red-800">활동 중</span>
              </div>
            </div>
            <div className="p-4 bg-[#121212]/70 border border-neutral-900 relative">
              <div className="text-neutral-500 mb-1 text-[10px]">최고 치안 집행 기구</div>
              <div className="text-white font-bold tracking-wider text-sm">조율자 & 발톱 (A/C사)</div>
            </div>
            <div className="p-4 bg-[#121212]/70 border border-neutral-900 relative">
              <div className="text-neutral-500 mb-1 text-[10px]">미지의 영역</div>
              <div className="text-white font-bold tracking-wider text-sm">외곽 · 도서관 · 검은숲 · 세밑강</div>
            </div>
            <div className="p-4 bg-[#121212]/70 border border-neutral-900 relative">
              <div className="text-amber-400 font-bold tracking-wider text-sm">현재 연대기 시대</div>
              <div className="text-neutral-300 font-mono text-xs mt-0.5">연기전쟁 종전 후 // 림버스 컴퍼니 시대</div>
            </div>
          </div>
        </div>

        {/* 스크롤 안내 */}
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between text-neutral-600 font-mono text-xs pt-8">
          <a href="#overview" className="flex items-center gap-2 hover:text-amber-400 transition-colors">
            <ChevronRight className="w-4 h-4 text-amber-500 animate-pulse" />
            <span>스크롤하여 도시 및 외곽 세계관 해독하기</span>
          </a>
          <span className="text-[10px] text-neutral-700">지연 속도 : 0.04MS // 암호화 해제됨</span>
        </div>
      </section>

      {/* 섹션 01: 개요 (둥지, 뒷골목, 외곽) 및 제1구 머리 */}
      <section id="overview" className="py-28 px-6 border-b border-neutral-900 relative">
        <div className="max-w-7xl mx-auto">
          {/* 섹션 마커 */}
          <div className="flex items-center gap-4 text-xs font-mono uppercase tracking-[0.3em] text-neutral-500 mb-4">
            <span className="text-amber-500 font-bold">// 제 01 구역</span>
            <span className="h-px w-12 bg-neutral-800" />
            <span>도시의 3대 영역 : 둥지, 뒷골목, 외곽</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold font-cinzel text-white mb-6 tracking-tight">
            도시와 장벽 너머 : 둥지, 뒷골목, 그리고 외곽
          </h2>
          <p className="text-neutral-400 text-sm max-w-3xl font-mono mb-12 leading-relaxed">
            도시는 문명의 최첨단이자 특권의 성채인 <span className="text-amber-400 font-bold">둥지</span>,
            무법과 폭력이 소용돌이치는 <span className="text-red-400 font-bold">뒷골목</span>,
            그리고 도시의 거대한 장벽 너머 인간의 법과 상식이 지워진 미지의 황무지 <span className="text-purple-400 font-bold">외곽</span>이라는 3개의 상이한 세계로 나뉩니다.
          </p>

          {/* 3대 영역 매트릭스 (둥지 vs 뒷골목 vs 외곽) */}
          <div className="grid md:grid-cols-3 gap-6 mb-20">
            {/* 1. 둥지 */}
            <div className="p-6 bg-[#121212] border border-neutral-800 relative group hover:border-amber-500/60 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-amber-500 font-bold mb-4">
                  <span>01 / 특권 계층의 낙원</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-amber-500/10 border border-amber-500/30">치안 보장</span>
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 border border-amber-500 flex items-center justify-center bg-amber-500/10 text-amber-500 shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold tracking-wide font-cinzel text-white">둥지 (The Nests)</h3>
                    <span className="text-xs font-mono text-neutral-400">날개의 직접 통치 구역</span>
                  </div>
                </div>
                <p className="text-neutral-400 text-xs leading-relaxed mb-4">
                  26개 날개가 각각 지배하는 자치구입니다. 최첨단 특이점과 호화로운 복지, 무제한적인 치료 기술을 누릴 수 있습니다. 그러나 시민권 유지를 위해선 날개에 대한 완전한 헌신이 요구되며, 기업 파산 시 즉각 뒷골목으로 추방됩니다.
                </p>
              </div>
              <ul className="space-y-1.5 font-mono text-[11px] text-neutral-400 border-t border-neutral-800/80 pt-3">
                <li className="flex items-center gap-1.5 text-amber-400"><span>+</span> HP 앰플 & 신체 복원의 불사 의료</li>
                <li className="flex items-center gap-1.5 text-amber-400"><span>+</span> 고등급 공인 해결사와 날개 사병 방어망</li>
                <li className="flex items-center gap-1.5 text-neutral-500"><span>—</span> 해고 또는 실직 시 뒷골목 즉각 추방</li>
              </ul>
            </div>

            {/* 2. 뒷골목 */}
            <div className="p-6 bg-[#121212] border border-neutral-800 relative group hover:border-red-500/60 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-red-500 font-bold mb-4">
                  <span>02 / 무법의 암흑가</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-red-950/40 border border-red-800/40">매일 밤 정화</span>
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 border border-red-500 flex items-center justify-center bg-red-500/10 text-red-500 shrink-0">
                    <Skull className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold tracking-wide font-cinzel text-white">뒷골목 (The Backstreets)</h3>
                    <span className="text-xs font-mono text-neutral-400">통제되지 않는 미로 슬럼</span>
                  </div>
                </div>
                <p className="text-neutral-400 text-xs leading-relaxed mb-4">
                  둥지 사이에 얽혀 있는 광활한 슬럼가입니다. 조직과 5대 손가락이 지배합니다. 매일 새벽 80분 동안 벌어지는 <strong className="text-white">뒷골목의 밤(새벽 3:16 ~ 4:36)</strong>에는 문을 열어두거나 밖에 나온 생명체를 청소부들이 모두 갈아 액화 정화합니다.
                </p>
              </div>
              <ul className="space-y-1.5 font-mono text-[11px] text-neutral-400 border-t border-neutral-800/80 pt-3">
                <li className="flex items-center gap-1.5 text-red-400"><span>!</span> 새벽 80분간 청소부들의 전면 액화 순찰</li>
                <li className="flex items-center gap-1.5 text-red-400"><span>!</span> 엄지, 검지, 중지, 약지, 소지 5대 손가락 군림</li>
                <li className="flex items-center gap-1.5 text-neutral-400"><span>+</span> 독창적인 공방 무기와 반체제 혁신 요람</li>
              </ul>
            </div>

            {/* 3. 외곽 (추가된 핵심 영역) */}
            <div className="p-6 bg-[#121212] border border-neutral-800 relative group hover:border-purple-500/60 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-purple-400 font-bold mb-4">
                  <span>03 / 미지와 재앙의 심연</span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-purple-950/40 border border-purple-800/40">머리의 법 부재</span>
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 border border-purple-500 flex items-center justify-center bg-purple-500/10 text-purple-400 shrink-0">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold tracking-wide font-cinzel text-white">외곽 (The Outskirts)</h3>
                    <span className="text-xs font-mono text-neutral-400">도시 장벽 너머 미지의 영역</span>
                  </div>
                </div>
                <p className="text-neutral-400 text-xs leading-relaxed mb-4">
                  도시의 거대한 외벽을 벗어난 끝없는 황무지입니다. 머리의 보호와 법률이 일체 배제되며, 인간으로 취급받지 못하는 추방자들과 고대 유적(Ruins), 설명 불가능한 괴수들이 서식합니다. 카르멘과 아인의 초기 연구실이 있었으며, 현재는 머리에 의해 추방된 &apos;도서관&apos; 역시 이곳에 자리하고 있습니다.
                </p>
              </div>
              <ul className="space-y-1.5 font-mono text-[11px] text-neutral-400 border-t border-neutral-800/80 pt-3">
                <li className="flex items-center gap-1.5 text-purple-400"><span>☠</span> 미지의 고대 유적과 초자연적 외곽 괴수</li>
                <li className="flex items-center gap-1.5 text-purple-400"><span>☠</span> 검은 숲, 세밑강(세상 가장 밑의 강) 등 근원적 영역</li>
                <li className="flex items-center gap-1.5 text-amber-400"><span>⚡</span> 머리에 의해 추방된 &apos;도서관&apos;과 은신 연구소 소재</li>
              </ul>
            </div>
          </div>

          {/* 외곽 심층 탐사 : 외곽 전역 / 세밑강 / 검은 숲 특별 섹션 */}
          <div className="mb-20 p-8 border border-neutral-800 bg-[#0d0d0f] relative overflow-hidden">
            <div className="flex items-center gap-3 mb-2">
              <span className="px-2 py-0.5 bg-purple-950/60 text-purple-400 font-mono text-[10px] uppercase font-bold border border-purple-800/50">
                EXTENDED ARCHIVE // THE UNKNOWN TERRITORY
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-white mb-3">
              외곽의 특수 지형과 추방지 : 도서관, 검은 숲, 세밑강
            </h3>
            <p className="text-xs font-mono text-neutral-400 mb-8 max-w-2xl leading-relaxed">
              머리의 칙령으로 인해 접근이 엄금된 외곽의 주요 수역·성역과 도시 밖으로 추방된 도서관에 관한 기록입니다. 카드를 클릭하면 기밀 조사 보고서를 열람할 수 있습니다.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* 1. 외곽 전역 카드 */}
              <div
                onClick={() => {
                  setSelectedOutskirtsRegion(OUTSKIRTS_SPECIAL_REGIONS[0]);
                  if (!audioMuted) playTone(360, 'sawtooth', 0.2, 0.15);
                }}
                className="p-6 bg-[#141416] border border-neutral-800 hover:border-red-500/80 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono mb-3 text-neutral-500">
                    <span>{OUTSKIRTS_SPECIAL_REGIONS[0].tag}</span>
                    <span className="font-bold text-red-400">위험도 X</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2 text-white group-hover:text-amber-400 transition-colors">
                    <Mountain className="w-5 h-5 text-neutral-400 group-hover:text-amber-400 shrink-0" />
                    <h4 className="text-base font-cinzel font-bold">외곽 전역과 고대 유적</h4>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed font-sans line-clamp-3 mb-4">
                    도시 장벽을 넘어선 무법지대. 과거 카르멘과 아인이 머리의 눈을 피해 첫 코기토 우물 연구실을 설립했던 곳이며, 고대 유적의 유물을 회수하려는 특색 해결사들조차 실종되는 심연입니다.
                  </p>
                </div>
                <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between font-mono text-[10px] text-amber-500">
                  <span>외곽 탐사 기록 열람</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* 2. 검은 숲 카드 */}
              <div
                onClick={() => {
                  setSelectedOutskirtsRegion(OUTSKIRTS_SPECIAL_REGIONS[1]);
                  if (!audioMuted) playTone(320, 'sawtooth', 0.25, 0.18);
                }}
                className="p-6 bg-[#141416] border border-neutral-800 hover:border-purple-500/80 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono mb-3 text-neutral-500">
                    <span>{OUTSKIRTS_SPECIAL_REGIONS[1].tag}</span>
                    <span className="font-bold text-purple-400">ALEPH 초월</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2 text-white group-hover:text-purple-400 transition-colors">
                    <Trees className="w-5 h-5 text-purple-400 shrink-0" />
                    <h4 className="text-base font-cinzel font-bold">검은 숲 (The Black Forest)</h4>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed font-sans line-clamp-3 mb-4">
                    숲을 지키려 했던 큰새, 징벌새, 심판새가 공포에 미쳐 하나로 융합되어 재앙의 &apos;종말새&apos;를 낳았던 전설의 숲. 인간의 죄책감과 환상체의 원형이 깃든 칠흑의 성역입니다.
                  </p>
                </div>
                <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between font-mono text-[10px] text-purple-400">
                  <span>세 마리 새와 숲의 기록</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* 3. 세밑강 카드 */}
              <div
                onClick={() => {
                  setSelectedOutskirtsRegion(OUTSKIRTS_SPECIAL_REGIONS[2]);
                  if (!audioMuted) playTone(400, 'sine', 0.2, 0.15);
                }}
                className="p-6 bg-[#141416] border border-neutral-800 hover:border-blue-500/80 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono mb-3 text-neutral-500">
                    <span>{OUTSKIRTS_SPECIAL_REGIONS[2].tag}</span>
                    <span className="font-bold text-blue-400">근원의 지맥</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2 text-white group-hover:text-blue-400 transition-colors">
                    <Waves className="w-5 h-5 text-blue-400 shrink-0" />
                    <h4 className="text-base font-cinzel font-bold">세밑강 (세상 가장 밑의 강)</h4>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed font-sans line-clamp-3 mb-4">
                    &apos;세상 가장 밑에 흐르는 강&apos;의 줄임말. 세계 최심부에서 인류의 모든 무의식·가능성·마음이 모여 흐르는 태고의 강이자, 코기토와 환상체·E.G.O·뒤틀림이 탄생하는 근원입니다.
                  </p>
                </div>
                <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between font-mono text-[10px] text-blue-400">
                  <span>태고의 근원 수역 열람</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* 4. 도서관 카드 */}
              <div
                onClick={() => {
                  setSelectedOutskirtsRegion(OUTSKIRTS_SPECIAL_REGIONS[3]);
                  if (!audioMuted) playTone(460, 'sine', 0.25, 0.16);
                }}
                className="p-6 bg-[#141416] border border-neutral-800 hover:border-amber-500/80 transition-all duration-300 cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono mb-3 text-neutral-500">
                    <span>{OUTSKIRTS_SPECIAL_REGIONS[3].tag}</span>
                    <span className="font-bold text-amber-400">불순물 등급</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2 text-white group-hover:text-amber-400 transition-colors">
                    <BookOpen className="w-5 h-5 text-amber-400 shrink-0" />
                    <h4 className="text-base font-cinzel font-bold">도서관 (The Library)</h4>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed font-sans line-clamp-3 mb-4">
                    인간의 마음을 품은 AI 앤젤라가 빛을 해방한 뒤 머리의 불순물로 규정되어 조율자 제나와 발톱 바랄에 의해 외곽으로 추방된 거대한 서고. 롤랑과 지정사서들이 이곳을 지키고 있습니다.
                  </p>
                </div>
                <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between font-mono text-[10px] text-amber-400">
                  <span>추방된 도서관 기록 열람</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </div>

          {/* 제1구 삼두정 : 머리, 눈, 발톱 */}
          <div className="mb-8">
            <h3 className="text-xs font-mono text-amber-500 uppercase tracking-widest mb-2">도시의 절대 군주</h3>
            <h4 className="text-2xl md:text-3xl font-cinzel font-bold text-white mb-8">제1구를 다스리는 세 개의 기관</h4>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* A사 머리 */}
            <div
              onClick={() => {
                setSelectedOrganKey('head');
                if (!audioMuted) playTone(480, 'sine', 0.2, 0.15);
              }}
              className="p-6 bg-[#1a1a1c] border border-neutral-800 relative hover:-translate-y-1 transition-transform cursor-pointer group hover:border-amber-500/80"
            >
              <div className="text-amber-500 font-mono text-xs mb-2">A사 // 제1구 지배자</div>
              <h4 className="text-2xl font-cinzel font-bold text-white mb-2 flex items-center justify-between">
                <span>머리 (THE HEAD)</span>
                <Crown className="w-5 h-5 text-amber-500 group-hover:scale-110 transition-transform" />
              </h4>
              <p className="text-neutral-400 text-xs leading-relaxed mb-4">
                도시의 최고 입법 기관. 도시의 금기, 세금, 그리고 인간의 정의를 절대적으로 결정합니다. 요정과 흑철 기둥을 다루는 조율자를 파견합니다.
              </p>
              <div className="font-mono text-[11px] text-amber-500 underline underline-offset-4 flex items-center gap-1">
                기밀 보고서 및 금기 열람 <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* B사 눈 */}
            <div
              onClick={() => {
                setSelectedOrganKey('eye');
                if (!audioMuted) playTone(480, 'sine', 0.2, 0.15);
              }}
              className="p-6 bg-[#1a1a1c] border border-neutral-800 relative hover:-translate-y-1 transition-transform cursor-pointer group hover:border-neutral-400"
            >
              <div className="text-neutral-400 font-mono text-xs mb-2">B사 // 전방위 감시국</div>
              <h4 className="text-2xl font-cinzel font-bold text-white mb-2 flex items-center justify-between">
                <span>눈 (THE EYE)</span>
                <Eye className="w-5 h-5 text-neutral-300 group-hover:scale-110 transition-transform" />
              </h4>
              <p className="text-neutral-400 text-xs leading-relaxed mb-4">
                도시 전체를 감시하는 정보망. 응시자(Beholders)를 배치하여 모든 골목의 카메라, 통신망, 날개의 특이점 특허 도용을 24시간 감시합니다.
              </p>
              <div className="font-mono text-[11px] text-neutral-300 underline underline-offset-4 flex items-center gap-1">
                감시 범위 및 관측망 열람 <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* C사 발톱 */}
            <div
              onClick={() => {
                setSelectedOrganKey('claw');
                if (!audioMuted) playTone(300, 'sawtooth', 0.2, 0.2);
              }}
              className="p-6 bg-[#1a1a1c] border border-neutral-800 relative hover:-translate-y-1 transition-transform cursor-pointer group hover:border-red-500/80"
            >
              <div className="text-red-500 font-mono text-xs mb-2">C사 // 무력 숙청 집행관</div>
              <h4 className="text-2xl font-cinzel font-bold text-white mb-2 flex items-center justify-between">
                <span>발톱 (THE CLAW)</span>
                <Swords className="w-5 h-5 text-red-500 group-hover:scale-110 transition-transform" />
              </h4>
              <p className="text-neutral-400 text-xs leading-relaxed mb-4">
                머리의 절대적 사형 집행인. 사이보그 및 생체 개조를 거쳤으며, W·R·K사의 특이점 혈청을 몸에 직접 투여해 순식간에 표적을 멸절시킵니다.
              </p>
              <div className="font-mono text-[11px] text-red-500 underline underline-offset-4 flex items-center gap-1">
                처형 코드 및 혈청 분석 열람 <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>

          {/* 도시의 금기 (머리의 절대 법률 · 무기/의체 규제 · 둥지/뒷골목 규약) */}
          <div className="mt-20 p-6 sm:p-8 bg-[#0c0c0e] border border-neutral-800 relative">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 pb-6 border-b border-neutral-800/80">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-red-500 uppercase tracking-widest mb-2">
                  <Ban className="w-4 h-4" />
                  <span>THE HEAD &amp; THE CITY // ABSOLUTE TABOOS</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-white">
                  도시의 금기 (都市의 禁忌)
                </h3>
                <p className="text-xs font-mono text-neutral-400 mt-2 max-w-2xl leading-relaxed">
                  머리(A사)가 도시 전역에 강제하는 절대 법칙부터 총기·의체·세금 규제, 그리고 각 둥지와 뒷골목에 적용되는 규약입니다.
                  머리의 금기를 어기는 순간 예외 없이 <span className="text-red-400 font-bold">불순물</span>로 지정되어 발톱과 조율자의 숙청 대상이 됩니다.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 text-xs font-mono shrink-0">
                {(
                  [
                    { key: 'all', label: `전체 (${CITY_TABOOS_DATA.length})` },
                    { key: 'head', label: '머리의 절대 금기' },
                    { key: 'regulation', label: '무기·의체·경제' },
                    { key: 'district', label: '둥지·뒷골목 규약' }
                  ] as const
                ).map(tab => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => {
                      setActiveTabooTab(tab.key);
                      if (!audioMuted) playTone(440, 'sine', 0.14, 0.1);
                    }}
                    className={`px-3 py-1.5 border transition-all cursor-pointer font-bold ${
                      activeTabooTab === tab.key
                        ? 'border-red-500 bg-red-600 text-black'
                        : 'border-neutral-800 bg-[#121212] text-neutral-300 hover:border-neutral-600'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {CITY_TABOOS_DATA.filter(
                item => activeTabooTab === 'all' || item.category === activeTabooTab
              ).map(taboo => (
                <div
                  key={taboo.id}
                  className="p-5 bg-[#121214] border border-neutral-800 hover:border-red-500/60 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[10px] font-mono mb-2">
                      <span className="text-neutral-500">{taboo.code}</span>
                      <span className="px-2 py-0.5 border border-neutral-700 bg-black/60 text-neutral-300">
                        {taboo.categoryLabel}
                      </span>
                    </div>
                    <h4 className="text-base font-cinzel font-bold text-white mb-2 leading-snug">
                      {taboo.title}
                    </h4>
                    <p className="text-xs text-neutral-300 leading-relaxed mb-3">
                      {taboo.summary}
                    </p>
                    <p className="text-[11px] text-neutral-400 font-mono leading-relaxed bg-black/60 border border-neutral-800/80 p-3 mb-3">
                      {taboo.details}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between font-mono text-[11px]">
                    <span className="text-neutral-500">위반 시 처분</span>
                    <span className={`font-bold ${taboo.penaltyColor}`}>{taboo.penalty}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 섹션 02: 날개와 세력들 */}
      <section id="wings" className="py-28 px-6 border-b border-neutral-900 bg-[#121212]/30">
        <div className="max-w-7xl mx-auto">
          {/* 마커 */}
          <div className="flex items-center gap-4 text-xs font-mono uppercase tracking-[0.3em] text-neutral-500 mb-4">
            <span className="text-amber-500 font-bold">// 제 02 구역</span>
            <span className="h-px w-12 bg-neutral-800" />
            <span>26개 날개, 다섯 손가락, 해결사 협회</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl sm:text-5xl font-bold font-cinzel text-white tracking-tight">
                특이점과 지배 파벌
              </h2>
              <p className="text-neutral-400 text-sm mt-2 max-w-xl font-mono">
                도시의 정점인 날개(메가코프), 뒷골목을 지배하는 다섯 손가락, 공인 무력 단체인 해결사 협회를 탐색하세요. 카드를 클릭하면 상세한 기밀 파일을 확인할 수 있습니다.
              </p>
            </div>

            {/* 필터 탭 */}
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <button
                onClick={() => {
                  setActiveFactionTab('wings');
                  if (!audioMuted) playTone(500, 'sine', 0.15, 0.1);
                }}
                className={`px-4 py-2 uppercase transition-all cursor-pointer font-bold ${
                  activeFactionTab === 'wings'
                    ? 'border border-amber-500 bg-amber-500 text-black shadow-sharp-gold'
                    : 'border border-neutral-800 bg-[#121212] text-neutral-300 hover:border-neutral-500'
                }`}
              >
                날개 (WINGS) · {FACTIONS_DATA.filter(f => f.category === 'wings').length}
              </button>
              <button
                onClick={() => {
                  setActiveFactionTab('fingers');
                  if (!audioMuted) playTone(500, 'sine', 0.15, 0.1);
                }}
                className={`px-4 py-2 uppercase transition-all cursor-pointer font-bold ${
                  activeFactionTab === 'fingers'
                    ? 'border border-amber-500 bg-amber-500 text-black shadow-sharp-gold'
                    : 'border border-neutral-800 bg-[#121212] text-neutral-300 hover:border-neutral-500'
                }`}
              >
                다섯 손가락 (5 FINGERS) · {FACTIONS_DATA.filter(f => f.category === 'fingers').length}
              </button>
              <button
                onClick={() => {
                  setActiveFactionTab('associations');
                  if (!audioMuted) playTone(500, 'sine', 0.15, 0.1);
                }}
                className={`px-4 py-2 uppercase transition-all cursor-pointer font-bold ${
                  activeFactionTab === 'associations'
                    ? 'border border-amber-500 bg-amber-500 text-black shadow-sharp-gold'
                    : 'border border-neutral-800 bg-[#121212] text-neutral-300 hover:border-neutral-500'
                }`}
              >
                해결사 협회 (ASSOCIATIONS) · {FACTIONS_DATA.filter(f => f.category === 'associations').length}
              </button>
            </div>
          </div>

          {/* 파벌 카드 그리드 */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FACTIONS_DATA.filter(f => f.category === activeFactionTab).map(f => (
              <div
                key={f.id}
                onClick={() => {
                  setSelectedFaction(f);
                  if (!audioMuted) playTone(450, 'sine', 0.2, 0.12);
                }}
                className="p-6 bg-[#121212] border border-neutral-800 hover:border-amber-500/70 transition-all duration-300 flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-mono mb-2 text-neutral-500">
                    <span>{f.tag}</span>
                    <span className={`font-bold ${f.threatColor}`}>{f.threat}</span>
                  </div>
                  <h4 className="text-lg font-cinzel font-bold text-white group-hover:text-amber-400 transition-colors mb-2">
                    {f.title}
                  </h4>
                  <div className="text-xs font-mono text-amber-500/90 mb-3">
                    <span className="text-neutral-500">
                      {f.category === 'wings' ? '보유 특이점 :' : '특징 :'}
                    </span>{' '}
                    {f.singularity}
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed font-sans line-clamp-3">
                    {f.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-neutral-900 flex items-center justify-between font-mono text-[10px] text-neutral-500">
                  <span>기밀 보고서 상세 열람</span>
                  <ChevronRight className="w-3.5 h-3.5 text-amber-500 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>

          {/* 도시의 위험 등급 표 (하나협회 & 머리 기준) */}
          <div className="mt-20 p-6 sm:p-8 bg-[#0c0c0e] border border-neutral-800 relative">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-neutral-800/80">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-amber-500 uppercase tracking-widest mb-2">
                  <ShieldAlert className="w-4 h-4" />
                  <span>HANA ASSOCIATION &amp; THE HEAD // URBAN THREAT CLASSIFICATION</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-white">
                  도시 위험 등급 표 (도시 재해 분류 체계)
                </h3>
                <p className="text-xs font-mono text-neutral-400 mt-2 max-w-3xl leading-relaxed">
                  하나협회가 도시 내에 발생하는 위협의 규모와 해결 보수를 기준으로 매기는 6단계 재해 등급과, 머리(A사)가 금기 위반자에게 직접 선고하는 &apos;불순물&apos; 등급 체계입니다.
                </p>
              </div>
              <div className="font-mono text-[11px] text-neutral-400 bg-black/70 border border-neutral-800 px-4 py-2.5 shrink-0">
                <div>판정 기관 : <span className="text-amber-400 font-bold">하나협회 (02~06)</span> / <span className="text-red-400 font-bold">머리 (07)</span></div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse font-mono text-xs">
                <thead>
                  <tr className="border-b border-neutral-800 text-neutral-500 uppercase text-[11px] bg-black/50">
                    <th className="py-3 px-4 whitespace-nowrap">단계</th>
                    <th className="py-3 px-4 whitespace-nowrap">재해 등급</th>
                    <th className="py-3 px-4 whitespace-nowrap">지정 주체</th>
                    <th className="py-3 px-4 whitespace-nowrap">권장 대응 전력</th>
                    <th className="py-3 px-4 min-w-[260px]">위협 규모 및 특징</th>
                    <th className="py-3 px-4 min-w-[200px]">대표 사례</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-900">
                  {URBAN_THREAT_LEVELS.map(level => (
                    <tr key={level.tier} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-4 px-4 text-neutral-500 font-bold whitespace-nowrap">
                        LV.{level.tier}
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap">
                        <div className={`inline-flex flex-col px-2.5 py-1 border ${level.badgeClass}`}>
                          <span className="font-bold text-xs">{level.koreanName}</span>
                          <span className="text-[10px] opacity-80">{level.englishName}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-neutral-300 whitespace-nowrap">
                        {level.issuer}
                      </td>
                      <td className={`py-4 px-4 font-bold whitespace-nowrap ${level.accentText}`}>
                        {level.fixerScale}
                      </td>
                      <td className="py-4 px-4 text-neutral-300 font-sans leading-relaxed">
                        {level.description}
                      </td>
                      <td className="py-4 px-4 text-neutral-400 leading-relaxed">
                        {level.examples}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] text-neutral-500">
              <span>* 환상체 등급(ZAYIN~ALEPH)과 별개의 도시 내 외부 위협 지표이며, 최상위 &apos;도시의 별&apos;은 ALEPH급 재앙에 비견됩니다.</span>
              <span className="text-amber-500/80">기준 : 라이브러리 오브 루이나 &amp; 림버스 컴퍼니 공식 설정</span>
            </div>
          </div>
        </div>
      </section>

      {/* 섹션 03: 환상체 도감 및 E.G.O */}
      <section id="codex" className="py-28 px-6 border-b border-neutral-900 relative">
        <div className="max-w-7xl mx-auto">
          {/* 마커 */}
          <div className="flex items-center gap-4 text-xs font-mono uppercase tracking-[0.3em] text-red-500 mb-4">
            <span className="text-red-500 font-bold">// 제 03 구역</span>
            <span className="h-px w-12 bg-neutral-800" />
            <span>코기토 현상학 // 환상체와 E.G.O</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <h2 className="text-3xl sm:text-5xl font-bold font-cinzel text-white tracking-tight">
                환상체 위험 도감 (HAZARD CODEX)
              </h2>
              <p className="text-neutral-400 text-sm mt-2 font-mono">
                인간의 무의식 심연에서 추출되어 로보토미 코퍼레이션 클리포트 규준에 따라 분류된 위험 환상체 기록입니다.
              </p>
            </div>

            {/* 위험 등급 선택 버튼 */}
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              {(['ALL', 'ZAYIN', 'TETH', 'HE', 'WAW', 'ALEPH'] as const).map(risk => {
                const count =
                  risk === 'ALL'
                    ? codexAbnormalities.length
                    : codexAbnormalities.filter(item => item.risk === risk).length;
                return (
                  <button
                    key={risk}
                    onClick={() => {
                      setActiveHazardRisk(risk);
                      if (!audioMuted) playTone(420, 'sine', 0.15, 0.1);
                    }}
                    className={`px-3 py-1.5 border transition-all cursor-pointer font-bold ${
                      activeHazardRisk === risk
                        ? risk === 'ALEPH'
                          ? 'border-red-600 bg-red-600 text-black shadow-sharp-crimson'
                          : 'border-white bg-white text-black'
                        : risk === 'ZAYIN'
                        ? 'border-emerald-900 text-emerald-400 hover:bg-emerald-950/40'
                        : risk === 'TETH'
                        ? 'border-blue-900 text-blue-400 hover:bg-blue-950/40'
                        : risk === 'HE'
                        ? 'border-yellow-900 text-yellow-400 hover:bg-yellow-950/40'
                        : risk === 'WAW'
                        ? 'border-purple-900 text-purple-400 hover:bg-purple-950/40'
                        : risk === 'ALEPH'
                        ? 'border-red-800 text-red-400 hover:bg-red-950/60'
                        : 'border-neutral-700 bg-neutral-900 text-neutral-300'
                    }`}
                  >
                    {risk === 'ALL' ? `전체 보기 (${count})` : `[${risk}] ${count}`}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 환상체 빠른 검색 필터 */}
          <div className="mb-8 flex items-center gap-3 bg-[#121212] border border-neutral-800 px-4 py-2.5 max-w-md">
            <Search className="w-4 h-4 text-neutral-500" />
            <input
              type="text"
              placeholder="환상체 명칭, ID, 대사 검색 (예: 마탄의 사수, 역병 의사, O-06-20)..."
              value={hazardSearchQuery}
              onChange={e => setHazardSearchQuery(e.target.value)}
              className="bg-transparent border-none text-xs font-mono text-white placeholder-neutral-500 focus:outline-none w-full"
            />
            {hazardSearchQuery && (
              <button onClick={() => setHazardSearchQuery('')} className="text-neutral-500 hover:text-white text-xs font-mono cursor-pointer">
                지우기
              </button>
            )}
          </div>

          {/* 환상체 카드 그리드 */}
          {filteredAbnormalities.length === 0 ? (
            <div className="p-12 border border-neutral-800 bg-[#121212] text-center font-mono text-xs text-neutral-400">
              검색 조건과 일치하는 환상체 기록이 없습니다.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAbnormalities.map(a => {
                const isPlagueDoctor = a.id === 'O-01-45';
                const isAwakenedWhiteNight = a.id === 'T-03-46';
                const isDontTouchMe = a.id === 'O-05-47';

                return (
                  <div
                    key={a.id}
                    onClick={() => {
                      if (isDontTouchMe) {
                        handleDontTouchClick();
                      } else if (isPlagueDoctor) {
                        handlePlagueBlessing(true);
                      } else {
                        setSelectedAbnormality(a);
                        if (!audioMuted) playTone(350, 'sawtooth', 0.2, 0.15);
                      }
                    }}
                    className={`p-6 bg-[#121212] border transition-all duration-300 flex flex-col justify-between relative group cursor-pointer ${
                      isPlagueDoctor && plagueClicks >= 8
                        ? 'border-red-700/80 hover:border-red-500 shadow-[0_0_25px_rgba(220,38,38,0.2)]'
                        : isAwakenedWhiteNight
                        ? 'border-red-600/80 hover:border-red-400 shadow-[0_0_30px_rgba(220,38,38,0.25)]'
                        : 'border-neutral-800 hover:border-neutral-600'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-mono text-xs text-neutral-500">식별 코드 : {a.id}</span>
                        <span className={`font-mono text-xs font-bold px-2 py-0.5 border ${a.riskClass} ${a.badgeBg}`}>
                          {a.risk}
                        </span>
                      </div>
                      <h4 className="text-lg font-cinzel font-bold text-white mb-1 leading-snug group-hover:text-amber-400 transition-colors">
                        {a.koreanName}
                      </h4>
                      <div className="text-[11px] font-mono text-neutral-500 mb-3">{a.name}</div>
                      <p className="font-mono text-xs italic text-neutral-400 mb-4 border-l-2 border-neutral-700 pl-3">
                        {a.quote}
                      </p>
                      <p className="text-xs text-neutral-400 leading-relaxed mb-4">
                        {a.desc}
                      </p>

                      {isPlagueDoctor && (
                        <div className="mb-4 p-3 bg-black/70 border border-neutral-800 font-mono text-[11px]">
                          <div className="flex items-center justify-between mb-2">
                            <span className={plagueClicks >= 8 ? 'text-red-400 font-bold' : 'text-emerald-400 font-bold'}>
                              카드를 클릭하여 세례 받기 ({plagueClicks} / 12)
                            </span>
                            <button
                              type="button"
                              onClick={e => {
                                e.stopPropagation();
                                setSelectedAbnormality(a);
                                if (!audioMuted) playTone(350, 'sine', 0.2, 0.14);
                              }}
                              className="text-neutral-400 hover:text-amber-400 underline underline-offset-2 cursor-pointer"
                            >
                              기록 열람
                            </button>
                          </div>
                          <div className="grid grid-cols-12 gap-1">
                            {Array.from({ length: 12 }).map((_, idx) => (
                              <span
                                key={idx}
                                className={`h-1.5 transition-colors ${
                                  idx < plagueClicks
                                    ? plagueClicks >= 9
                                      ? 'bg-red-500'
                                      : 'bg-amber-400'
                                    : 'bg-neutral-800'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      )}

                      {isDontTouchMe && (
                        <div className="mb-4 p-3 bg-red-950/20 border border-red-900/60 font-mono text-[11px] flex items-center justify-between gap-2">
                          <span className="text-red-400 font-bold">경고 : 클릭 시 페이지 강제 종료</span>
                          <button
                            type="button"
                            onClick={e => {
                              e.stopPropagation();
                              setSelectedAbnormality(a);
                              if (!audioMuted) playTone(350, 'sine', 0.2, 0.14);
                            }}
                            className="text-neutral-400 hover:text-amber-400 underline underline-offset-2 cursor-pointer shrink-0"
                          >
                            기록만 열람
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="border-t border-neutral-900 pt-4 font-mono text-[11px] space-y-1.5 text-neutral-400 bg-black/40 p-3">
                      <div className="text-amber-400">
                        <strong className="text-neutral-500">추출 E.G.O :</strong> {a.ego}
                      </div>
                      <div className="text-neutral-500">
                        <strong className="text-neutral-400">특이 사항 :</strong> {a.note}
                      </div>
                      {isAwakenedWhiteNight && (
                        <div className="pt-2 flex justify-end">
                          <button
                            type="button"
                            onClick={e => {
                              e.stopPropagation();
                              handleResetPlagueDoctor();
                            }}
                            className="inline-flex items-center gap-1.5 text-[10px] text-neutral-400 hover:text-amber-400 border border-neutral-800 px-2 py-1 bg-black/60 cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            역병 의사(O-01-45)로 되돌리기
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* 뒤틀림 현상 특별 브리핑 배너 */}
          <div className="mt-16 p-8 bg-gradient-to-r from-red-950/30 via-[#121212] to-black border-l-4 border-red-600">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <span className="px-2 py-0.5 bg-red-600/20 text-red-500 font-mono text-[10px] uppercase font-bold border border-red-600/40">
                  로보토미 붕괴 이후 발생 사건
                </span>
                <h3 className="text-2xl font-cinzel font-bold text-white mt-2">뒤틀림 현상 (The Distortion Phenomenon)</h3>
                <p className="text-neutral-400 text-sm max-w-2xl mt-1 leading-relaxed">
                  빛의 방출과 이후 일어난 &apos;백야와 흑주&apos; 이후, 도시 사람들은 극심한 정신적 고통과 스트레스에 직면할 때 카르멘(Carmen)의 목소리를 듣게 됩니다.
                  자신의 신념을 굳건히 관철하면 강력한 개인 무구인 <strong className="text-amber-400 font-mono">E.G.O(자아)</strong>를 각성하지만, 절망에 굴복할 경우 기괴한 괴물인 <strong className="text-red-500 font-mono">뒤틀림(Distortion)</strong>으로 변이합니다.
                </p>
              </div>
              <div className="font-mono text-xs text-neutral-400 border border-neutral-800 p-4 bg-black/60 shrink-0">
                <div className="text-neutral-500">전문 탐정 수사팀 :</div>
                <div className="text-white font-bold">모제스 & 에즈라 // 베스파</div>
                <div className="text-amber-400 mt-1">참조 기록 : [뒤틀림 탐정]</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 섹션 04: 연대기 및 입문 로드맵 */}
      <section id="roadmap" className="py-28 px-6 border-b border-neutral-900 bg-[#121212]/20">
        <div className="max-w-7xl mx-auto">
          {/* 마커 */}
          <div className="flex items-center gap-4 text-xs font-mono uppercase tracking-[0.3em] text-amber-500 mb-4">
            <span className="text-amber-500 font-bold">// 제 04 구역</span>
            <span className="h-px w-12 bg-neutral-800" />
            <span>프로젝트 문 연대기</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold font-cinzel text-white mb-4 tracking-tight">
            프로젝트 문의 세계관 연대기
          </h2>
          <p className="text-neutral-400 text-sm max-w-2xl font-mono mb-16">
            시리즈 작품들이 어떤 시간선과 테마를 따라 이어지는지 확인하세요. 도시 세계관에 새로 발을 들이는 방랑자들을 위한 맞춤형 입문 가이드입니다.
          </p>

          {/* 타임라인 카드 */}
          <div className="relative border-l border-neutral-800 ml-4 md:ml-32 space-y-16">
            {/* 1단계: 로보토미 코퍼레이션 */}
            <div className="relative pl-8 md:pl-12 group">
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 bg-[#0a0a0a] border-2 border-amber-500 rounded-full group-hover:scale-125 transition-transform" />
              <div className="font-mono text-xs text-amber-500 mb-1">발매 : 2018년 // 페이즈 01</div>
              <h3 className="text-2xl md:text-3xl font-cinzel font-bold text-white mb-2 flex items-center gap-3">
                로보토미 코퍼레이션 (Lobotomy Corp)
                <span className="text-xs font-mono px-2 py-0.5 bg-neutral-800 text-neutral-300 font-normal">괴물 격리 시뮬레이션</span>
              </h3>
              <p className="text-neutral-400 text-sm max-w-3xl leading-relaxed mb-4">
                지하 격리 벙커의 관리자 X가 되어 환상체들을 관리하고, 에너지(엔케팔린)를 생산하며 시설의 파멸적인 폭주를 막아내야 합니다. 아인과 인공지능 앤젤라가 수없이 반복해 온 거대한 윤회와 &apos;빛의 씨앗&apos; 프로젝트의 시발점을 밝혀냅니다.
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-mono text-neutral-500">
                <div>체감 난이도 : <span className="text-red-400 font-bold">극악 (로그라이크 고통)</span></div>
                <div>서사적 의의 : <span className="text-amber-400 font-bold">빛의 발아 및 세계관의 기원</span></div>
                <div>핵심 키워드 : <span className="text-white">세피라와 코기토의 우물</span></div>
              </div>
            </div>

            {/* 2단계: 라이브러리 오브 루이나 */}
            <div className="relative pl-8 md:pl-12 group">
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 bg-[#0a0a0a] border-2 border-amber-500 rounded-full group-hover:scale-125 transition-transform" />
              <div className="font-mono text-xs text-amber-500 mb-1">발매 : 2021년 // 페이즈 02</div>
              <h3 className="text-2xl md:text-3xl font-cinzel font-bold text-white mb-2 flex items-center gap-3">
                라이브러리 오브 루이나 (Library of Ruina)
                <span className="text-xs font-mono px-2 py-0.5 bg-neutral-800 text-neutral-300 font-normal">도서관 카드 배틀 시뮬레이션</span>
              </h3>
              <p className="text-neutral-400 text-sm max-w-3xl leading-relaxed mb-4">
                무너진 로보토미 본사의 잔해 위에 세워진 신비로운 도서관. 밑바닥 9등급 해결사 롤랑이 관장 앤젤라의 도서관에 떨어집니다. 도시 전역의 손님들을 초대하여 주사위 합 대결을 펼치고, 그들을 책으로 만들어 단 하나의 완전한 &apos;단 한 권의 총류의 책&apos;을 완성해야 합니다.
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-mono text-neutral-500">
                <div>체감 난이도 : <span className="text-yellow-400 font-bold">심도 깊은 덱빌딩 전략</span></div>
                <div>서사적 의의 : <span className="text-amber-400 font-bold">도시 전역의 계급과 비극 조명</span></div>
                <div>핵심 키워드 : <span className="text-white">감정 코인, 합(Clash), 책장</span></div>
              </div>
            </div>

            {/* 3단계: 림버스 컴퍼니 */}
            <div className="relative pl-8 md:pl-12 group">
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 bg-[#0a0a0a] border-2 border-red-500 rounded-full group-hover:scale-125 transition-transform" />
              <div className="font-mono text-xs text-red-500 mb-1">발매 : 2023년 ~ 현재 라이브 // 페이즈 03</div>
              <h3 className="text-2xl md:text-3xl font-cinzel font-bold text-white mb-2 flex items-center gap-3">
                림버스 컴퍼니 (Limbus Company)
                <span className="text-xs font-mono px-2 py-0.5 bg-red-950 text-red-300 font-normal">스토리 턴제 RPG</span>
              </h3>
              <p className="text-neutral-400 text-sm max-w-3xl leading-relaxed mb-4">
                시체와 고기를 엔진 연료로 삼아 달리는 기이한 버스 &apos;메피스토펠레스&apos;. 기억을 잃고 머리가 시계로 변한 관리자 단테가 되어, 각자의 죄악을 짊어진 12명의 수감자들을 이끌고 파괴된 로보토미 지부들의 심층부에서 신비한 &apos;황금가지&apos;를 회수해야 합니다.
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-mono text-neutral-500">
                <div>체감 난이도 : <span className="text-emerald-400 font-bold">입문 친화적 ~ 고난도 기믹</span></div>
                <div>서사적 의의 : <span className="text-amber-400 font-bold">26개 자치구와 수감자들의 과거</span></div>
                <div>핵심 키워드 : <span className="text-white">평행세계 거울 인격 & 황금가지</span></div>
              </div>
            </div>
          </div>

          {/* 맞춤형 시작점 추천 엔진 */}
          <div className="mt-20 p-8 border border-neutral-800 bg-[#121212] rounded-none">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 pb-6 border-b border-neutral-800">
              <div>
                <span className="font-mono text-xs text-amber-500 uppercase tracking-widest">[입문 진로 탐색기]</span>
                <h4 className="text-2xl font-cinzel font-bold text-white mt-1">어떤 작품으로 시작해야 할까요?</h4>
              </div>
              <div className="text-xs font-mono text-neutral-400">
                원하는 입문 루트를 클릭하면 스팀 상점 페이지로 이동합니다 :
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-6">
              <a
                href="https://store.steampowered.com/app/1973530/Limbus_Company/"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setActiveStarterTarget('limbus')}
                onClick={() => {
                  setActiveStarterTarget('limbus');
                  if (!audioMuted) playTone(520, 'sine', 0.2, 0.15);
                }}
                className={`flex flex-col justify-between text-left p-6 border transition-all cursor-pointer group ${
                  activeStarterTarget === 'limbus'
                    ? 'border-amber-500 bg-amber-500/10 shadow-sharp-gold'
                    : 'border-neutral-800 bg-[#0a0a0a] hover:border-amber-500/50'
                }`}
              >
                <div>
                  <div className="text-xs font-mono text-neutral-500 mb-2">추천 루트 A</div>
                  <h5 className="text-lg font-bold font-cinzel text-white group-hover:text-amber-400">
                    &quot;스토리 중심 &amp; 부드러운 입문을 원해요&quot;
                  </h5>
                  <p className="text-xs text-neutral-400 mt-2 font-mono leading-relaxed">
                    <span className="text-white font-bold">림버스 컴퍼니</span>를 추천합니다. 기본 플레이 무료, 풀 한국어 최고급 성우 더빙, 챕터별 에피소드 진행으로 도시의 문화와 분위기에 가장 빠르게 몰입할 수 있습니다.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-neutral-800/80 flex items-center justify-between font-mono text-[11px] text-amber-400">
                  <span>STEAM 상점 페이지 바로가기</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </a>

              <a
                href="https://store.steampowered.com/app/1256670/Library_Of_Ruina/"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setActiveStarterTarget('ruina')}
                onClick={() => {
                  setActiveStarterTarget('ruina');
                  if (!audioMuted) playTone(520, 'sine', 0.2, 0.15);
                }}
                className={`flex flex-col justify-between text-left p-6 border transition-all cursor-pointer group ${
                  activeStarterTarget === 'ruina'
                    ? 'border-amber-500 bg-amber-500/10 shadow-sharp-gold'
                    : 'border-neutral-800 bg-[#0a0a0a] hover:border-amber-500/50'
                }`}
              >
                <div>
                  <div className="text-xs font-mono text-neutral-500 mb-2">추천 루트 B</div>
                  <h5 className="text-lg font-bold font-cinzel text-white group-hover:text-amber-400">
                    &quot;심오한 전술 덱빌딩과 서사를 즐겨요&quot;
                  </h5>
                  <p className="text-xs text-neutral-400 mt-2 font-mono leading-relaxed">
                    <span className="text-white font-bold">라이브러리 오브 루이나</span>를 추천합니다. 전설적인 Mili의 보컬 OST, 치밀한 주사위 합 전투, 해결사들의 가슴 아픈 군상극이 완벽하게 결합된 완성형 패키지 명작입니다.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-neutral-800/80 flex items-center justify-between font-mono text-[11px] text-amber-400">
                  <span>STEAM 상점 페이지 바로가기</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </a>

              <a
                href="https://store.steampowered.com/app/568220/Lobotomy_Corporation__Monster_Management_Simulation/"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setActiveStarterTarget('lobotomy')}
                onClick={() => {
                  setActiveStarterTarget('lobotomy');
                  if (!audioMuted) playTone(520, 'sine', 0.2, 0.15);
                }}
                className={`flex flex-col justify-between text-left p-6 border transition-all cursor-pointer group ${
                  activeStarterTarget === 'lobotomy'
                    ? 'border-amber-500 bg-amber-500/10 shadow-sharp-gold'
                    : 'border-neutral-800 bg-[#0a0a0a] hover:border-amber-500/50'
                }`}
              >
                <div>
                  <div className="text-xs font-mono text-neutral-500 mb-2">추천 루트 C</div>
                  <h5 className="text-lg font-bold font-cinzel text-white group-hover:text-amber-400">
                    &quot;근본 세계관부터 고통 속에 깨우치고 싶어요&quot;
                  </h5>
                  <p className="text-xs text-neutral-400 mt-2 font-mono leading-relaxed">
                    <span className="text-white font-bold">로보토미 코퍼레이션</span>을 추천합니다. SCP 재단에서 영감을 받은 원초적 공포와 괴물 관리, 수없는 재시작과 리셋 속에서 밝혀지는 아인의 장대한 서사를 직접 체감하세요.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-neutral-800/80 flex items-center justify-between font-mono text-[11px] text-amber-400">
                  <span>STEAM 상점 페이지 바로가기</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 푸터 */}
      <footer className="py-16 px-6 bg-[#0a0a0a] text-neutral-500 font-mono text-xs border-t border-neutral-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 text-white font-bold tracking-widest text-sm mb-2">
              <span className="w-2.5 h-2.5 bg-amber-500" />
              프로젝트 문 세계관 아카이브 (PROJECT MOON CODEX)
            </div>
            <p className="text-neutral-500 max-w-lg text-[11px] leading-relaxed">
              본 웹 애플리케이션은 프로젝트 문(Project Moon)의 게임 작품(로보토미 코퍼레이션, 라이브러리 오브 루이나, 림버스 컴퍼니)의 방대한 세계관(둥지, 뒷골목, 외곽, 도서관, 검은 숲, 세밑강)을 정리한 팬 헌정 인터랙티브 아카이브입니다.
            </p>
          </div>

          <div className="flex flex-col md:items-end gap-2">
            <div className="text-neutral-400 font-bold uppercase tracking-wider text-[11px]">
              시스템 무결성 상태 : 100% // 26개 구역 및 외곽 감시 중
            </div>
            <div className="flex items-center gap-4 text-neutral-600">
              <span>A사 중앙 감시관 711호</span>
              <span>•</span>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="hover:text-amber-400 cursor-pointer"
              >
                최상단으로 복귀
              </button>
              <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-neutral-900 text-center text-[11px] text-neutral-500 leading-relaxed">
          본 사이트는 Project Moon의 비공식 팬메이드 웹사이트이며, 사용된 모든 설정과 용어의 저작권은 Project Moon에 있습니다.
        </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-neutral-900 text-center text-[11px] text-neutral-500 leading-relaxed">
          본 사이트는 Project Moon의 비공식 팬메이드 웹사이트이며, 사용된 모든 설정과 용어의 저작권은 Project Moon에 있습니다.
        </div>
      </footer>

      {/* 모달 1 : 머리, 눈, 발톱 기밀 파일 */}
      {selectedOrganKey && (
        <div
          onClick={() => setSelectedOrganKey(null)}
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-[9995] flex items-center justify-center p-3 sm:p-4"
        >
          <div
            onClick={e => e.stopPropagation()}
            className="bg-[#121212] border border-neutral-700 max-w-2xl w-full max-h-[85dvh] sm:max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 px-5 sm:px-8 py-4 border-b border-neutral-800 bg-[#141416] shrink-0">
              <div className="font-mono text-[11px] sm:text-xs text-amber-500 uppercase truncate">
                기밀 보고서 // {TRIUMVIRATE_DATA[selectedOrganKey].corp}
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrganKey(null)}
                className="text-neutral-300 hover:text-white font-mono cursor-pointer flex items-center gap-1 text-xs border border-neutral-700 hover:border-neutral-500 px-2.5 py-1 bg-black/60 shrink-0"
              >
                <span>닫기</span> <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 sm:p-8 overflow-y-auto flex-1">
              <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-white mb-1">
                {TRIUMVIRATE_DATA[selectedOrganKey].koreanName}
              </h3>
              <h4 className="text-xs font-mono text-neutral-400 mb-5">
                {TRIUMVIRATE_DATA[selectedOrganKey].role}
              </h4>

              <p className="text-sm text-neutral-300 mb-6 leading-relaxed">
                {TRIUMVIRATE_DATA[selectedOrganKey].summary}
              </p>

              <div className="font-mono text-xs bg-black p-4 border border-neutral-800 space-y-2 mb-4">
                <div className="text-amber-500 font-bold">
                  {selectedOrganKey === 'head' ? '[머리가 절대 집행하는 도시의 금기]' : selectedOrganKey === 'eye' ? '[눈의 전방위 관측 범위]' : '[발톱의 전투 특이점 혈청 코드]'}
                </div>
                {TRIUMVIRATE_DATA[selectedOrganKey].dossierTaboos.map((item, idx) => (
                  <div key={idx} className="text-neutral-300 leading-relaxed">• {item}</div>
                ))}
              </div>

              <div className="border-t border-neutral-800 pt-4 text-xs font-mono text-neutral-400 flex flex-col gap-1">
                <div><span className="text-neutral-500">주요 소속 인물 및 개체 :</span> {TRIUMVIRATE_DATA[selectedOrganKey].notableEntities}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 모달 2 : 외곽 특수 지형 기밀 보고서 (외곽, 검은 숲, 세밑강, 도서관) */}
      {selectedOutskirtsRegion && (
        <div
          onClick={() => setSelectedOutskirtsRegion(null)}
          className="fixed inset-0 bg-black/85 backdrop-blur-md z-[9995] flex items-center justify-center p-3 sm:p-4"
        >
          <div
            onClick={e => e.stopPropagation()}
            className="bg-[#121212] border border-neutral-700 max-w-2xl w-full max-h-[85dvh] sm:max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 px-5 sm:px-8 py-4 border-b border-neutral-800 bg-[#141416] shrink-0">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span className="font-mono text-[11px] sm:text-xs text-neutral-400 truncate">
                  {selectedOutskirtsRegion.tag}
                </span>
                <span className={`font-mono text-[10px] sm:text-xs font-bold px-2 py-0.5 border border-purple-700 ${selectedOutskirtsRegion.dangerColor} bg-purple-950/30 shrink-0`}>
                  위험도 : {selectedOutskirtsRegion.dangerLevel}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOutskirtsRegion(null)}
                className="text-neutral-300 hover:text-white font-mono cursor-pointer flex items-center gap-1 text-xs border border-neutral-700 hover:border-neutral-500 px-2.5 py-1 bg-black/60 shrink-0"
              >
                <span>닫기</span> <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 sm:p-8 overflow-y-auto flex-1">
              <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-white mb-3">
                {selectedOutskirtsRegion.name}
              </h3>

              <p className="text-sm text-neutral-300 mb-6 leading-relaxed">
                {selectedOutskirtsRegion.summary}
              </p>

              <div className="bg-black/80 border border-neutral-800 p-4 font-mono text-xs space-y-2.5 mb-6">
                <div className="text-amber-400 font-bold mb-1">[외곽 관측 보고 및 핵심 전설]</div>
                {selectedOutskirtsRegion.lore.map((item, idx) => (
                  <div key={idx} className="text-neutral-300 leading-relaxed">• {item}</div>
                ))}
              </div>

              <div className="border-t border-neutral-800 pt-4 text-xs font-mono text-neutral-400 flex items-center justify-between">
                <div>
                  <span className="text-neutral-500">핵심 관측 개체 / 소재 : </span>
                  <span className="text-purple-300">{selectedOutskirtsRegion.keyFeatures}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 모달 3 : 파벌 및 날개 상세 파일 */}
      {selectedFaction && (
        <div
          onClick={() => setSelectedFaction(null)}
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-[9995] flex items-center justify-center p-3 sm:p-4"
        >
          <div
            onClick={e => e.stopPropagation()}
            className="bg-[#121212] border border-neutral-700 max-w-2xl w-full max-h-[85dvh] sm:max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 px-5 sm:px-8 py-4 border-b border-neutral-800 bg-[#141416] shrink-0">
              <div className="font-mono text-[11px] sm:text-xs text-amber-500 uppercase truncate">
                기밀 아카이브 // {selectedFaction.tag}
              </div>
              <button
                type="button"
                onClick={() => setSelectedFaction(null)}
                className="text-neutral-300 hover:text-white font-mono cursor-pointer flex items-center gap-1 text-xs border border-neutral-700 hover:border-neutral-500 px-2.5 py-1 bg-black/60 shrink-0"
              >
                <span>닫기</span> <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 sm:p-8 overflow-y-auto flex-1">
              <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-white mb-2">
                {selectedFaction.title}
              </h3>
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-6 text-xs font-mono">
                <span className="text-neutral-500">위험 등급 분류 :</span>
                <span className={`font-bold ${selectedFaction.threatColor}`}>{selectedFaction.threat}</span>
                {selectedFaction.nestDistrict && (
                  <>
                    <span className="text-neutral-600">|</span>
                    <span className="text-neutral-400">{selectedFaction.nestDistrict}</span>
                  </>
                )}
              </div>

              <div className="p-4 bg-black/60 border border-neutral-800 font-mono text-xs mb-6">
                <span className="text-amber-500 font-bold">
                  {selectedFaction.category === 'wings'
                    ? '보유 특이점 및 핵심 메커니즘 :'
                    : '특징 및 핵심 운영 방식 :'}
                </span>
                <p className="text-neutral-200 mt-1">{selectedFaction.singularity}</p>
              </div>

              <p className="text-sm text-neutral-300 mb-6 leading-relaxed">
                {selectedFaction.dossierDetails || selectedFaction.desc}
              </p>

              {selectedFaction.keyPersonnel && (
                <div className="border-t border-neutral-800 pt-4 text-xs font-mono text-neutral-400">
                  <span className="text-neutral-500">주요 핵심 인물 및 직책 :</span> {selectedFaction.keyPersonnel}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 모달 4 : 환상체 상세 분석 및 격리 지침 */}
      {selectedAbnormality && (
        <div
          onClick={() => setSelectedAbnormality(null)}
          className="fixed inset-0 bg-black/85 backdrop-blur-md z-[9995] flex items-center justify-center p-3 sm:p-4"
        >
          <div
            onClick={e => e.stopPropagation()}
            className="bg-[#121212] border border-neutral-700 max-w-2xl w-full max-h-[85dvh] sm:max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 px-5 sm:px-8 py-4 border-b border-neutral-800 bg-[#141416] shrink-0">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span className="font-mono text-[11px] sm:text-xs text-neutral-400">식별 코드 : {selectedAbnormality.id}</span>
                <span className={`font-mono text-[10px] sm:text-xs font-bold px-2 py-0.5 border ${selectedAbnormality.riskClass}`}>
                  {selectedAbnormality.risk}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAbnormality(null)}
                className="text-neutral-300 hover:text-white font-mono cursor-pointer flex items-center gap-1 text-xs border border-neutral-700 hover:border-neutral-500 px-2.5 py-1 bg-black/60 shrink-0"
              >
                <span>닫기</span> <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 sm:p-8 overflow-y-auto flex-1">
              <div className="mb-3">
                <span className="font-mono text-xs px-2 py-0.5 bg-neutral-900 text-neutral-300 border border-neutral-700 inline-block">
                  {selectedAbnormality.damageLabel}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-white mb-1">
                {selectedAbnormality.koreanName}
              </h3>
              <h4 className="text-sm font-mono text-amber-500 mb-4">{selectedAbnormality.name}</h4>

              <blockquote className="font-mono text-xs italic text-neutral-400 mb-6 border-l-2 border-neutral-600 pl-4 py-1">
                {selectedAbnormality.quote}
              </blockquote>

              <p className="text-sm text-neutral-300 mb-6 leading-relaxed">
                {selectedAbnormality.desc}
              </p>

              <div className="bg-black/70 border border-neutral-800 p-4 font-mono text-xs space-y-2 mb-4">
                <div className="text-amber-400">
                  <span className="text-neutral-500 font-bold">추출 E.G.O 무기/슈트 : </span>
                  {selectedAbnormality.ego}
                </div>
                <div className="text-red-400">
                  <span className="text-neutral-500 font-bold">탈출 및 폭주 조건 : </span>
                  {selectedAbnormality.breachCondition}
                </div>
                <div className="text-neutral-400">
                  <span className="text-neutral-500 font-bold">격리실 관리 주의 사항 : </span>
                  {selectedAbnormality.note}
                </div>
              </div>

              {selectedAbnormality.id === 'O-01-45' && (
                <div className="mt-4 pt-4 border-t border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs">
                  <span className="text-neutral-400">
                    세례를 받은 사도 : <strong className="text-emerald-400">{plagueClicks} / 12</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => handlePlagueBlessing(true)}
                    className="px-4 py-2 border border-emerald-600 bg-emerald-950/40 text-emerald-300 hover:bg-emerald-600 hover:text-black font-bold transition-colors cursor-pointer"
                  >
                    축복(세례) 받기 ({plagueClicks}/12)
                  </button>
                </div>
              )}

              {selectedAbnormality.id === 'O-05-47' && (
                <div className="mt-4 pt-4 border-t border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs">
                  <span className="text-red-400 font-bold">
                    경고 : 아래 버튼을 누르면 페이지가 즉시 강제 종료됩니다.
                  </span>
                  <button
                    type="button"
                    onClick={handleDontTouchClick}
                    className="inline-flex items-center gap-1.5 px-4 py-2 border border-red-600 bg-red-950/50 text-red-400 hover:bg-red-600 hover:text-black font-bold transition-colors cursor-pointer"
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    만지지마
                  </button>
                </div>
              )}

              {selectedAbnormality.id === 'T-03-46' && (
                <div className="mt-4 pt-4 border-t border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs">
                  <span className="text-red-400 font-bold">
                    12명의 사도가 완성되어 [백야]가 강림했습니다.
                  </span>
                  <button
                    type="button"
                    onClick={handleResetPlagueDoctor}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-neutral-700 text-neutral-300 hover:border-amber-500 hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    역병 의사(O-01-45)로 되돌리기
                  </button>
                </div>
              )}

              {THREE_BIRDS_APOCALYPSE_MAP[selectedAbnormality.id] && (
                <div className="mt-5 p-4 bg-gradient-to-br from-purple-950/35 via-black to-red-950/25 border border-purple-700/60 font-mono text-xs space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-purple-400 font-bold tracking-wider">
                      [검은 숲 합체 재앙 // 종말새 (O-02-63) 연계 기록]
                    </span>
                    <span className="px-2 py-0.5 bg-red-950/50 border border-red-700 text-red-400 text-[10px] font-bold">
                      ALEPH 초월 재앙
                    </span>
                  </div>

                  <p className="text-neutral-300 font-sans leading-relaxed">
                    큰새(<span className="text-purple-300">O-02-40</span>), 심판새(<span className="text-purple-300">O-02-62</span>), 징벌새(<span className="text-blue-300">O-02-56</span>) 중{' '}
                    <strong className="text-white">2마리 이상이 동시에 탈출</strong>하면 남은 한 마리까지 격리실을 박차고 나와 검은 숲의 입구에서 하나로 합체하여{' '}
                    <strong className="text-amber-400">종말새(Apocalypse Bird)</strong>로 강림합니다.
                  </p>

                  <div className="p-3 bg-black/70 border border-neutral-800 space-y-1.5">
                    <div className="text-amber-400 font-bold">
                      • 대응하는 종말새의 알 : {THREE_BIRDS_APOCALYPSE_MAP[selectedAbnormality.id].eggName}
                    </div>
                    <div className="text-neutral-300 leading-relaxed">
                      {THREE_BIRDS_APOCALYPSE_MAP[selectedAbnormality.id].eggRole}
                    </div>
                    <div className="text-red-400">
                      • 알 내성 주의 : {THREE_BIRDS_APOCALYPSE_MAP[selectedAbnormality.id].immuneType}
                    </div>
                    <div className="text-neutral-400 pt-1 border-t border-neutral-900">
                      {THREE_BIRDS_APOCALYPSE_MAP[selectedAbnormality.id].loreSummary}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <span className="text-neutral-400 text-[11px]">
                      토벌 보상 : <strong className="text-amber-400">E.G.O 황혼</strong> (무기/슈트/기프트)
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedAbnormality(APOCALYPSE_BIRD_DATA);
                        if (!audioMuted) playTone(220, 'sawtooth', 0.3, 0.18);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 border border-purple-500 bg-purple-950/50 text-purple-200 hover:bg-purple-500 hover:text-black font-bold transition-colors cursor-pointer"
                    >
                      <span>종말새 (O-02-63) 상세 도감 열기</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {selectedAbnormality.id === 'O-02-63' && (
                <div className="mt-5 p-4 bg-black/80 border border-red-800/60 font-mono text-xs space-y-3">
                  <div className="text-red-400 font-bold">
                    [종말새 구성 개체 — 세 개의 알 파괴 순서 및 원형 환상체]
                  </div>
                  <div className="grid sm:grid-cols-3 gap-2 text-[11px]">
                    <div className="p-2.5 bg-[#121212] border border-neutral-800">
                      <div className="text-purple-400 font-bold">큰 눈의 알</div>
                      <div className="text-neutral-400 mt-0.5">기원: 큰새 (O-02-40)</div>
                      <div className="text-red-400 mt-0.5">BLACK 피해 흡수</div>
                    </div>
                    <div className="p-2.5 bg-[#121212] border border-neutral-800">
                      <div className="text-purple-400 font-bold">긴 팔의 알</div>
                      <div className="text-neutral-400 mt-0.5">기원: 심판새 (O-02-62)</div>
                      <div className="text-red-400 mt-0.5">PALE 피해 흡수</div>
                    </div>
                    <div className="p-2.5 bg-[#121212] border border-neutral-800">
                      <div className="text-blue-400 font-bold">작은 부리의 알</div>
                      <div className="text-neutral-400 mt-0.5">기원: 징벌새 (O-02-56)</div>
                      <div className="text-red-400 mt-0.5">RED 피해 흡수</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {(['O-02-56', 'O-02-40', 'O-02-62'] as const).map(birdId => {
                      const bird = ABNORMALITIES_DATA.find(item => item.id === birdId);
                      if (!bird) return null;
                      return (
                        <button
                          key={birdId}
                          type="button"
                          onClick={() => {
                            setSelectedAbnormality(bird);
                            if (!audioMuted) playTone(380, 'sine', 0.15, 0.12);
                          }}
                          className="px-2.5 py-1 border border-neutral-700 hover:border-amber-500 text-neutral-300 hover:text-amber-400 transition-colors cursor-pointer"
                        >
                          {bird.koreanName} ({bird.id}) 보기
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

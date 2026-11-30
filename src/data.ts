export interface FactionItem {
  id: string;
  category: 'wings' | 'fingers' | 'associations';
  title: string;
  tag: string;
  singularity: string;
  desc: string;
  threat: string;
  threatColor: string;
  nestDistrict?: string;
  keyPersonnel?: string;
  dossierDetails?: string;
}

export const FACTIONS_DATA: FactionItem[] = [
  // Wings (날개)
  {
    id: 'l-corp',
    category: 'wings',
    title: 'L사 (로보토미 코퍼레이션)',
    tag: '제12구 // 몰락한 이전 날개',
    singularity: '코기토 추출 및 엔케팔린 정제 에너지 생산',
    desc: '인류의 집단 무의식에서 환상체를 추출하여 무한한 정신 에너지원인 엔케팔린을 생산하던 날개입니다.',
    threat: '몰락함 (붕괴)',
    threatColor: 'text-neutral-400',
    nestDistrict: '제12구 (L사 둥지)',
    keyPersonnel: '아인 (X), 앤젤라, 세피라 (말쿠트, 예소드, 호드, 네짜흐, 티페리트, 게부라, 헤세드, 비나, 호크마)',
    dossierDetails: '우물 실험을 통해 코기토를 주입하고 환상체들을 격리·관리하여 친환경 에너지를 생산했습니다. "빛의 씨앗" 발사 도중 앤젤라의 반란으로 빛이 회수되며 도서관으로 변모하였고, 본사는 지하에 매몰되었습니다. 현재 그 잔해에는 강력한 에너지 원천인 "황금가지"가 잠들어 있습니다.'
  },
  {
    id: 'w-corp',
    category: 'wings',
    title: 'W사 (워프 코퍼레이션)',
    tag: '제23구 // 초고속 교통망',
    singularity: '물질 원형 복원 및 차원 절단 기술',
    desc: '순간 이동 워프 열차를 독점 운행하는 날개입니다. 승객들은 단 10초 만에 목적지에 도착한다고 믿고 있습니다.',
    threat: '극비 금기',
    threatColor: 'text-amber-500',
    nestDistrict: '제23구 (W사 둥지)',
    keyPersonnel: '정리 요원 3과 팀장 (센, 로즈, 레스티 등)',
    dossierDetails: '실제로는 워프가 아닌 아공간(다른 차원)에 열차를 수천 년간 표류시킵니다. 그 공간에선 생명체가 죽을 수 없어 승객들은 끔찍한 고통 속에 융합되고 뒤틀립니다. 열차가 도착하면 정리 요원들이 승객의 살점과 장기를 원위치로 맞춘 뒤, W사의 진정한 특이점인 "복원" 기술로 탑승 직전 상태와 기억으로 리셋합니다.'
  },
  {
    id: 'k-corp',
    category: 'wings',
    title: 'K사 (코레 코퍼레이션)',
    tag: '제11구 // 세포 재생 & 의료',
    singularity: '눈물 흘리는 두꺼비의 눈물 (HP 앰플)',
    desc: '치명상을 단 몇 초 만에 완벽하게 치유하는 초재생 HP 앰플을 전 도시에 독점 공급하는 거대 바이오 날개입니다.',
    threat: '독점 체제',
    threatColor: 'text-emerald-400',
    nestDistrict: '제11구 (K사 둥지)',
    keyPersonnel: '알폰소 이사, 동백(구 구인회), 슈렌느',
    dossierDetails: '지하 깊숙이 위치한 거대한 눈물 흘리는 두꺼비(눈물의 존재)에게 인간의 절망과 참상을 보여주어 흘리는 눈물을 정제합니다. 녹색 앰플액은 총상, 절단, 장기 손상도 즉시 재생시키며 도시의 부유층과 특수 요원들에게 필수적인 불사의 기반이 됩니다.'
  },
  {
    id: 't-corp',
    category: 'wings',
    title: 'T사 (타임 코퍼레이션)',
    tag: '제20구 // 시간 조작 및 보존',
    singularity: '시간 징수, 축적 및 보존 장치',
    desc: '인간의 수명과 활동 시간을 물리적인 시간 화폐(T코인)와 상자에 저장하여, 시간을 징수하고 재분배하는 날개입니다.',
    threat: '절대 통치',
    threatColor: 'text-amber-500',
    nestDistrict: '제20구 (T사 둥지)',
    keyPersonnel: '휴버트, 시간 징수반 요원들, 유로지비 저항군',
    dossierDetails: '뒷골목 주민들의 시간을 무자비하게 세금으로 강탈하여 둥지의 상류층 연구원과 산업 공장의 초가속 생산에 투입합니다. 시간을 징수당한 뒷골목은 색채조차 빼앗긴 흑백 모노크롬 세계로 유지됩니다.'
  },
  {
    id: 'r-corp',
    category: 'wings',
    title: 'R사 (토끼/코뿔소/순록 팀)',
    tag: '제18구 // 민간 군사 기업',
    singularity: '부화장 복제 인간 급속 배양',
    desc: '도시 최강의 화력을 자랑하는 민간 군사 기업(PMC)입니다. 복제 기술을 이용한 무제한적 정예 병력을 운용합니다.',
    threat: '군사 복합체',
    threatColor: 'text-red-500',
    nestDistrict: '제18구 (R사 둥지)',
    keyPersonnel: '묘(토끼팀 제4무리 대장), 니콜라이, 막심, 루돌프',
    dossierDetails: '특이점인 "부화장"에서 동일 인물의 복제본 수백 명을 배양한 뒤 격리 구역에 몰아넣고 마지막 1명이 살아남을 때까지 서로를 도살하게 만듭니다. 극한의 전투 속에서 모든 기억과 경험을 축적한 최후의 1인만이 전장에 투입됩니다.'
  },
  {
    id: 'j-corp',
    category: 'wings',
    title: 'J사 (조이 코퍼레이션)',
    tag: '제10구 // 도박과 절대 자물쇠',
    singularity: '절대적 잠금 및 해제 메커니즘',
    desc: '거대한 카지노와 극비 금고를 관할하며, 어떠한 물리적·개념적 침입도 차단하는 "절대 자물쇠" 특이점을 보유하고 있습니다.',
    threat: '금융 중심지',
    threatColor: 'text-neutral-400',
    nestDistrict: '제10구 (J사 둥지)',
    keyPersonnel: '금고 관리국장, 하이롤러 카지노 딜러들',
    dossierDetails: '개념적 잠금 기술을 보유하고 있습니다. J사의 기술로 잠긴 상자, 공간, 혹은 기억 정보는 정해진 고유 해제 열쇠 없이는 도시의 그 어떤 날개의 기술로도 열 수 없습니다.'
  },
  {
    id: 'n-corp',
    category: 'wings',
    title: 'N사 (나겔 운트 함머)',
    tag: '제14구 // 인간성 순혈주의 & 기억 통조림',
    singularity: '기억 추출·주입 기술 (경험과 고통의 통조림화)',
    desc: '제14구 둥지를 관할하며 의체와 기계 개조를 극도로 배척하는 날개입니다. 인간 순수성이라는 광신적 이념 아래 기억·경험 추출 특이점을 운용합니다.',
    threat: '광신적 위협',
    threatColor: 'text-red-400',
    nestDistrict: '제14구 (N사 둥지)',
    keyPersonnel: '이사 헤르만, 구보(신구인회), 쥐는 자 크로머, 넬리, 아세아',
    dossierDetails: '특이점인 "기억 추출 및 주입"을 통해 타인의 기억·경험·고통까지 농축된 통조림 형태로 가공하여 타인에게 주입합니다. 산하 이단심문관 "못과 망치(Nagel und Hammer)"는 의체 사용자를 무자비하게 처단하며, 이사 헤르만과 구보의 신구인회는 황금가지와 거울 기술을 손에 넣기 위해 암약하고 있습니다.'
  },

  // 5 Fingers (손가락)
  {
    id: 'thumb',
    category: 'fingers',
    title: '엄지 (The Thumb)',
    tag: '뒷골목 5대 조직 // 예(禮)와 계급 규율',
    singularity: '예(禮)를 최우선시하는 절대적 상명하복 계급 질서 및 총기·탄환 유통',
    desc: '절대적인 상명하복 계급 질서와 복잡한 궁정식 예절을 숭상하는 조직입니다. 상급자에 대한 결례는 즉결 처형으로 이어집니다.',
    threat: '뒷골목 거두',
    threatColor: 'text-amber-500',
    keyPersonnel: '언더보스 카를로, 카포 데니스 & 보리스, 솔다토(전투원)',
    dossierDetails: '도시의 화약 무기와 특수 탄환(철갑탄, 소이탄 등) 생산 및 유통을 지배합니다. 상급자의 말을 자르거나 눈을 똑바로 마주치기만 해도 "예의를 어겼다"며 즉시 사지를 절단당하거나 총살당합니다.'
  },
  {
    id: 'index',
    category: 'fingers',
    title: '검지 (The Index)',
    tag: '뒷골목 5대 조직 // 지령',
    singularity: '기계적 예언 방적기 (지령 직조기)',
    desc: '미지의 기계에서 찍혀 나오는 불가해한 "지령"을 맹목적으로 수행하는 광신적 조직입니다. 대행자와 방적꾼들이 이를 집행합니다.',
    threat: '예측 불가',
    threatColor: 'text-neutral-300',
    keyPersonnel: '대행자 얀, 글로리아, 휴버트, 에스더; 전령 및 방적꾼',
    dossierDetails: '"정오 전에 주전자를 길모퉁이에 둘 것", "지나가는  Fixer의 왼쪽 귀를 자를 것" 등 맥락을 알 수 없는 기괴한 지령이 내려오며, 이를 어기면 신도들과 전령에 의해 일족이 몰살당합니다.'
  },
  {
    id: 'middle',
    category: 'fingers',
    title: '중지 (The Middle)',
    tag: '뒷골목 5대 조직 // 복수와 의리',
    singularity: '신체 강화 문신술 및 초인적 결속',
    desc: '폐쇄적인 의형제 조직입니다. 가족 구성원 중 한 명에게라도 해를 끼친 자는 "복수 장부"에 기록되어 열 배로 응징당합니다.',
    threat: '극도의 폭력성',
    threatColor: 'text-red-500',
    keyPersonnel: '큰형님 리카르도, 큰누님, 작은형님들',
    dossierDetails: '몸에 새긴 복잡한 문신을 통해 초인적인 물리 근력과 충격파를 발휘합니다. 사소하게 길을 가로막거나 쿠폰 한 장을 가로챈 사소한 일조차 장부에 적혀 한 구역 전체를 초토화시키는 피의 복수로 되돌아옵니다.'
  },
  {
    id: 'ring',
    category: 'fingers',
    title: '약지 (The Ring)',
    tag: '뒷골목 5대 조직 // 예술과 광기',
    singularity: '인체 해체 및 그로테스크 연금술',
    desc: '인간의 고통, 생체 해부, 절망을 최고의 순수 현대 미술로 여기는 광기의 예술가 살롱 조직입니다.',
    threat: '기괴한 위험군',
    threatColor: 'text-purple-400',
    keyPersonnel: '도슨트(학예사), 점순 마에스트로, 미술관 큐레이터들',
    dossierDetails: '살아있는 인간의 피와 내장을 캔버스의 안료로 사용하며, 사지가 비틀린 형태를 완벽한 조각상으로 평가합니다. 자신들이 뒷골목에서 가장 고결한 미학을 추구한다고 자부합니다.'
  },
  {
    id: 'little',
    category: 'fingers',
    title: '소지 (The Pinky)',
    tag: '뒷골목 5대 조직 // 인(仁)과 익명의 점조직',
    singularity: '각자의 인(仁)을 따르는 108 별호 점조직 결속',
    desc: '어질 인(仁)을 최우선 가치로 삼는 손가락 조직입니다. 구성원들은 평소 서로의 정체를 철저히 숨긴 채 도시 전역에 흩어져 살아가며, 각자가 믿는 "인"에 따라 행동합니다.',
    threat: '정체 불명의 점조직',
    threatColor: 'text-emerald-400',
    keyPersonnel: '36천강·72지살의 별호를 지닌 익명의 구성원들',
    dossierDetails: '다섯 손가락 중 가장 정체가 감춰진 조직입니다. 다른 손가락들과 달리 소속을 드러내지 않고 서로가 누구인지조차 숨긴 채 해결사·날개 직원·타 조직원 등으로 섞여 각자의 "인(仁)"을 실천하며 살아갑니다. 오직 소집의 때가 도래했을 때만 별호와 본래의 정체를 드러내며 집결합니다.'
  },

  // Fixer Associations (해결사 협회)
  {
    id: 'hana',
    category: 'associations',
    title: '하나협회 (Hana Association)',
    tag: '해결사 총괄 인가 및 등급 심사',
    singularity: '괘(Trigram) 역장 생성기',
    desc: '도시의 모든 해결사 사무소와 협회를 총괄하고, 9등급부터 1등급까지의 등급 심사 및 "특색" 칭호를 부여하는 최고 권위 협회입니다.',
    threat: '최고 행정기관',
    threatColor: 'text-amber-500',
    keyPersonnel: '올리비에, 해롤드, 미리암, 최고 등급 감찰관',
    dossierDetails: '한국어 숫자 1(하나)에서 유래했습니다. 머리(A사)의 직속 행정 소통 창구 역할을 겸하며, 도시 재난 등급(소문~불순물) 판정과 전설적인 무력을 지닌 특색 해결사(붉은안개, 검은침묵 등)의 인증을 주관합니다.'
  },
  {
    id: 'zwei',
    category: 'associations',
    title: '츠바이협회 (Zwei Association)',
    tag: '치안 유지 및 방패 방벽',
    singularity: '운동 에너지 편향 대검 및 실드',
    desc: '경호, 민간 치안 유지, 의뢰인 보호를 전문으로 하는 수호 협회입니다. "당신의 방패"라는 슬로건을 가지고 있습니다.',
    threat: '방어 전문',
    threatColor: 'text-blue-400',
    keyPersonnel: '발터, 이사도라, 줄리아, 산',
    dossierDetails: '독일어 숫자 2(Zwei)에서 유래했습니다. 날개의 경찰력이 미치지 못하는 둥지 변두리와 뒷골목 치안을 담당하며 거대한 대검과 투명 역장 방패를 사용하여 의뢰인을 사수합니다.'
  },
  {
    id: 'tres',
    category: 'associations',
    title: '트레스협회 (Tres Association)',
    tag: '공방 관리 및 무기·장비 심사',
    singularity: '공방 설계 규격 검증 및 특허 감정',
    desc: '도시 전역의 공방과 기술 장인들을 관리·감독하며, 새로 개발된 무기·의체·장비의 등급 심사와 특허 등록 및 세금 징수를 전담합니다.',
    threat: '기술 감독관',
    threatColor: 'text-orange-400',
    keyPersonnel: '공방 기술 감사관, 표준 규격 심사원',
    dossierDetails: '스페인어 숫자 3(Tres)에서 유래했습니다. 도시에서 합법적으로 공방 무기를 제조·유통하려면 트레스협회의 엄격한 규격 검사를 통과해야 하며, 머리의 무기 금기(총알 탄두의 벽 관통 금지 등) 위반 여부를 단속합니다.'
  },
  {
    id: 'shi',
    category: 'associations',
    title: '시협회 (Shi Association)',
    tag: '은밀 암살 및 요인 제거',
    singularity: '초고속 참격 발도술 및 기척 차폐',
    desc: '철저한 비밀주의 하에 암살과 요인 제거를 전문으로 맡는 은밀 척살 협회입니다. 만성적인 초과 야근에 시달립니다.',
    threat: '치명적 암살군',
    threatColor: 'text-red-500',
    keyPersonnel: '유진, 발렌틴, 텐마',
    dossierDetails: '일본어 숫자 4(Shi, 죽음과 동음이의어)에서 유래했습니다. 눈 깜짝할 사이에 적의 목을 베어 넘기는 일도양단 검술을 구사하지만, 협회 윗선의 부패로 인해 잠조차 자지 못한 채 사지로 내몰리곤 합니다.'
  },
  {
    id: 'cinq',
    category: 'associations',
    title: '섕크협회 (Cinq Association)',
    tag: '1:1 명예 결투 및 대리 결투',
    singularity: '고속 레이피어 결투술 및 결투 입회 규약',
    desc: '개인이나 조직 간의 분쟁을 1대1 명예 결투로 해결해 주는 대리 결투 전문 협회입니다. 우아한 예법과 정면 승부를 중시합니다.',
    threat: '결투의 귀재',
    threatColor: 'text-amber-300',
    keyPersonnel: '카미유, 폴라, 섕크 결투사들',
    dossierDetails: '프랑스어 숫자 5(Cinq)에서 유래했습니다. 의뢰인을 대신해 결투장에 나서며, 레이피어를 활용한 현란한 찌르기와 패링, 1대1 교전에서 상대를 압도하는 결투 특화 기술을 구사합니다.'
  },
  {
    id: 'liu',
    category: 'associations',
    title: '리우협회 (Liu Association)',
    tag: '대규모 전면전 및 화염 무술',
    singularity: '발화성 마찰 증폭 장갑 및 군단 전술',
    desc: '조직 간의 대규모 전쟁과 전면전에 투입되는 최강급 전투 협회입니다. 불꽃을 일으키는 무술과 묵직한 협동 전술로 전장을 휩씁니다.',
    threat: '전면전 군단',
    threatColor: 'text-rose-500',
    keyPersonnel: '샤오, 로웰, 미리스, 춘',
    dossierDetails: '중국어 숫자 6(六, Liu)에서 유래했습니다. 모든 구성원이 깊은 신뢰와 전우애로 뭉쳐 있으며, 격투기 한 번에 사방이 붉은 화염으로 뒤덮이는 고화력 전투를 펼칩니다.'
  },
  {
    id: 'seven',
    category: 'associations',
    title: '세븐협회 (Seven Association)',
    tag: '정보 수집 및 약점 분석',
    singularity: '초정밀 현장 감식 및 약점 간파 검술',
    desc: '도시의 온갖 사건·사고를 조사하고 기밀 정보를 수집·분석하여 의뢰인에게 제공하는 탐정 및 정보 전문 협회입니다.',
    threat: '정밀 첩보원',
    threatColor: 'text-emerald-400',
    keyPersonnel: '단테(구), 단스, 세븐 협회 조사관들',
    dossierDetails: '영어 숫자 7(Seven)에서 유래했습니다. 현장의 미세한 흔적만으로 범인과 조직의 정체를 추론해 내며, 전투 시에도 적의 방어 태세와 빈틈을 정확히 베어내는 예리한 검술을 사용합니다.'
  },
  {
    id: 'eight',
    category: 'associations',
    title: '에잇협회 (Eight Association)',
    tag: '대호수·외곽 원정 및 특수 탐사',
    singularity: '미지의 항해·원정 생존 장비 (추정)',
    desc: '도시의 경계 너머 외곽이나 대호수 등 극한 미지의 영역을 탐사하고 원정을 수행하는 것으로 알려진 베일에 싸인 협회입니다.',
    threat: '미지의 탐사단',
    threatColor: 'text-cyan-400',
    keyPersonnel: '북부·남부 지부 원정대 (상세 기밀)',
    dossierDetails: '영어 숫자 8(Eight)에서 유래했습니다. U사의 대호수 항해나 외곽 탐사 임무와 깊이 얽혀 있는 것으로 언급되며, 공식 기록이 극히 제한되어 있습니다.'
  },
  {
    id: 'devyat',
    category: 'associations',
    title: '제뱌찌협회 (Devyat Association)',
    tag: '특수 화물 배달 및 초고속 물류',
    singularity: '폴루드니차 물류 트렁크 및 아공간 압축 수송',
    desc: '어떠한 위험 구역이라도 지정된 시간 내에 물품과 기밀 화물을 반드시 배송하는 특수 배달·보급 전문 협회입니다.',
    threat: '초고속 물류',
    threatColor: 'text-teal-400',
    keyPersonnel: '배달원 로쟈·싱클레어 인격, 폴루드니차 관리국',
    dossierDetails: '러시아어 숫자 9(Девять)에서 유래했습니다. 인공지능 보조 시스템인 "폴루드니차"가 탑재된 거대 배낭·트렁크를 메고 뛰며, 배달 기한을 넘길 경우 트렁크가 착용자를 파멸시키는 가혹한 수칙을 따릅니다.'
  },
  {
    id: 'dieci',
    category: 'associations',
    title: '디에치협회 (Dieci Association)',
    tag: '지식 탐구 및 유물 회수·퇴마',
    singularity: '인지 중량 열쇠 및 학술 권격',
    desc: '고대 지식을 보존하고, 책을 읽고 흡수한 지식의 무게를 거대한 열쇠형 건틀릿의 타격력으로 치환하여 싸우는 수도사 해결사들입니다.',
    threat: '신학적 학술군',
    threatColor: 'text-yellow-200',
    keyPersonnel: '로디온 & 뫼르소 디에치 인격, 지식의 수도사들',
    dossierDetails: '이탈리아어 숫자 10(Dieci)에서 유래했습니다. 수도원 겸 도서관을 거점으로 삼으며, 탐구한 학술 정보와 책의 무게를 열쇠형 타격 무기에 깃들여 악을 분쇄합니다.'
  },
  {
    id: 'oufi',
    category: 'associations',
    title: '외우피협회 (Öufi Association)',
    tag: '계약 입회·중재 및 위약자 처단',
    singularity: '계약 입회 인장 및 집행관 할버드',
    desc: '유언, 채무, 조직 간 조약 등 모든 공식 계약의 공정한 입회인이 되며, 계약을 파기하거나 규정을 어긴 자를 합법적으로 처단하는 집행관 협회입니다.',
    threat: '계약 집행관',
    threatColor: 'text-indigo-400',
    keyPersonnel: '히스클리프 외우피 인격, 계약 심판관들',
    dossierDetails: '스위스 독일어 숫자 11(Öufi)에서 유래했습니다. 공증인과 변호사, 그리고 사형 집행인의 역할을 겸하며, 계약서 조항을 단 한 줄이라도 어긴 자에게 거대한 할버드로 심판을 내립니다.'
  },
  {
    id: 'twelfth',
    category: 'associations',
    title: '제12협회 (명칭 미공개)',
    tag: '정보 비공개 // 미확인 최후의 협회',
    singularity: '기록 말소 및 접근 제한됨',
    desc: '도시의 12개 공식 협회 체계 중 아직 명칭과 세부 직무가 외부에 완전히 공개되지 않은 미스터리한 마지막 협회입니다.',
    threat: '기밀 등급 (UNSPECIFIED)',
    threatColor: 'text-neutral-500',
    keyPersonnel: '확인된 공식 인원 없음',
    dossierDetails: '하나협회부터 외우피협회까지 이어지는 12대 해결사 협회의 마지막 공석입니다. 도시의 핵심 사건들과 맞물려 추후 기밀이 해제될 것으로 추정됩니다.'
  }
];

export interface AbnormalityItem {
  id: string;
  name: string;
  koreanName: string;
  risk: 'ZAYIN' | 'TETH' | 'HE' | 'WAW' | 'ALEPH';
  riskClass: string;
  badgeBg: string;
  quote: string;
  desc: string;
  ego: string;
  note: string;
  breachCondition: string;
  damageType: 'RED' | 'WHITE' | 'BLACK' | 'PALE';
  damageLabel: string;
}

export const PLAGUE_DOCTOR_DATA: AbnormalityItem = {
  id: 'O-01-45',
  name: 'PLAGUE DOCTOR',
  koreanName: '역병 의사',
  risk: 'ZAYIN',
  riskClass: 'border-emerald-600 text-emerald-400',
  badgeBg: 'bg-emerald-950/30',
  quote: '"저는 병을 고치기 위하여 왔습니다. 만약 그날이 온다면 저를 찾으십시오, 제가 기꺼이 그대를 도와드릴 것입니다."',
  desc: '검은 중절모와 새 부리 가면을 쓰고, 팔과 다리 대신 커다란 검은 날개가 돋아난 신사적인 환상체입니다. 스스로를 끔찍한 전염병을 치유하러 온 순례자라 칭하며, 찾아오는 직원들에게 자애롭게 "축복"을 내려 능력을 높여주고 상처를 치료해 줍니다.',
  ego: 'E.G.O 기프트: 축복 (전 능력치 +6 상승 및 특수 세례 각인)',
  note: '겉보기엔 무해한 치유자이지만, 12명의 직원에게 모두 세례를 내리는 순간 시설에 돌이킬 수 없는 이변이 찾아옵니다.',
  breachCondition: '비탈출 개체로 분류되어 있으나, 12번째 사도가 축복을 받는 순간 "그날"이 도래합니다.',
  damageType: 'WHITE',
  damageLabel: 'WHITE (정신 치유 & 세례)'
};

export const APOCALYPSE_BIRD_DATA: AbnormalityItem = {
  id: 'O-02-63',
  name: 'APOCALYPSE BIRD',
  koreanName: '종말새',
  risk: 'ALEPH',
  riskClass: 'border-red-600 text-red-500',
  badgeBg: 'bg-red-950/40',
  quote: '"그때, 아우성 속에서 누군가 소리쳤습니다. \\"저기 괴수가 있다! 검고 어두운 숲에는 크고 무서운 괴물이 산다!\\""',
  desc: '검은 숲을 지키려던 세 마리 새(큰새, 심판새, 징벌새)가 서로의 두려움과 소문에 휩싸여 하나로 융합된 거대한 괴조입니다. 본체는 모든 공격에 면역 상태이며, 시설 각지에 생성되는 세 개의 알(큰 눈·긴 팔·작은 부리)을 모두 파괴해야만 제압할 수 있습니다.',
  ego: 'E.G.O 장비: 황혼 (4속성 복합 대검 & 전 속성 최강 방어구 / 기프트: 어두운 황혼을 지샌)',
  note: '한 회차에서 1회만 제압해도 황혼 무기·방어구 각 1세트와 참전 직원 전원에게 특수 기프트가 지급됩니다.',
  breachCondition: '큰새(O-02-40), 징벌새(O-02-56), 심판새(O-02-62) 중 2마리 이상 동시 탈출 시 나머지 한 마리까지 탈출하여 검은 숲의 입구에서 합체 강림.',
  damageType: 'BLACK',
  damageLabel: '4속성 복합 (RED / WHITE / BLACK / PALE)'
};

export interface BirdApocalypseDetail {
  eggName: string;
  eggRole: string;
  immuneType: string;
  loreSummary: string;
}

export const THREE_BIRDS_APOCALYPSE_MAP: Record<string, BirdApocalypseDetail> = {
  'O-02-40': {
    eggName: '큰 눈의 알 (Big Eyes)',
    eggRole: '시설 전역에 어둠과 매혹의 빛을 내뿜어 직원을 홀리고 공포에 빠뜨리는 능력을 담당합니다. (파괴 시 매혹 패턴 봉인)',
    immuneType: 'BLACK 피해 흡수 (주의)',
    loreSummary: '큰새는 숲의 어둠을 밝히기 위해 자신의 두 눈을 뽑아 꺼지지 않는 램프를 만들었습니다.'
  },
  'O-02-62': {
    eggName: '긴 팔의 알 (Long Arms)',
    eggRole: '한쪽으로 기운 심판의 천칭과 PALE 영혼 심판 패턴, 그리고 일시 정지 불가 효과를 담당합니다. (파괴 시 시간 정지 해제)',
    immuneType: 'PALE 피해 흡수 (주의)',
    loreSummary: '심판새는 저울의 무게를 재다 못해 어떤 죄든 무조건 기울어지게 만들어 버렸습니다.'
  },
  'O-02-56': {
    eggName: '작은 부리의 알 (Small Beak)',
    eggRole: '주변에 폭발적인 RED·WHITE 충격과 거대한 입으로 부서진 질서를 씹어삼키는 응징 패턴을 담당합니다. (파괴 시 부리 공격 봉인)',
    immuneType: 'RED 피해 흡수 (주의)',
    loreSummary: '징벌새는 악인을 물어뜯기 위해 자신의 작은 부리를 찢어 거대한 아가리로 키웠습니다.'
  }
};

export const ABNORMALITIES_DATA: AbnormalityItem[] = [
  // ZAYIN
  {
    id: 'O-03-03',
    name: 'ONE SIN AND HUNDREDS OF GOOD DEEDS',
    koreanName: '단 한번의 악과 수백 가지의 선행',
    risk: 'ZAYIN',
    riskClass: 'border-emerald-600 text-emerald-400',
    badgeBg: 'bg-emerald-950/30',
    quote: '"그것은 사람의 대화를 통해 드러날 수 있는 \'악\'을 먹는다."',
    desc: '가시관을 쓰고 나무 십자가에 못 박힌 거대한 인간의 두개골 형상입니다. 진실된 죄를 고백하면 평온하게 유지되며 직원의 정신을 보듬어줍니다.',
    ego: 'E.G.O 무기/슈트: 참회 (WHITE 순수 정신 회복 피해)',
    note: '로보토미 코퍼레이션 본부에서 가장 먼저 격리된 환상체이자 직원 훈련의 안전 기준점.',
    breachCondition: '비탈출 개체. 클리포트 폭주시에도 시설 탈출 없이 에너지 고갈만 유발함.',
    damageType: 'WHITE',
    damageLabel: 'WHITE (정신 피해)'
  },
  {
    id: 'F-04-83',
    name: 'FAIRY FESTIVAL',
    koreanName: '요정의 축제',
    risk: 'ZAYIN',
    riskClass: 'border-emerald-600 text-emerald-400',
    badgeBg: 'bg-emerald-950/30',
    quote: '"친구에게 말했어. 친절한 사람들에게 축복을 내려 주는 요정이라고. 하지만 사실은 아니야."',
    desc: '아름답고 반짝이는 작은 요정들이 무리 지어 다니는 환상체입니다. 축복을 받은 직원의 체력을 회복시켜 주지만, 요정들의 시선 밖에서 다른 환상체를 돌보려 들면 그 즉시 본색을 드러내 직원을 산 채로 뜯어먹습니다.',
    ego: 'E.G.O 무기/슈트: 날개짓 (RED 참격 피해)',
    note: '요정의 돌봄 버프를 받은 직원은 다른 격리실에 절대 투입하지 말 것.',
    breachCondition: '비탈출 개체. 돌봄을 받은 직원이 타 환상체 작업에 들어가면 격리실 내부에서 즉사시킴.',
    damageType: 'RED',
    damageLabel: 'RED (물리 피해)'
  },
  {
    id: 'O-05-47',
    name: "DON'T TOUCH ME",
    koreanName: '만지지마',
    risk: 'ZAYIN',
    riskClass: 'border-emerald-600 text-emerald-400',
    badgeBg: 'bg-emerald-950/30',
    quote: '"그렇게 눌러봤으면서 아직도 궁금한 게 남아있는 거야?"',
    desc: '격리실 중앙에 덩그러니 놓인 붉은 비상 버튼 형태의 도구형 환상체입니다. 아무런 작업도 할 수 없으며, 오직 관리자나 직원이 호기심을 이기지 못하고 버튼을 누르는 순간 시설과 시스템 전체를 강제 종료시킵니다.',
    ego: '추출 가능한 E.G.O 장비 없음 (관리자 직접 간섭 금지 개체)',
    note: '화면 상단 UI 경고 버튼과 직결된 절대 금기 개체. 접촉 즉시 페이지가 강제 종료됩니다.',
    breachCondition: '직접 클릭 시 즉시 시스템 프로세스와 페이지가 강제 종료되며 모든 격리 기록이 붕괴됨.',
    damageType: 'BLACK',
    damageLabel: 'BLACK (전역 붕괴)'
  },

  // TETH
  {
    id: 'O-02-56',
    name: 'PUNISHING BIRD',
    koreanName: '징벌새',
    risk: 'TETH',
    riskClass: 'border-blue-600 text-blue-400',
    badgeBg: 'bg-blue-950/30',
    quote: '"사람들은 아주 오래 전부터 악행을 저질러왔다. 잘못된 일인 줄 스스로 인식하면서도 굳이 행하는 이유는 무엇일까?"',
    desc: '피 묻은 가슴털을 가진 통통하고 귀여운 작은 새입니다. 작게 쪼아댈 때는 무해하지만, 직원이 반격하는 순간 배가 갈라지며 거대한 아가리가 튀어나와 머리를 단숨에 집어삼킵니다.',
    ego: 'E.G.O 무기/슈트: 부리 (RED 관통 피해)',
    note: '검은 숲 삼형제(징벌새, 큰새, 심판새) 중 하나. 종말새 강림의 핵심 요소.',
    breachCondition: '직원이 공황에 빠지거나 4회 작업 시 탈출. 복도를 배회할 때 절대 공격하지 말고 지나가게 둘 것.',
    damageType: 'RED',
    damageLabel: 'RED (물리 피해)'
  },
  {
    id: 'T-01-54',
    name: 'FORSAKEN MURDERER',
    koreanName: '버려진 살인마',
    risk: 'TETH',
    riskClass: 'border-blue-600 text-blue-400',
    badgeBg: 'bg-blue-950/30',
    quote: '"제 머리가 철이 되어가고 있는 것 같아요, 가끔 머릿속에서 금속성의 울림이 들리고.."',
    desc: '구속복과 쇠사슬에 묶여 끔찍한 두통에 시달리는 살인마 형상의 환상체입니다. 흥분하면 머리가 거대한 쇠망치 형태의 괴물로 변형되어 격리실 밖으로 뛰쳐나갑니다.',
    ego: 'E.G.O 무기/슈트: 후회 (RED 둔기 타격 피해)',
    note: '과거 한 날개의 비인간적 실험 피해자가 뒤틀려 탄생한 듯한 기록이 남아 있습니다.',
    breachCondition: '작업 결과가 나쁨이거나 용기 1등급 직원이 입장 시 클리포트 카운터 감소 후 탈출.',
    damageType: 'RED',
    damageLabel: 'RED (물리 피해)'
  },
  {
    id: 'O-01-92',
    name: "TODAY'S SHY LOOK",
    koreanName: '수줍은 오늘의 표정',
    risk: 'TETH',
    riskClass: 'border-blue-600 text-blue-400',
    badgeBg: 'bg-blue-950/30',
    quote: '"오늘은 날이 좋네요. 당신은 오늘도 여전히 수줍나요?"',
    desc: '마네킹 같은 몸 위에 여러 가지 가죽 얼굴이 겹쳐진 채 끊임없이 표정을 갈아끼우는 환상체입니다. 직원이 들어갈 때 어떤 표정(웃음, 무표정, 분노)을 짓고 있는지에 따라 작업 성공률과 피해가 극단적으로 달라집니다.',
    ego: 'E.G.O 무기/슈트: 오늘의 표정 (BLACK 복합 피해)',
    note: '작업 지시 전 반드시 현재 화면에 비친 얼굴 표정을 확인하고 진입해야 합니다.',
    breachCondition: '비탈출 개체. 분노 표정 상태에서 진입 시 작업 직원에게 강력한 BLACK 피해를 입힘.',
    damageType: 'BLACK',
    damageLabel: 'BLACK (물리+정신 복합)'
  },

  // HE
  {
    id: 'F-01-69',
    name: 'DER FREISCHÜTZ',
    koreanName: '마탄의 사수',
    risk: 'HE',
    riskClass: 'border-yellow-500 text-yellow-400',
    badgeBg: 'bg-yellow-950/30',
    quote: '"역시 네 말대로, 어떤 사람이라도 맞출 수 있는 마법의 탄환이로구나."',
    desc: '악마와의 계약을 상징하는 푸른 불꽃과 장총을 든 명사수입니다. 관리자가 에너지(엔케팔린)를 지불하면 지정된 부서 전체를 관통하는 지원 사격을 해주지만, 일곱 번째 마탄은 반드시 가장 소중한 자—혹은 무작위 아군—의 머리를 겨눕니다.',
    ego: 'E.G.O 무기/슈트: 마탄 (BLACK 방어 무시 관통 저격)',
    note: '전 직원이 일직선상에 있을 때 의뢰 사격을 요청하면 적과 아군을 가리지 않고 관통합니다.',
    breachCondition: '직접 탈출하지 않으나 클리포트 카운터가 0이 되면 복도를 향해 무작위 관통 마탄을 발사함.',
    damageType: 'BLACK',
    damageLabel: 'BLACK (관통 저격)'
  },
  {
    id: 'T-01-68',
    name: 'FUNERAL OF THE DEAD BUTTERFLIES',
    koreanName: '죽은 나비들의 장례',
    risk: 'HE',
    riskClass: 'border-yellow-500 text-yellow-400',
    badgeBg: 'bg-yellow-950/30',
    quote: '"이곳은 나비들을 기릴 제대로 된 꽃 한 송이조차 피지 않는구나."',
    desc: '등에 거대한 관을 짊어진 검은 정장의 나비 머리 신사입니다. 순백의 나비 떼를 날려 보내며 헛된 구원을 애도하지만, 탈출할 때는 관 속에서 수많은 쌍권총과 나비 떼를 쏟아내며 직원을 영면시킵니다.',
    ego: 'E.G.O 무기/슈트: 엄숙한 애도 (WHITE & BLACK 쌍권총)',
    note: '정의 등급이 높은 고결한 직원보다 오히려 용기가 지나친 직원에게 적대적입니다.',
    breachCondition: '정의 3등급 미만 또는 용기 4등급 이상 직원이 작업 시 카운터 감소 후 탈출.',
    damageType: 'WHITE',
    damageLabel: 'WHITE (정신 사격)'
  },
  {
    id: 'O-05-30',
    name: 'SINGING MACHINE',
    koreanName: '노래하는 기계',
    risk: 'HE',
    riskClass: 'border-yellow-500 text-yellow-400',
    badgeBg: 'bg-yellow-950/30',
    quote: '"하지만 어떤 것도 사람만큼 훌륭한 음악이 되지는 못했다고요."',
    desc: '거대한 톱날과 분쇄기가 달린 강철 압착기입니다. 평소에는 평범한 금속 상자처럼 보이지만, 인간의 살과 뼈가 갈려나갈 때 흘러나오는 끔찍하고도 매혹적인 비명 음악을 연주하기 위해 직원을 유혹해 집어삼킵니다.',
    ego: 'E.G.O 무기/슈트: 하모니 (WHITE 음파 피해)',
    note: '노래가 울려 퍼지기 시작하면 주변 부서 직원들이 세뇌되어 기계 안으로 동료를 던져 넣습니다.',
    breachCondition: '비탈출 개체. 용기 4등급 이상 또는 절제 3등급 미만 직원이 작업 시 분쇄되어 연주 시작.',
    damageType: 'RED',
    damageLabel: 'RED (분쇄 및 정신 세뇌)'
  },

  // WAW
  {
    id: 'F-04-42',
    name: "SNOW WHITE'S APPLE",
    koreanName: '백설공주의 사과',
    risk: 'WAW',
    riskClass: 'border-purple-600 text-purple-400',
    badgeBg: 'bg-purple-950/30',
    quote: '"공주와 왕이 있는 정원에서 알맞게 익은 사과 하나가 나무에서 떨어진 날, 마녀의 마음도 무너졌다."',
    desc: '검은 오물을 흘리는 썩은 사과와 가시 덩굴이 얽힌 식물형 괴물입니다. 격리 구역 전체에 가시덤불을 뿜어내어 직원의 이동을 묶고 출혈을 유도합니다.',
    ego: 'E.G.O 무기/슈트: 녹색줄기 (BLACK 광역 범위 복합 피해)',
    note: '다수의 직원이 패닉 상태에 빠질 때 반응하여 급격히 사나워집니다.',
    breachCondition: '억압 작업 수행 시 또는 작업 결과가 나쁨일 때 클리포트 카운터가 감소하여 탈출함.',
    damageType: 'BLACK',
    damageLabel: 'BLACK (물리+정신 복합)'
  },
  {
    id: 'O-02-40',
    name: 'BIG BIRD',
    koreanName: '큰새',
    risk: 'WAW',
    riskClass: 'border-purple-600 text-purple-400',
    badgeBg: 'bg-purple-950/30',
    quote: '"한 달 후, 결론이 났어요. 그 숲 속에는 \'괴수\'라는 건 없었죠."',
    desc: '수많은 황금빛 눈동자를 가진 거대한 깃털 괴물입니다. 매혹의 등불을 켜 직원을 홀린 뒤, "죽음의 고통으로부터 구원해주겠다"며 거대한 부리로 목을 잘라버립니다.',
    ego: 'E.G.O 무기/슈트: 램프 (BLACK 정신 파쇄 등불)',
    note: '탈출 시 구역 전체에 정전을 일으켜 어둠에 휩싸이게 만듭니다.',
    breachCondition: '시설 내에서 일정 수 이상의 사망자가 발생하면 슬픔에 빠져 스스로 문을 열고 탈출함.',
    damageType: 'BLACK',
    damageLabel: 'BLACK (물리+정신 복합)'
  },
  {
    id: 'O-02-62',
    name: 'JUDGEMENT BIRD',
    koreanName: '심판새',
    risk: 'WAW',
    riskClass: 'border-purple-600 text-purple-400',
    badgeBg: 'bg-purple-950/30',
    quote: '"그의 천칭은 항상 어떤 죄의 무게도 소홀히 여기지 않았다."',
    desc: '눈을 붕대로 가리고 기운 저울을 든 키 큰 새입니다. 한쪽 접시가 너무 무거워지자 어느 쪽으로든 기울도록 저울을 조작해버렸으며, 탈출 시 범위에 있는 모든 생명의 영혼을 재고 교수형에 처합니다.',
    ego: 'E.G.O 무기/슈트: 유스티티아 (PALE 영혼 절단 피해)',
    note: '검은 숲 삼형제 중 유일하게 PALE 피해를 가하는 위험군. 종말새 출현 조건의 핵심.',
    breachCondition: '클리포트 카운터가 0이 되면 탈출하여 복도에 붉은 교수대를 세우고 광역 PALE 피해를 입힘.',
    damageType: 'PALE',
    damageLabel: 'PALE (최대 체력 비례 피해)'
  },
  {
    id: 'O-01-04',
    name: 'THE QUEEN OF HATRED',
    koreanName: '증오의 여왕',
    risk: 'WAW',
    riskClass: 'border-purple-600 text-purple-400',
    badgeBg: 'bg-purple-950/30',
    quote: '"사랑과 정의의 이름으로~ 지금 이 곳에 등장!"',
    desc: '자신을 정의의 마법소녀라 믿는 환상체입니다. 세상에 평화가 너무 오래 지속되어 자신의 존재 의의가 사라지면 히스테리를 부리며 거대한 백사(알비노 용)로 변이해 복도 전체를 분홍빛 레이저(아르카나 슬레이브)로 증발시킵니다.',
    ego: 'E.G.O 무기/슈트: 사랑과 증오의 이름으로 (4속성 복합 광선)',
    note: '평화로운 날일수록 관리가 까다로우며, 주기적인 직원 희생이나 처분탄이 필요할 수 있습니다.',
    breachCondition: '클리포트 폭주 게이지 1단계가 지날 때까지 사망자가 적으면 히스테리 발작 후 탈출.',
    damageType: 'BLACK',
    damageLabel: 'BLACK (대규모 광역 포격)'
  },
  {
    id: 'F-01-57',
    name: 'LITTLE RED RIDING HOODED MERCENARY',
    koreanName: '붉은 두건의 용병',
    risk: 'WAW',
    riskClass: 'border-purple-600 text-purple-400',
    badgeBg: 'bg-purple-950/30',
    quote: '"온 바닥을 덮은 선혈들, 울려퍼지는 괴성, 도망치는 사람들.."',
    desc: '붉은 망토를 두르고 쌍권총과 낫을 다루는 노련한 용병입니다. 에너지(엔케팔린)를 지불해 타 환상체 제압 의뢰를 맡길 수 있지만, 숙적인 "커다랗고 나쁠 늑대"가 탈출하거나 눈앞에 나타나면 광폭화해 아군까지 휩쓸어버립니다.',
    ego: 'E.G.O 무기/슈트: 붉은 흉터 (RED 빠른 연사 & 근접 참격)',
    note: '다른 환상체가 탈출할 때마다 카운터가 감소하여 용병 본인이 폭주할 수 있습니다.',
    breachCondition: '다른 환상체 3회 탈출 또는 커다랗고 나쁠 늑대의 울음소리에 반응하여 광기 상태로 탈출.',
    damageType: 'RED',
    damageLabel: 'RED (고속 물리 난사)'
  },

  // ALEPH
  {
    id: 'O-06-20',
    name: 'NOTHING THERE',
    koreanName: '아무것도 없는',
    risk: 'ALEPH',
    riskClass: 'border-red-600 text-red-500',
    badgeBg: 'bg-red-950/40',
    quote: '"그리고 많은 껍데기들은 \'관리자님\' 만을 부르짖었다."',
    desc: '직원의 피부 가죽과 성대를 뜯어내 뒤집어쓰는 기괴한 유기체입니다. 어설픈 녹음 음성을 흉내 내며 배회하다가 거대한 살점 도살자로 변태하여 초음속 낫질로 일대를 양단합니다.',
    ego: 'E.G.O 장비: 미미크리 (RED 절대 물리 방어구 & 도살 대검)',
    note: '클리포트 카운터 0 도달 시 즉시 5등급 진압 비상사태가 발령됩니다.',
    breachCondition: '용기 5등급 미만의 직원이 작업하거나 애착/억압 실패 시 고치 상태로 변태 후 탈출.',
    damageType: 'RED',
    damageLabel: 'RED (극대 물리 피해)'
  },
  {
    id: 'T-01-75',
    name: 'THE MOUNTAIN OF SMILING BODIES',
    koreanName: '웃는 시체들의 산',
    risk: 'ALEPH',
    riskClass: 'border-red-600 text-red-500',
    badgeBg: 'bg-red-950/40',
    quote: '"웃는 얼굴들은 낯선 동시에 서글퍼."',
    desc: '녹아내린 시체들이 뭉쳐 굴러다니는 거대한 산입니다. 주변의 사망한 직원과 사무직 시체를 집어삼킬수록 3단계까지 거대해지며 유독성 소화 가스를 복도 가득 살포합니다.',
    ego: 'E.G.O 장비: 웃음 (BLACK 시체 해머 & 광역 광기 오라)',
    note: '시설 내에서 10명 이상의 직원이 사망할 때마다 반응하여 즉시 탈출을 감행합니다.',
    breachCondition: '사무직 처분탄을 미리 쏘아 시체를 치우지 않으면 순식간에 3단계로 진화하여 전멸 초래.',
    damageType: 'BLACK',
    damageLabel: 'BLACK (광역 물리+정신)'
  },
  {
    id: 'T-01-31',
    name: 'THE SILENT ORCHESTRA',
    koreanName: '고요한 오케스트라',
    risk: 'ALEPH',
    riskClass: 'border-red-600 text-red-500',
    badgeBg: 'bg-red-950/40',
    quote: '"세상에서 아름다운 음악은 망가진 것들에게서 나오네"',
    desc: '지휘자와 연주자들로 구성된 기괴한 음악가 집합체입니다. 작업 결과가 "좋음"이어도 불만족해 탈출하며, 연주가 1악장부터 피날레(4악장)까지 이어지면 모은 모든 에너지를 0으로 증발시키고 구역 전체의 정신을 파멸시킵니다.',
    ego: 'E.G.O 장비: 다 카포 (WHITE 광역 절단 낫 & 완전 면역 슈트)',
    note: '피날레에 도달하기 전에 각 악장별 면역 속성(PALE→BLACK→WHITE→RED)에 맞춰 속전속결로 제압해야 합니다.',
    breachCondition: '작업 결과가 좋음 또는 나쁨일 때 카운터 감소. 0이 되면 중앙 본부에서 4악장 연주 개시.',
    damageType: 'WHITE',
    damageLabel: 'WHITE (광역 정신 파동)'
  },
  {
    id: 'O-03-93',
    name: 'BLUE STAR',
    koreanName: '푸른 별',
    risk: 'ALEPH',
    riskClass: 'border-red-600 text-red-500',
    badgeBg: 'bg-red-950/40',
    quote: '"곧 별이 되어서 만나자."',
    desc: '수많은 다리들이 심장처럼 얽혀 빛나는 찬란한 푸른 구체입니다. 탈출 시 시설 전체에 광역 공명을 일으켜 정신력이 약한 직원들을 홀린 뒤 자신의 중심으로 빨아들여 분해합니다.',
    ego: 'E.G.O 장비: 푸른 별의 흉터 / 숭고한 별의 소리 (WHITE 전방위 충격파)',
    note: '절제와 신중 등급이 낮은 직원이 들어가면 즉시 중심부로 흡수당해 죽습니다.',
    breachCondition: '신중 4등급 미만 또는 절제 4등급 미만 직원 투입 시 탈출하며 시설 전역 WHITE 펄스 방출.',
    damageType: 'WHITE',
    damageLabel: 'WHITE (전역 공명 피해)'
  },
  {
    id: 'O-03-89',
    name: 'CENSORED',
    koreanName: '검열삭제',
    risk: 'ALEPH',
    riskClass: 'border-red-600 text-red-500',
    badgeBg: 'bg-red-950/40',
    quote: '"만약 어떤 결함으로 인해 해당 환상체를 가리는 모자이크가 보이지 않게 되는 순간, 우리는 다시 한 번 관리자의 처분에 관하여 진지하게 고민해 봐야 할 것이다."',
    desc: '인간의 이성으로는 도저히 직시할 수 없어 인식 필터조차 [검열삭제] 처리해 버리는 혐오스러운 괴물입니다. 마주치는 순간 하급 직원들은 즉시 정신을 잃고 미쳐버리며, 시체를 먹고 기괴한 분신을 증식시킵니다.',
    ego: 'E.G.O 무기: 검열삭제 (BLACK 생명력 흡수 톱니)',
    note: '5등급 최고 숙련 직원조차 입장 즉시 최대 정신력의 60%가 붕괴되므로 특수 장비와 각오가 필수입니다.',
    breachCondition: '클리포트 카운터 0 도달 시 탈출. 시체에서 [검열삭제] 새끼 개체를 지속적으로 배양함.',
    damageType: 'BLACK',
    damageLabel: 'BLACK (정신 붕괴 & 흡수)'
  },
  {
    id: 'T-03-46',
    name: 'WHITENIGHT',
    koreanName: '백야',
    risk: 'ALEPH',
    riskClass: 'border-red-600 text-red-500',
    badgeBg: 'bg-red-950/40',
    quote: '"슬픔이 말한다, 사라져라, 죽어라! 하지만 욕망은 영원하고 싶어하지. 깊고도 깊은 영원성을 원한다네."',
    desc: '태아의 모습을 한 거짓 구세주이자 로보토미 코퍼레이션 최악의 재앙입니다. 처음에는 ZAYIN 등급 "역병 의사"로 위장해 12명의 사도를 축복한 뒤, 열두 번째 사도가 축복받는 순간 본모습을 드러내며 전 직원을 배교와 파멸로 이끕니다.',
    ego: 'E.G.O 장비: 실낙원 (PALE 절대 관통 지팡이 & 전 속성 내성 최강 방어구)',
    note: '전 구역에 PALE 충격을 가하며, 12사도의 호위 아래 오직 "단 한번의 악과 수백 가지의 선행"의 고백만으로 진압할 수 있습니다.',
    breachCondition: '카운터 0 도달 또는 방치 시 강림. 사도 11명이 직원들을 학살하고 12번째 배신자 사도가 탄생.',
    damageType: 'PALE',
    damageLabel: 'PALE (전역 영혼 소멸)'
  }
];

export interface TriumvirateOrgan {
  id: 'head' | 'eye' | 'claw';
  corp: string;
  name: string;
  koreanName: string;
  role: string;
  accentColor: string;
  summary: string;
  dossierTaboos: string[];
  executionMethods: string[];
  notableEntities: string;
}

export const TRIUMVIRATE_DATA: Record<string, TriumvirateOrgan> = {
  head: {
    id: 'head',
    corp: 'A사 // 제1구 (머리)',
    name: 'THE HEAD',
    koreanName: '머리 (A사)',
    role: '도시 인간 존엄과 절대 규율의 입법 군주',
    accentColor: 'text-amber-500',
    summary: '제1구에 군림하며 26개 둥지 전체에 절대적인 칙령을 내리는 도시의 최고 지배기관입니다. 머리의 유일한 절대 교리는 그들이 정의하는 순수한 "인간성"의 보존입니다. 고통과 번뇌를 겪지 않는 인공적 감정체를 만드는 행위는 도시 최대의 금기입니다.',
    dossierTaboos: [
      '금기 1 : 인간의 감정을 지닌 인공지능 제조 엄금 (앤젤라 금기 조항). 기계는 인간을 모방할 수 없음.',
      '금기 2 : 거주 구역 이탈 금지 : 허가받지 않은 존재가 둥지와 뒷골목을 벗어나 외곽에 체류할 경우 즉시 추방 및 처형.',
      '금기 3 : 특이점 특허 소멸 : 특이점 창시자가 공인된 계승자 없이 사망할 경우 해당 기술의 특허는 즉시 소멸됨.',
      '금기 4 : 세금 체납에 대한 극형 : 머리와 둥지에 납부해야 할 세금을 탈루하거나 지연할 경우 조율자의 심판으로 소멸.'
    ],
    executionMethods: [
      '조율자 (가리온, 제나 등)가 요정, 흑철 기둥, 사슬, 몰락한 날개들의 특이점을 조합하여 일격에 구역 전체를 기화시킴.',
      '날개의 면허를 박탈하고 둥지 붕괴 유예 기간을 발동하여 자연 도태 유도.'
    ],
    notableEntities: '조율자 가리온(비나), 조율자 제나, A사 감시국'
  },
  eye: {
    id: 'eye',
    corp: 'B사 // 감시 및 첩보 (눈)',
    name: 'THE EYE',
    koreanName: '눈 (B사)',
    role: '전 도시를 내려다보는 전방위 파놉티콘 관측망',
    accentColor: 'text-neutral-300',
    summary: 'B사는 "응시자(Beholders)"들을 운용합니다. 이들은 신체 감각을 도시 전역의 광학 및 신경 감시망에 직접 연결하여 둥지와 뒷골목 그 어떤 사각지대도 B사의 시선을 벗어날 수 없습니다.',
    dossierTaboos: [
      '관측 범위 1 : 26개 날개의 특이점 등록 상태 및 불법 역설계 위반 사항 24시간 실시간 모니터링.',
      '관측 범위 2 : 외곽 오염체 및 허가받지 않은 불법 생체 변이체의 침투 조기 감지.',
      '관측 범위 3 : 포착된 위반 좌표를 C사 발톱(The Claw)에게 즉각 송신하여 즉결 사살 유도.'
    ],
    executionMethods: [
      '도시 전역의 방범 카메라, 통신 전파, 뇌파 센서를 통합한 무결점 감시 시스템.',
      '특이점 유출 징후 포착 시 발톱 타격대 및 1등급 해결사에게 즉시 요격 지령 하달.'
    ],
    notableEntities: '제1구 응시자 평의회, 통합 정보 감찰국'
  },
  claw: {
    id: 'claw',
    corp: 'C사 // 집행 및 숙청 (발톱)',
    name: 'THE CLAW',
    koreanName: '발톱 (C사)',
    role: '살아있는 생체 병기이자 절대적 처형 집행관',
    accentColor: 'text-red-500',
    summary: '조율자가 판결을 내리고 눈이 위치를 특정하면, 발톱이 현장에 강림하여 처형을 집행합니다. 발톱들은 사이보그 개조와 생체 변이를 거친 최상위 처형관들로, 체내에 혈관 직결 특이점 혈청(Serum)을 주입해 싸웁니다.',
    dossierTaboos: [
      '혈청 W (W사 특이점) : 공간을 접어 적의 등 뒤로 즉각 순간이동하여 물리적 방어막을 무력화.',
      '혈청 R (R사 특이점) : 초인적 돌진 운동 에너지를 폭발시켜 견고한 장갑 벙커조차 일격에 분쇄.',
      '혈청 K (K사 특이점) : 치명적인 절단 및 관통상도 0.1초 만에 세포 단위로 급속 재생 복원.'
    ],
    executionMethods: [
      '합금 장갑판도 종이처럼 찢어발기는 삼지창 형태의 거대한 기계 갈퀴손(Claw).',
      '혈청 오버드라이브 연속 시전으로 반역 조직과 금기 위반자 전원을 순식간에 절멸.'
    ],
    notableEntities: '바랄 (로보토미 본사 최종 결전에 조율자 제나와 함께 투입되었던 발톱)'
  }
};

export interface UrbanThreatTier {
  tier: string;
  koreanName: string;
  englishName: string;
  issuer: string;
  badgeClass: string;
  accentText: string;
  fixerScale: string;
  description: string;
  examples: string;
}

export const URBAN_THREAT_LEVELS: UrbanThreatTier[] = [
  {
    tier: '01',
    koreanName: '뜬소문',
    englishName: 'Canard',
    issuer: '비공식 (구전 단계)',
    badgeClass: 'border-neutral-700 bg-neutral-900/60 text-neutral-300',
    accentText: 'text-neutral-300',
    fixerScale: '9등급 해결사 / 자경단 수준',
    description: '정식 재해 등급으로 지정되기 전, 뒷골목에 가볍게 떠도는 소문 단계의 소규모 사건입니다.',
    examples: '쥐(Rats), 철의 형제단, 말단 뒷골목 강도단'
  },
  {
    tier: '02',
    koreanName: '도시 괴담',
    englishName: 'Urban Myth',
    issuer: '하나협회',
    badgeClass: 'border-emerald-800 bg-emerald-950/30 text-emerald-400',
    accentText: 'text-emerald-400',
    fixerScale: '8~7등급 말단 해결사 사무소',
    description: '하나협회가 공식적인 재해로 인지하고 기록하기 시작하는 첫 단계입니다. 국지적인 인명·치안 피해를 유발합니다.',
    examples: '윤 사무소, 가로등 사무소, 버림받은 개'
  },
  {
    tier: '03',
    koreanName: '도시 전설',
    englishName: 'Urban Legend',
    issuer: '하나협회',
    badgeClass: 'border-sky-800 bg-sky-950/30 text-sky-400',
    accentText: 'text-sky-400',
    fixerScale: '6~5등급 중견 사무소 & 협회 지부',
    description: '뒷골목 일대에 이름을 떨치는 중견 조직이나 위험 공방, 초기 이상 현상이 연관되는 단계입니다.',
    examples: '새벽 사무소, 쐐기 사무소, 츠바이 6과 담당 사건'
  },
  {
    tier: '04',
    koreanName: '도시 질병',
    englishName: 'Urban Plague',
    issuer: '하나협회',
    badgeClass: 'border-yellow-700 bg-yellow-950/30 text-yellow-400',
    accentText: 'text-yellow-400',
    fixerScale: '4~3등급 베테랑 해결사 & 협회 본과',
    description: '도시 구역에 실질적이고 광범위한 피해를 입히는 유력 조직이나 다섯 손가락의 산하 조직이 개입하는 고위험 단계입니다.',
    examples: '시협회 2과, 흑운회, 사육제, 브레멘 음악대'
  },
  {
    tier: '05',
    koreanName: '도시 악몽',
    englishName: 'Urban Nightmare',
    issuer: '하나협회',
    badgeClass: 'border-purple-700 bg-purple-950/30 text-purple-400',
    accentText: 'text-purple-400',
    fixerScale: '2~1등급 최정예 해결사 & 날개 특무대',
    description: '일개 날개나 둥지의 존립에도 위협을 가할 수 있는 최상위 강자들과 대형 조직 본대가 움직이는 재앙입니다.',
    examples: '검지 대행자, 웃는 얼굴들, 우는 아이, 리우 2과'
  },
  {
    tier: '06',
    koreanName: '도시의 별',
    englishName: 'Star of the City',
    issuer: '하나협회 (최고 등급)',
    badgeClass: 'border-red-700 bg-red-950/40 text-red-400',
    accentText: 'text-red-400',
    fixerScale: '특색 해결사 & 날개 총력전',
    description: '하나협회가 지정할 수 있는 최고 등급입니다. 도시 전체의 판도와 역사를 뒤흔드는 전설적 강자·세력에게 부여되며 ALEPH급 재앙에 비견됩니다.',
    examples: 'R사 제4무리, 붉은 안개, 엄지 카포·언더보스, 잔향악단, 검은 침묵'
  },
  {
    tier: '07',
    koreanName: '불순물',
    englishName: 'Impuritas Civitatis',
    issuer: '머리 (A사 직속 판정)',
    badgeClass: 'border-amber-500 bg-amber-950/40 text-amber-400',
    accentText: 'text-amber-400',
    fixerScale: 'A사 조율자 & C사 발톱 직접 출동',
    description: '하나협회의 등급 체계 밖에서 머리(A사)가 직접 내리는 절대 배제 선고입니다. 도시의 금기를 어기거나 체제 자체를 부정하는 존재를 뜻하며 즉시 제거 또는 외곽으로 추방됩니다.',
    examples: '인간 감정을 지닌 AI 앤젤라와 도서관, 26구 외곽 불순물 개체'
  }
];

export interface CityTabooItem {
  id: string;
  category: 'head' | 'regulation' | 'district';
  categoryLabel: string;
  code: string;
  title: string;
  penalty: string;
  penaltyColor: string;
  summary: string;
  details: string;
}

export const CITY_TABOOS_DATA: CityTabooItem[] = [
  {
    id: 'taboo-ai',
    category: 'head',
    categoryLabel: '머리의 절대 금기',
    code: 'TABOO // A-01',
    title: '인공지능 윤리 개정안 (자아 있는 AI 금지)',
    penalty: '조율자 & 발톱 즉결 숙청 / 불순물 지정',
    penaltyColor: 'text-red-400',
    summary: '인간과 구분할 수 없을 정도로 고도화된 자의식·감정을 지닌 강인공지능(AI)의 제작 및 존립을 엄격히 금지합니다.',
    details: '생체 뇌 기반(세피라 등)이나 제한된 연산 보조 약인공지능만 허용됩니다. 로보토미사의 앤젤라가 인간의 마음을 품고 도서관을 세웠을 때 머리가 직접 개입해 외곽으로 추방한 결정적 사유입니다.'
  },
  {
    id: 'taboo-nonhuman',
    category: 'head',
    categoryLabel: '머리의 절대 금기',
    code: 'TABOO // A-02',
    title: '비인간 지성체 제작 및 도시 반입 금지',
    penalty: '조율자 개입 및 전량 배제',
    penaltyColor: 'text-red-400',
    summary: '인간 이외의 지적 생명체를 인위적으로 창조하거나 외곽의 비인간 지성체를 도시 장벽 내부로 들여오는 행위를 금지합니다.',
    details: '머리의 절대 교리는 "순수한 인간성"의 보존입니다. 인간이 아닌 존재가 도시 내에서 인간과 동등한 주체로 자리 잡는 순간 도시의 질서를 무너뜨리는 불순물로 간주되어 소멸됩니다.'
  },
  {
    id: 'taboo-clone',
    category: 'head',
    categoryLabel: '머리의 절대 금기',
    code: 'TABOO // A-03',
    title: '동일 인간 7일 이상 공존 금지 (복제 규제)',
    penalty: '7일 초과 시 발톱 출동 및 전멸',
    penaltyColor: 'text-red-400',
    summary: '유전자나 기억이 동일한 복제 인간이 2명 이상 도시에 7일(일주일) 넘게 동시에 살아 숨 쉬는 것을 허용하지 않습니다.',
    details: 'R사가 특이점 "부화장"으로 동일 인물의 복제본을 수백 명씩 배양하면서도, 7일이 지나기 전에 좁은 구역에서 서로를 죽여 최후의 1인만 남기는 잔혹한 선별을 반복하는 이유입니다.'
  },
  {
    id: 'taboo-resurrection',
    category: 'head',
    categoryLabel: '머리의 절대 금기',
    code: 'TABOO // A-04',
    title: '사망자의 원형 그대로의 부활 금지',
    penalty: '발톱 즉결 처분',
    penaltyColor: 'text-red-400',
    summary: '사망이 명백히 확정된 인간이 생전의 육체·외형과 동일한 자아를 온전히 유지한 채 되살아나는 것을 금지합니다.',
    details: '신체 복원이나 의수·의체 대체는 가능하나, 완전히 죽은 자를 되살리는 "부활"은 금기입니다. 림버스 컴퍼니 단테의 시계 되감기 등은 머리의 판정 기준을 교묘히 비껴가는 특수 사례로 취급됩니다.'
  },
  {
    id: 'taboo-firearms',
    category: 'regulation',
    categoryLabel: '무기·의체·경제 규제',
    code: 'REG // W-01',
    title: '총기·탄환·폭발물 극한 규제',
    penalty: '무기 압수 및 사형 집행',
    penaltyColor: 'text-amber-400',
    summary: '총기 소지 면허와 탄환에 천문학적인 세금을 부과하며, 벽 관통 탄환·소음기·투척용 폭탄 사용을 전면 금지합니다.',
    details: '트레스협회가 공방 무기를 엄격히 단속하며, 폭발물은 반드시 특정 대상이나 구조물에 설치된 형태여야만 허용됩니다. 총알 한 발이 웬만한 해결사의 목숨값보다 비싼 이유입니다.'
  },
  {
    id: 'taboo-prosthetics',
    category: 'regulation',
    categoryLabel: '무기·의체·경제 규제',
    code: 'REG // W-02',
    title: '의체(기계 신체) 인간 위장 금지',
    penalty: '즉각 해체 및 처형',
    penaltyColor: 'text-amber-400',
    summary: '신체를 기계 의체로 개조할 경우, 누구라도 한눈에 자연 인간이 아님을 알아볼 수 있는 기계적 외형을 유지해야 합니다.',
    details: '인간의 피부와 완전히 똑같이 위장해 자연인처럼 섞여 드는 의체는 엄금됩니다. 의체 사용자가 사각형 모니터 머리나 노골적인 금속 관절을 드러내고 다니는 것은 이 규제 때문입니다.'
  },
  {
    id: 'taboo-tax',
    category: 'regulation',
    categoryLabel: '무기·의체·경제 규제',
    code: 'REG // E-01',
    title: '세금 탈루 및 특이점 특허 침해 금지',
    penalty: '경고 불응 시 발톱 방문 처형',
    penaltyColor: 'text-amber-400',
    summary: '둥지·뒷골목의 모든 거주자와 기업, 심지어 5대 손가락 범죄 조직조차 머리·날개에 내야 할 세금과 특허권은 절대 거스르지 못합니다.',
    details: '특이점 창시자가 공인된 계승자 없이 사망하면 특허가 즉시 소멸하며, 세금을 끝까지 체납하거나 특허를 무단 도용할 경우 발톱이 직접 찾아와 잔인하게 징수 및 숙청합니다.'
  },
  {
    id: 'taboo-nest',
    category: 'district',
    categoryLabel: '둥지·뒷골목 규약',
    code: 'LAW // N-01',
    title: '26개 둥지(날개)의 개별 고유 금기',
    penalty: '금기 사냥꾼 추적 및 뒷골목 추방',
    penaltyColor: 'text-purple-400',
    summary: '각 날개가 자사의 특이점 보호와 둥지 내부 통제를 위해 자체적으로 제정한 엄격한 지역 금기입니다.',
    details: '둥지마다 "음식을 남기지 말 것", "허가 없이 기록 장치를 쓰지 말 것" 등 천차만별의 규칙이 존재하며, 이를 어기면 날개 사병이나 고용된 해결사("금기 사냥꾼")가 즉시 처리합니다.'
  },
  {
    id: 'taboo-night',
    category: 'district',
    categoryLabel: '둥지·뒷골목 규약',
    code: 'LAW // B-01',
    title: '뒷골목의 밤 (새벽 3:13 ~ 4:34) 규약',
    penalty: '청소부에 의한 전면 액화 정화',
    penaltyColor: 'text-purple-400',
    summary: '매일 새벽 약 80분 동안 뒷골목 내 거주 구역 침입·파괴·녹취 금지 법규가 일시 해제되는 특수 시간대입니다.',
    details: '이 시간에는 건물 외부나 열린 문 안의 모든 생명체를 청소부들이 갈아 액화시킵니다. 단, 이 80분을 제외한 모든 시간에는 무법지대인 뒷골목에서도 머리의 도시 금기가 똑같이 적용됩니다.'
  }
];



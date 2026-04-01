/* ── 데이터 ─────────────────────────────────────────── */
const PACKAGES = [
  { teacher:"김민지 선생님", school:"서울 한강유치원", age:"5세", month:"3월",
    title:"봄 새학기 친구 사귀기 패키지", desc:"이름 카드·감정 표정 게임으로 첫 만남을 즐겁게!",
    tags:["새학기","사회성","5세"], rating:4.9, uses:312, color:"#FF6B6B", av:"김",
    img:"https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=150&fit=crop&auto=format" },
  { teacher:"박준호 선생님", school:"부산 해운대어린이집", age:"7세", month:"4월",
    title:"봄 자연탐구 씨앗 관찰 수업", desc:"텃밭 활동과 관찰 일지로 생명을 배우는 4주 과정",
    tags:["봄","자연","탐구"], rating:4.8, uses:287, color:"#4ECDC4", av:"박",
    img:"https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=150&fit=crop&auto=format" },
  { teacher:"이수연 선생님", school:"대구 수성 꼬마숲어린이집", age:"6세", month:"3월",
    title:"협동 미션 신체놀이 패키지", desc:"팀 미션 게임으로 배려·협동심을 기르는 활동",
    tags:["협동","신체","게임"], rating:4.7, uses:198, color:"#45B7D1", av:"이",
    img:"https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=150&fit=crop&auto=format" },
  { teacher:"최영우 선생님", school:"인천 송도 햇살유치원", age:"5세", month:"5월",
    title:"감정 표현 역할극 수업안", desc:"다양한 감정 카드로 역할극을 만들며 공감 능력 Up!",
    tags:["감정","역할극","표현"], rating:4.9, uses:421, color:"#F7B731", av:"최",
    img:"https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=400&h=150&fit=crop&auto=format" },
  { teacher:"정하은 선생님", school:"광주 첨단 꿈나무어린이집", age:"혼합", month:"3월",
    title:"안전교육 게임형 수업 패키지", desc:"교통·소방·감염예방을 보드게임 형식으로 학습",
    tags:["안전","건강","게임"], rating:4.6, uses:156, color:"#A29BFE", av:"정",
    img:"https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&h=150&fit=crop&auto=format" },
  { teacher:"한소희 선생님", school:"대전 유성 별빛유치원", age:"4세", month:"6월",
    title:"신체 표현 & 리듬 음악 활동", desc:"음악에 맞춘 창의 신체표현으로 감성과 체력을!",
    tags:["신체","음악","창의"], rating:4.8, uses:263, color:"#FD79A8", av:"한",
    img:"https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=150&fit=crop&auto=format" },
  { teacher:"오동현 선생님", school:"울산 남구 사랑어린이집", age:"7세", month:"9월",
    title:"가을 낙엽 미술 & 자연 공예", desc:"낙엽으로 만드는 콜라주·도장 찍기 미술 통합 수업",
    tags:["가을","미술","자연"], rating:4.7, uses:189, color:"#00B894", av:"오",
    img:"https://images.unsplash.com/photo-1536337005238-94b997371b40?w=400&h=150&fit=crop&auto=format" },
  { teacher:"윤채원 선생님", school:"수원 영통 꼬마두뇌유치원", age:"5세", month:"10월",
    title:"할로윈 창의 역할놀이 패키지", desc:"의상·분장 체험과 함께 영어 표현을 자연스럽게",
    tags:["역할놀이","창의","영어"], rating:4.9, uses:334, color:"#E17055", av:"윤",
    img:"https://images.unsplash.com/photo-1509557965875-b88c97052f0e?w=400&h=150&fit=crop&auto=format" },
];

/* ── 패키지 시간 매핑 (필터용) ── */
/* MY보관함 필터용 패키지 시간 매핑 */
const PKG_TIMES = ["1시간","1시간","40분","1시간","30분","40분","1시간","1시간"];

/* ── MY보관함 필터 상태 ── */
let mbFiltered = [];

/* ── [v3] PKG_MATERIALS: step(기승전결 흐름) 필드 추가 ── */
const PKG_MATERIALS = [
  // 0: 봄 새학기 친구 사귀기
  [ {icon:'🌱',type:'t-clip',typeLabel:'클립자료',title:'새학기 감정 표정 카드',sub:'설렘·긴장·기쁨 감정어휘 12종',
     step:'INTRO', stepLabel:'도입', stepDesc:'감정 카드로 첫날 아이들의 마음을 열어요'},
    {icon:'✂️',type:'t-sheet',typeLabel:'활동지',title:'친구 소개 카드 도안',sub:'이름·좋아하는 것 직접 그리기',
     step:'MAIN', stepLabel:'전개', stepDesc:'카드를 만들며 자연스럽게 친구와 대화해요'},
    {icon:'🎮',type:'t-clip',typeLabel:'클립자료',title:'친구 이름 게임 미션지',sub:'공 굴리기·릴레이 이름 게임 2종',
     step:'MAIN', stepLabel:'전개', stepDesc:'게임으로 이름을 익히며 협동심을 길러요'},
    {icon:'📝',type:'t-sheet',typeLabel:'학습지',title:'오늘 내 친구 학습지',sub:'새로 사귄 친구 3명 기록하기',
     step:'CLOSE', stepLabel:'마무리', stepDesc:'오늘 경험을 정리하며 소속감을 느껴요'},
    {icon:'📬',type:'t-doc',typeLabel:'가정통신문',title:'새학기 가정통신문',sub:'첫 주 일정·준비물 안내',
     step:'HOME', stepLabel:'가정연계', stepDesc:'가정에서 이어가는 친구 소개 활동'},
    {icon:'📋',type:'t-plan',typeLabel:'활동계획안',title:'수업 플로우 시나리오',sub:'5세 · 3월 · 1시간 교사용 스크립트',
     step:'PLAN', stepLabel:'활동계획', stepDesc:'전체 흐름을 한눈에 보는 교사 가이드'} ],

  // 1: 봄 자연탐구 씨앗 관찰
  [ {icon:'🔍',type:'t-clip',typeLabel:'클립자료',title:'봄 씨앗 탐구 사진 카드',sub:'씨앗 종류별 사진·이름 카드 16종',
     step:'INTRO', stepLabel:'도입', stepDesc:'씨앗 사진 카드로 궁금증을 자극해요'},
    {icon:'🌱',type:'t-sheet',typeLabel:'활동지',title:'씨앗 관찰 일지',sub:'주차별 성장 기록 학습지 4장',
     step:'MAIN', stepLabel:'전개', stepDesc:'직접 심고 매주 성장을 기록해요'},
    {icon:'🎨',type:'t-sheet',typeLabel:'활동지',title:'봄 꽃 관찰 활동지',sub:'스케치·색칠·특징 기록',
     step:'MAIN', stepLabel:'전개', stepDesc:'야외 관찰 후 그림으로 표현해요'},
    {icon:'📝',type:'t-sheet',typeLabel:'학습지',title:'생명 탐구 학습지',sub:'씨앗→새싹→꽃 순서 잇기',
     step:'CLOSE', stepLabel:'마무리', stepDesc:'생명의 순환을 정리하며 마무리해요'},
    {icon:'📬',type:'t-doc',typeLabel:'가정통신문',title:'텃밭 활동 안내문',sub:'집에서 씨앗 심기 협조 요청',
     step:'HOME', stepLabel:'가정연계', stepDesc:'가정 텃밭으로 탐구를 이어가요'},
    {icon:'📋',type:'t-plan',typeLabel:'활동계획안',title:'4주 자연탐구 커리큘럼',sub:'7세 · 4~5월 · 주 1회 활동계획',
     step:'PLAN', stepLabel:'활동계획', stepDesc:'4주 커리큘럼 전체 흐름 교사 가이드'} ],

  // 2: 협동 미션 신체놀이
  [ {icon:'📣',type:'t-clip',typeLabel:'클립자료',title:'협동 미션 카드 세트',sub:'팀별 미션 12종 · 난이도별 구성',
     step:'INTRO', stepLabel:'도입', stepDesc:'팀을 나누고 미션 카드로 규칙을 소개해요'},
    {icon:'🎯',type:'t-clip',typeLabel:'클립자료',title:'신체 미션 게임판',sub:'실내 활동용 출력 게임판',
     step:'MAIN', stepLabel:'전개', stepDesc:'게임판 위에서 팀이 힘을 합쳐 미션을 수행해요'},
    {icon:'🤸',type:'t-sheet',typeLabel:'활동지',title:'협동 동작 활동지',sub:'팀별 동작 계획·연습 기록지',
     step:'MAIN', stepLabel:'전개', stepDesc:'팀 동작을 함께 설계하며 소통해요'},
    {icon:'📝',type:'t-sheet',typeLabel:'학습지',title:'활동 소감 학습지',sub:'협동·배려 경험 느낀 점 기록',
     step:'CLOSE', stepLabel:'마무리', stepDesc:'배려와 협동의 의미를 글로 정리해요'},
    {icon:'📬',type:'t-doc',typeLabel:'가정통신문',title:'신체활동 가정통신문',sub:'안전 수칙·가정 연계 안내',
     step:'HOME', stepLabel:'가정연계', stepDesc:'가정에서 이어가는 협동 미션 활동'},
    {icon:'📋',type:'t-plan',typeLabel:'활동계획안',title:'협동 미션 수업 시나리오',sub:'6세 · 3월 · 40분 교사용 스크립트',
     step:'PLAN', stepLabel:'활동계획', stepDesc:'전체 흐름을 한눈에 보는 교사 가이드'} ],

  // 3: 감정 표현 역할극
  [ {icon:'🎭',type:'t-clip',typeLabel:'클립자료',title:'감정 표정 카드 20종',sub:'감정 어휘·표정 그림 카드',
     step:'INTRO', stepLabel:'도입', stepDesc:'카드로 오늘 내 감정을 이야기해요'},
    {icon:'📝',type:'t-sheet',typeLabel:'학습지',title:'역할극 대본',sub:'5가지 일상 감정 상황 시나리오',
     step:'MAIN', stepLabel:'전개', stepDesc:'대본을 읽고 역할을 나눠 연기해요'},
    {icon:'🎨',type:'t-sheet',typeLabel:'활동지',title:'감정 그리기 활동지',sub:'내가 느낀 감정 그림으로 표현',
     step:'MAIN', stepLabel:'전개', stepDesc:'역할극 후 감정을 그림으로 표현해요'},
    {icon:'💬',type:'t-clip',typeLabel:'클립자료',title:'공감 대화 카드',sub:'친구의 감정에 공감하는 말 카드 10종',
     step:'CLOSE', stepLabel:'마무리', stepDesc:'서로의 감정에 공감하는 말을 연습해요'},
    {icon:'📬',type:'t-doc',typeLabel:'가정통신문',title:'감정교육 가정통신문',sub:'가정 연계 감정 어휘·대화법 안내',
     step:'HOME', stepLabel:'가정연계', stepDesc:'가정에서 부모와 함께하는 감정 대화'},
    {icon:'📋',type:'t-plan',typeLabel:'활동계획안',title:'역할극 수업 시나리오',sub:'5세 · 5월 · 1시간 교사용 스크립트',
     step:'PLAN', stepLabel:'활동계획', stepDesc:'전체 흐름을 한눈에 보는 교사 가이드'} ],

  // 4: 안전교육
  [ {icon:'🚦',type:'t-clip',typeLabel:'클립자료',title:'안전 상황 사진 카드',sub:'교통·화재·낯선 사람 상황 12종',
     step:'INTRO', stepLabel:'도입', stepDesc:'사진 카드로 위험 상황을 인식해요'},
    {icon:'🎮',type:'t-clip',typeLabel:'클립자료',title:'안전 보드게임판',sub:'안전 수칙 OX 보드게임',
     step:'MAIN', stepLabel:'전개', stepDesc:'게임으로 안전 수칙을 익혀요'},
    {icon:'📝',type:'t-sheet',typeLabel:'학습지',title:'안전 퀴즈 학습지',sub:'O/X 퀴즈 + 상황별 대처법',
     step:'MAIN', stepLabel:'전개', stepDesc:'퀴즈로 안전 지식을 점검해요'},
    {icon:'🦺',type:'t-sheet',typeLabel:'활동지',title:'나만의 안전 수칙 활동지',sub:'내가 정하는 안전 약속 3가지',
     step:'CLOSE', stepLabel:'마무리', stepDesc:'스스로 안전 약속을 만들어 실천해요'},
    {icon:'📬',type:'t-doc',typeLabel:'가정통신문',title:'안전 수칙 가정통신문',sub:'가정 안전 점검 체크리스트',
     step:'HOME', stepLabel:'가정연계', stepDesc:'가정에서 함께하는 안전 점검 활동'},
    {icon:'📋',type:'t-plan',typeLabel:'활동계획안',title:'안전교육 수업 시나리오',sub:'혼합연령 · 3월 · 30분 교사용 스크립트',
     step:'PLAN', stepLabel:'활동계획', stepDesc:'전체 흐름을 한눈에 보는 교사 가이드'} ],

  // 5: 신체 표현 & 리듬 음악 ← 기승전결 예시
  [ {icon:'🎵',type:'t-clip',typeLabel:'클립자료',title:'음악 활동 악보',sub:'율동 3곡 악보 · 음원 QR 포함',
     step:'INTRO', stepLabel:'도입', stepDesc:'악보를 보며 곡을 듣고 리듬감을 느껴요'},
    {icon:'🕺',type:'t-clip',typeLabel:'클립자료',title:'신체 표현 카드',sub:'동작 그림 카드 16종',
     step:'MAIN', stepLabel:'전개', stepDesc:'카드 동작을 따라 하며 다 함께 춤을 춰요'},
    {icon:'📋',type:'t-plan',typeLabel:'활동계획안',title:'신체표현 활동계획안',sub:'누리과정 연계 · 4세 상세 가이드',
     step:'MAIN', stepLabel:'전개', stepDesc:'계획안을 바탕으로 수업을 디테일하게 운영해요'},
    {icon:'📝',type:'t-sheet',typeLabel:'학습지',title:'리듬 악기 학습지',sub:'악기 이름·그림·소리 특징 잇기',
     step:'CLOSE', stepLabel:'마무리', stepDesc:'오늘 배운 리듬과 악기를 학습지로 정리해요'},
    {icon:'📬',type:'t-doc',typeLabel:'가정통신문',title:'음악활동 가정통신문',sub:'가정 연계 율동 영상 QR 안내',
     step:'HOME', stepLabel:'가정연계', stepDesc:'집에서도 함께 율동하는 가정 연계 활동'},
    {icon:'🗺️',type:'t-plan',typeLabel:'활동계획안',title:'수업 플로우 시나리오',sub:'4세 · 6월 · 40분 교사용 스크립트',
     step:'PLAN', stepLabel:'활동계획', stepDesc:'전체 흐름을 한눈에 보는 교사 가이드'} ],

  // 6: 가을 낙엽 미술
  [ {icon:'🍂',type:'t-clip',typeLabel:'클립자료',title:'가을 자연물 탐색 카드',sub:'낙엽·열매·씨앗 사진·이름 카드',
     step:'INTRO', stepLabel:'도입', stepDesc:'카드로 가을 자연물을 탐색해요'},
    {icon:'🎨',type:'t-sheet',typeLabel:'활동지',title:'낙엽 콜라주 활동지',sub:'배경 도안 4종 + 꾸미기 재료 안내',
     step:'MAIN', stepLabel:'전개', stepDesc:'낙엽과 자연물로 나만의 작품을 만들어요'},
    {icon:'✂️',type:'t-sheet',typeLabel:'활동지',title:'자연물 공예 안내',sub:'도토리·솔방울 공예 단계별 사진',
     step:'MAIN', stepLabel:'전개', stepDesc:'단계별 사진을 보며 공예 작품을 완성해요'},
    {icon:'📝',type:'t-sheet',typeLabel:'학습지',title:'가을 자연 관찰 학습지',sub:'색변화·질감·냄새 관찰 기록',
     step:'CLOSE', stepLabel:'마무리', stepDesc:'오감으로 느낀 가을을 기록해요'},
    {icon:'📬',type:'t-doc',typeLabel:'가정통신문',title:'자연물 수집 안내문',sub:'낙엽·열매 가져오기 협조 요청',
     step:'HOME', stepLabel:'가정연계', stepDesc:'가족과 함께 자연물을 수집하는 과제'},
    {icon:'📋',type:'t-plan',typeLabel:'활동계획안',title:'낙엽 미술 수업 시나리오',sub:'7세 · 9월 · 1시간 교사용 스크립트',
     step:'PLAN', stepLabel:'활동계획', stepDesc:'전체 흐름을 한눈에 보는 교사 가이드'} ],

  // 7: 할로윈 역할놀이
  [ {icon:'🎃',type:'t-clip',typeLabel:'클립자료',title:'할로윈 역할 카드',sub:'캐릭터 카드 8종 · 역할 설명 포함',
     step:'INTRO', stepLabel:'도입', stepDesc:'역할 카드를 뽑아 캐릭터를 정해요'},
    {icon:'✂️',type:'t-sheet',typeLabel:'활동지',title:'의상 꾸미기 도안',sub:'머리띠·망토·마스크 종이 꾸미기',
     step:'MAIN', stepLabel:'전개', stepDesc:'도안으로 나만의 할로윈 의상을 만들어요'},
    {icon:'💬',type:'t-clip',typeLabel:'클립자료',title:'영어 표현 카드',sub:'Trick or Treat 등 12문장',
     step:'MAIN', stepLabel:'전개', stepDesc:'카드를 보며 영어 표현을 역할극에 써요'},
    {icon:'📝',type:'t-sheet',typeLabel:'학습지',title:'할로윈 이야기 학습지',sub:'오늘 역할극 스토리 그리기·쓰기',
     step:'CLOSE', stepLabel:'마무리', stepDesc:'내가 만든 이야기를 그림으로 기록해요'},
    {icon:'📬',type:'t-doc',typeLabel:'가정통신문',title:'할로윈 행사 안내문',sub:'행사 일정·간단 소품 준비물',
     step:'HOME', stepLabel:'가정연계', stepDesc:'가정에서 함께 소품을 준비하는 과제'},
    {icon:'📋',type:'t-plan',typeLabel:'활동계획안',title:'할로윈 수업 시나리오',sub:'5세 · 10월 · 1시간 교사용 스크립트',
     step:'PLAN', stepLabel:'활동계획', stepDesc:'전체 흐름을 한눈에 보는 교사 가이드'} ],
];


const allMaterials = [
  {icon:'📋',name:'활동계획안 상세본'},{icon:'🎮',name:'게임 규칙지 / 미션지'},
  {icon:'✂️',name:'컷도안'},{icon:'📝',name:'학습지'},
  {icon:'🎨',name:'활동지'},{icon:'📬',name:'가정통신문'},
  {icon:'🏠',name:'가정연계문'},{icon:'🗺️',name:'수업 플로우 시나리오'}
];

let _currentPreviewIdx=0; let selectedTopic='', currentAge='5세', currentMonth='3월', currentTime='1시간';
let currentPoints=1240;

/* ── 카드별 미리보기 자료 정의 ─────────────────────── */
const PREVIEW_ITEMS = [
  [{icon:'📋',title:'활동계획안 상세본',sub:'누리과정 연계 · 5세 · 3월'},{icon:'🎮',title:'게임 규칙지 / 미션지',sub:'협동 게임 2종 포함'},{icon:'✂️',title:'컷도안',sub:'친구 소개 카드 도안'}],
  [{icon:'🌱',title:'씨앗 관찰 일지',sub:'4주 기록 학습지'},{icon:'📬',title:'가정통신문',sub:'텃밭 활동 안내'},{icon:'🗺️',title:'수업 플로우 시나리오',sub:'교사용 진행 스크립트'}],
  [{icon:'📋',title:'활동계획안 상세본',sub:'누리과정 연계 · 6세'},{icon:'🎯',title:'미션 카드 세트',sub:'팀별 협동 미션 12종'},{icon:'🏠',title:'가정연계문',sub:'협동 활동 연계 안내'}],
  [{icon:'🎭',title:'감정 표정 카드',sub:'감정 어휘 카드 20종'},{icon:'📝',title:'역할극 대본',sub:'5가지 상황 시나리오'},{icon:'🎨',title:'활동지',sub:'감정 그리기 워크시트'}],
  [{icon:'🦺',title:'안전 교육 자료',sub:'교통·소방·감염 3종'},{icon:'🎮',title:'안전 보드게임판',sub:'출력용 게임 자료'},{icon:'📬',title:'가정통신문',sub:'안전 수칙 안내'}],
  [{icon:'🎵',title:'음악 활동 악보',sub:'율동 3곡 포함'},{icon:'🕺',title:'신체 표현 카드',sub:'동작 그림 카드 16종'},{icon:'📋',title:'활동계획안 상세본',sub:'누리과정 연계 · 4세'}],
  [{icon:'🍂',title:'낙엽 콜라주 도안',sub:'배경 도안 4종'},{icon:'🎨',title:'자연물 공예 안내',sub:'단계별 사진 설명'},{icon:'📬',title:'가정통신문',sub:'자연물 수집 협조 안내'}],
  [{icon:'🎃',title:'할로윈 역할 카드',sub:'캐릭터 카드 8종'},{icon:'💬',title:'영어 표현 카드',sub:'Trick or Treat 등 12문장'},{icon:'✂️',title:'의상 꾸미기 도안',sub:'종이 꾸미기 세트'}],
];


import type { CardLanguage } from "@/types";

export type UILocale = CardLanguage;

type TranslationKeys = {
  appName: string;
  appTagline: string;
  selectLanguage: string;
  selectLanguageDesc: string;
  trainerName: string;
  trainerNamePlaceholder: string;
  startJourney: string;
  myCollection: string;
  myDeck: string;
  battleLobby: string;
  settings: string;
  uploadCard: string;
  uploadCardDesc: string;
  cardName: string;
  cardType: string;
  hp: string;
  energyType: string;
  attackName: string;
  damage: string;
  energyCost: string;
  addAttack: string;
  saveCard: string;
  cancel: string;
  noCards: string;
  noCardsDesc: string;
  deleteCard: string;
  deckBuilder: string;
  deckBuilderDesc: string;
  cardsInDeck: string;
  minDeckSize: string;
  saveDeck: string;
  findOpponent: string;
  findOpponentDesc: string;
  searching: string;
  searchingDesc: string;
  cancelSearch: string;
  matched: string;
  onlineTrainers: string;
  sameLanguageOnly: string;
  battle: string;
  yourTurn: string;
  opponentTurn: string;
  attack: string;
  retreat: string;
  pass: string;
  prizeCards: string;
  activePokemon: string;
  bench: string;
  hand: string;
  youWin: string;
  youLose: string;
  backToLobby: string;
  waitingForOpponent: string;
  ready: string;
  notReady: string;
  language: string;
  rarity: string;
  setName: string;
  pokemon: string;
  trainer: string;
  energy: string;
  addToDeck: string;
  removeFromDeck: string;
  battleLog: string;
  connected: string;
  disconnected: string;
  opponentDisconnected: string;
  scanCard: string;
  scanCardDesc: string;
  liveCamera: string;
  pointAtCard: string;
  tapToScan: string;
  cardsScanned: string;
  opponentLive: string;
  yourLive: string;
  showCardToOpponent: string;
  waitingOpponentMove: string;
  turn: string;
  deck: string;
  attachEnergy: string;
  playToBench: string;
  selectBenchPokemon: string;
  tapBenchToPromote: string;
  chooseEnergyTarget: string;
  energyAttached: string;
};

const zhTW: TranslationKeys = {
  appName: "寶可夢對戰中心",
  appTagline: "用電話鏡頭 live 拍住真實卡牌，同全球訓練員即時對戰",
  selectLanguage: "選擇卡牌語言",
  selectLanguageDesc: "你會同使用相同語言卡牌嘅訓練員配對對戰",
  trainerName: "訓練員名稱",
  trainerNamePlaceholder: "輸入你嘅訓練員名稱",
  startJourney: "開始冒險",
  myCollection: "我的卡冊",
  myDeck: "組建牌組",
  battleLobby: "對戰大廳",
  settings: "設定",
  uploadCard: "Live 掃描卡牌",
  uploadCardDesc: "用鏡頭對準你嘅真實寶可夢卡牌，一按即掃描",
  cardName: "卡牌名稱",
  cardType: "卡牌類型",
  hp: "HP",
  energyType: "屬性",
  attackName: "招式名稱",
  damage: "傷害",
  energyCost: "能量消耗",
  addAttack: "新增招式",
  saveCard: "儲存卡牌",
  cancel: "取消",
  noCards: "未有卡牌",
  noCardsDesc: "打開鏡頭，對準你嘅第一張真實卡牌開始掃描！",
  deleteCard: "刪除",
  deckBuilder: "牌組編輯",
  deckBuilderDesc: "用鏡頭掃描卡牌，揀至少 6 張寶可夢組成牌組（對戰時自動加入能量卡）",
  cardsInDeck: "牌組卡牌",
  minDeckSize: "官方規則：最少需要 6 張寶可夢卡（對戰牌組 40 張含能量卡）",
  saveDeck: "儲存牌組",
  findOpponent: "尋找對手",
  findOpponentDesc: "配對相同語言卡牌嘅全球訓練員",
  searching: "搜尋對手中...",
  searchingDesc: "正在為你配對使用相同語言卡牌嘅訓練員",
  cancelSearch: "取消搜尋",
  matched: "配對成功！",
  onlineTrainers: "在線訓練員",
  sameLanguageOnly: "只會配對相同語言卡牌",
  battle: "對戰",
  yourTurn: "你嘅回合",
  opponentTurn: "對手回合",
  attack: "攻擊",
  retreat: "撤退",
  pass: "結束回合",
  prizeCards: "獎賞卡",
  activePokemon: "戰鬥寶可夢",
  bench: "備戰區",
  hand: "手牌",
  youWin: "你贏咗！",
  youLose: "你輸咗",
  backToLobby: "返回大廳",
  waitingForOpponent: "等待對手...",
  ready: "準備好",
  notReady: "未準備",
  language: "語言",
  rarity: "稀有度",
  setName: "系列",
  pokemon: "寶可夢",
  trainer: "訓練家",
  energy: "能量",
  addToDeck: "加入牌組",
  removeFromDeck: "移出牌組",
  battleLog: "對戰記錄",
  connected: "已連線",
  disconnected: "已斷線",
  opponentDisconnected: "對手已斷線",
  scanCard: "Live 掃描",
  scanCardDesc: "用鏡頭對準卡牌，一按掃描加入卡冊",
  liveCamera: "實況鏡頭",
  pointAtCard: "將卡牌放入框內，對準鏡頭",
  tapToScan: "按下圓形按鈕掃描卡牌",
  cardsScanned: "張已掃描",
  opponentLive: "對手實況",
  yourLive: "你嘅實況",
  showCardToOpponent: "將你嘅卡牌對準鏡頭，對手會即時見到",
  waitingOpponentMove: "等待對手出招…",
  turn: "回合",
  deck: "牌庫",
  attachEnergy: "附加能量",
  playToBench: "放上備戰區",
  selectBenchPokemon: "請選擇備戰區寶可夢上場！",
  tapBenchToPromote: "點擊備戰區寶可夢派上场",
  chooseEnergyTarget: "選擇附加能量嘅目標",
  energyAttached: "已附加能量",
};

const zhCN: TranslationKeys = {
  ...zhTW,
  appName: "宝可梦对战中心",
  selectLanguage: "选择卡牌语言",
  selectLanguageDesc: "你会与使用相同语言卡牌的训练师配对对战",
  trainerName: "训练师名称",
  trainerNamePlaceholder: "输入你的训练师名称",
  startJourney: "开始冒险",
  myCollection: "我的卡册",
  myDeck: "组建牌组",
  battleLobby: "对战大厅",
  settings: "设置",
  uploadCard: "Live 扫描卡牌",
  uploadCardDesc: "用镜头对准真实宝可梦卡牌，一键扫描",
  cardName: "卡牌名称",
  cardType: "卡牌类型",
  hp: "HP",
  energyType: "属性",
  attackName: "招式名称",
  damage: "伤害",
  energyCost: "能量消耗",
  addAttack: "新增招式",
  saveCard: "保存卡牌",
  cancel: "取消",
  noCards: "暂无卡牌",
  noCardsDesc: "打开镜头，对准第一张真实卡牌开始扫描！",
  deleteCard: "删除",
  deckBuilder: "牌组编辑",
  deckBuilderDesc: "用镜头扫描卡牌，选择至少 6 张宝可梦（对战时自动加入能量卡）",
  cardsInDeck: "牌组卡牌",
  minDeckSize: "官方规则：最少需要 6 张宝可梦卡（对战牌组 40 张含能量卡）",
  saveDeck: "保存牌组",
  findOpponent: "寻找对手",
  findOpponentDesc: "配对相同语言卡牌的全球训练师",
  searching: "搜索对手中...",
  searchingDesc: "正在为你配对使用相同语言卡牌的训练师",
  cancelSearch: "取消搜索",
  matched: "配对成功！",
  onlineTrainers: "在线训练师",
  sameLanguageOnly: "只会配对相同语言卡牌",
  battle: "对战",
  yourTurn: "你的回合",
  opponentTurn: "对手回合",
  attack: "攻击",
  retreat: "撤退",
  pass: "结束回合",
  prizeCards: "奖赏卡",
  activePokemon: "战斗宝可梦",
  bench: "备战区",
  hand: "手牌",
  youWin: "你赢了！",
  youLose: "你输了",
  backToLobby: "返回大厅",
  waitingForOpponent: "等待对手...",
  ready: "准备好",
  notReady: "未准备",
  language: "语言",
  rarity: "稀有度",
  setName: "系列",
  pokemon: "宝可梦",
  trainer: "训练家",
  energy: "能量",
  addToDeck: "加入牌组",
  removeFromDeck: "移出牌组",
  battleLog: "对战记录",
  connected: "已连接",
  disconnected: "已断开",
  opponentDisconnected: "对手已断开",
  scanCard: "Live 扫描",
  scanCardDesc: "用镜头对准卡牌，一键扫描",
  liveCamera: "实况镜头",
  pointAtCard: "将卡牌放入框内，对准镜头",
  tapToScan: "按下圆形按钮扫描卡牌",
  cardsScanned: "张已扫描",
  opponentLive: "对手实况",
  yourLive: "你的实况",
  showCardToOpponent: "将卡牌对准镜头，对手会实时看到",
  waitingOpponentMove: "等待对手出招…",
  appTagline: "用手机镜头 live 拍摄真实卡牌，与全球训练师实时对战",
};

const ja: TranslationKeys = {
  appName: "ポケモン対戦センター",
  appTagline: "スマホカメラで実物カードをライブ撮影し、世界中のトレーナーとリアルタイム対戦",
  selectLanguage: "カード言語を選択",
  selectLanguageDesc: "同じ言語のカードを使うトレーナーとマッチングします",
  trainerName: "トレーナー名",
  trainerNamePlaceholder: "トレーナー名を入力",
  startJourney: "冒険を始める",
  myCollection: "コレクション",
  myDeck: "デッキ構築",
  battleLobby: "対戦ロビー",
  settings: "設定",
  uploadCard: "Live スキャン",
  uploadCardDesc: "カメラで実物カードをスキャン",
  cardName: "カード名",
  cardType: "カードタイプ",
  hp: "HP",
  energyType: "タイプ",
  attackName: "わざ名",
  damage: "ダメージ",
  energyCost: "エネルギーコスト",
  addAttack: "わざを追加",
  saveCard: "カードを保存",
  cancel: "キャンセル",
  noCards: "カードがありません",
  noCardsDesc: "カメラを開いて最初のカードをスキャンしましょう！",
  deleteCard: "削除",
  deckBuilder: "デッキ編集",
  deckBuilderDesc: "カメラでスキャン、最低6枚のポケモン（エネルギーは自動追加）",
  cardsInDeck: "デッキ枚数",
  minDeckSize: "公式ルール：ポケモン6枚以上（40枚デッキにエネルギー自動追加）",
  saveDeck: "デッキを保存",
  findOpponent: "対戦相手を探す",
  findOpponentDesc: "同じ言語カードのトレーナーとマッチング",
  searching: "対戦相手を検索中...",
  searchingDesc: "同じ言語カードのトレーナーを探しています",
  cancelSearch: "検索をキャンセル",
  matched: "マッチング成功！",
  onlineTrainers: "オンライントレーナー",
  sameLanguageOnly: "同じ言語カードのみマッチング",
  battle: "対戦",
  yourTurn: "あなたのターン",
  opponentTurn: "相手のターン",
  attack: "攻撃",
  retreat: "にげる",
  pass: "ターン終了",
  prizeCards: "サイド",
  activePokemon: "バトルポケモン",
  bench: "ベンチ",
  hand: "手札",
  youWin: "勝利！",
  youLose: "敗北",
  backToLobby: "ロビーに戻る",
  waitingForOpponent: "相手を待っています...",
  ready: "準備完了",
  notReady: "未準備",
  language: "言語",
  rarity: "レアリティ",
  setName: "シリーズ",
  pokemon: "ポケモン",
  trainer: "トレーナー",
  energy: "エネルギー",
  addToDeck: "デッキに追加",
  removeFromDeck: "デッキから外す",
  battleLog: "対戦ログ",
  connected: "接続済み",
  disconnected: "切断",
  opponentDisconnected: "相手が切断しました",
  scanCard: "Live スキャン",
  scanCardDesc: "カメラをカードに向けてタップでスキャン",
  liveCamera: "ライブカメラ",
  pointAtCard: "カードを枠内に合わせてください",
  tapToScan: "ボタンをタップしてスキャン",
  cardsScanned: "枚スキャン済み",
  opponentLive: "相手のライブ",
  yourLive: "あなたのライブ",
  showCardToOpponent: "カードをカメラに向けると相手にリアルタイムで見えます",
  waitingOpponentMove: "相手の手番を待っています…",
  turn: "ターン",
  deck: "山札",
  attachEnergy: "エネルギー付け",
  playToBench: "ベンチに出す",
  selectBenchPokemon: "ベンチからポケモンを出してください！",
  tapBenchToPromote: "ベンチのポケモンをタップして出す",
  chooseEnergyTarget: "エネルギーを付けるポケモンを選択",
  energyAttached: "エネルギー付け済み",
};

const en: TranslationKeys = {
  appName: "Pokémon Battle Hub",
  appTagline: "Use your phone camera to show real cards and battle trainers worldwide live",
  selectLanguage: "Select Card Language",
  selectLanguageDesc: "You'll be matched with trainers using cards in the same language",
  trainerName: "Trainer Name",
  trainerNamePlaceholder: "Enter your trainer name",
  startJourney: "Start Adventure",
  myCollection: "My Collection",
  myDeck: "Build Deck",
  battleLobby: "Battle Lobby",
  settings: "Settings",
  uploadCard: "Live Scan Card",
  uploadCardDesc: "Point camera at your real Pokémon card to scan",
  cardName: "Card Name",
  cardType: "Card Type",
  hp: "HP",
  energyType: "Type",
  attackName: "Attack Name",
  damage: "Damage",
  energyCost: "Energy Cost",
  addAttack: "Add Attack",
  saveCard: "Save Card",
  cancel: "Cancel",
  noCards: "No Cards Yet",
  noCardsDesc: "Open camera and scan your first real card!",
  deleteCard: "Delete",
  deckBuilder: "Deck Builder",
  deckBuilderDesc: "Scan at least 6 Pokémon with camera (energy cards added automatically)",
  cardsInDeck: "Cards in Deck",
  minDeckSize: "Official rules: min 6 Pokémon cards (40-card deck with energy)",
  saveDeck: "Save Deck",
  findOpponent: "Find Opponent",
  findOpponentDesc: "Match with global trainers using the same language cards",
  searching: "Searching for opponent...",
  searchingDesc: "Finding a trainer with matching language cards",
  cancelSearch: "Cancel Search",
  matched: "Match Found!",
  onlineTrainers: "Online Trainers",
  sameLanguageOnly: "Same language cards only",
  battle: "Battle",
  yourTurn: "Your Turn",
  opponentTurn: "Opponent's Turn",
  attack: "Attack",
  retreat: "Retreat",
  pass: "End Turn",
  prizeCards: "Prize Cards",
  activePokemon: "Active Pokémon",
  bench: "Bench",
  hand: "Hand",
  youWin: "You Win!",
  youLose: "You Lose",
  backToLobby: "Back to Lobby",
  waitingForOpponent: "Waiting for opponent...",
  ready: "Ready",
  notReady: "Not Ready",
  language: "Language",
  rarity: "Rarity",
  setName: "Set",
  pokemon: "Pokémon",
  trainer: "Trainer",
  energy: "Energy",
  addToDeck: "Add to Deck",
  removeFromDeck: "Remove from Deck",
  battleLog: "Battle Log",
  connected: "Connected",
  disconnected: "Disconnected",
  opponentDisconnected: "Opponent disconnected",
  scanCard: "Live Scan",
  scanCardDesc: "Point camera at your card and tap to scan",
  liveCamera: "Live Camera",
  pointAtCard: "Align your card within the frame",
  tapToScan: "Tap the button to scan your card",
  cardsScanned: "cards scanned",
  opponentLive: "Opponent Live",
  yourLive: "Your Live",
  showCardToOpponent: "Point your card at the camera — opponent sees it live",
  waitingOpponentMove: "Waiting for opponent's move…",
  turn: "Turn",
  deck: "Deck",
  attachEnergy: "Attach Energy",
  playToBench: "Play to Bench",
  selectBenchPokemon: "Choose a Benched Pokémon!",
  tapBenchToPromote: "Tap a Benched Pokémon to send out",
  chooseEnergyTarget: "Choose where to attach Energy",
  energyAttached: "Energy attached this turn",
};

const ko: TranslationKeys = {
  appName: "포켓몬 배틀 허브",
  appTagline: "휴대폰 카메라로 실물 카드를 라이브 촬영하며 전 세계 트레이너와 실시간 대전",
  selectLanguage: "카드 언어 선택",
  selectLanguageDesc: "같은 언어 카드를 사용하는 트레이너와 매칭됩니다",
  trainerName: "트레이너 이름",
  trainerNamePlaceholder: "트레이너 이름을 입력하세요",
  startJourney: "모험 시작",
  myCollection: "내 컬렉션",
  myDeck: "덱 구성",
  battleLobby: "배틀 로비",
  settings: "설정",
  uploadCard: "Live 스캔",
  uploadCardDesc: "카메라로 실물 포켓몬 카드 스캔",
  cardName: "카드 이름",
  cardType: "카드 유형",
  hp: "HP",
  energyType: "타입",
  attackName: "기술 이름",
  damage: "데미지",
  energyCost: "에너지 비용",
  addAttack: "기술 추가",
  saveCard: "카드 저장",
  cancel: "취소",
  noCards: "카드 없음",
  noCardsDesc: "카메라를 열고 첫 번째 카드를 스캔하세요!",
  deleteCard: "삭제",
  deckBuilder: "덱 편집",
  deckBuilderDesc: "카메라로 최소 6장 포켓몬 스캔 (에너지 카드 자동 추가)",
  cardsInDeck: "덱 카드 수",
  minDeckSize: "공식 규칙: 포켓몬 6장 이상 (40장 덱에 에너지 자동 추가)",
  saveDeck: "덱 저장",
  findOpponent: "상대 찾기",
  findOpponentDesc: "같은 언어 카드의 글로벌 트레이너와 매칭",
  searching: "상대 검색 중...",
  searchingDesc: "같은 언어 카드의 트레이너를 찾고 있습니다",
  cancelSearch: "검색 취소",
  matched: "매칭 성공!",
  onlineTrainers: "온라인 트레이너",
  sameLanguageOnly: "같은 언어 카드만 매칭",
  battle: "대전",
  yourTurn: "내 턴",
  opponentTurn: "상대 턴",
  attack: "공격",
  retreat: "후퇴",
  pass: "턴 종료",
  prizeCards: "프라이즈",
  activePokemon: "배틀 포켓몬",
  bench: "벤치",
  hand: "패",
  youWin: "승리!",
  youLose: "패배",
  backToLobby: "로비로 돌아가기",
  waitingForOpponent: "상대를 기다리는 중...",
  ready: "준비 완료",
  notReady: "미준비",
  language: "언어",
  rarity: "레어도",
  setName: "시리즈",
  pokemon: "포켓몬",
  trainer: "트레이너",
  energy: "에너지",
  addToDeck: "덱에 추가",
  removeFromDeck: "덱에서 제거",
  battleLog: "배틀 로그",
  connected: "연결됨",
  disconnected: "연결 끊김",
  opponentDisconnected: "상대가 연결을 끊었습니다",
  scanCard: "Live 스캔",
  scanCardDesc: "카메라를 카드에 맞추고 탭하여 스캔",
  liveCamera: "라이브 카메라",
  pointAtCard: "카드를 프레임 안에 맞춰주세요",
  tapToScan: "버튼을 눌러 카드 스캔",
  cardsScanned: "장 스캔됨",
  opponentLive: "상대 라이브",
  yourLive: "내 라이브",
  showCardToOpponent: "카드를 카메라에 비추면 상대가 실시간으로 봅니다",
  waitingOpponentMove: "상대의 행동을 기다리는 중…",
  turn: "턴",
  deck: "덱",
  attachEnergy: "에너지 부착",
  playToBench: "벤치에 내려놓기",
  selectBenchPokemon: "벤치 포켓몬을 선택하세요!",
  tapBenchToPromote: "벤치 포켓몬을 탭하여보내기",
  chooseEnergyTarget: "에너지를 부착할 포켓몬 선택",
  energyAttached: "에너지 부착 완료",
};

export const translations: Record<UILocale, TranslationKeys> = {
  "zh-TW": zhTW,
  "zh-CN": zhCN,
  ja,
  en,
  ko,
};

export function t(locale: UILocale, key: keyof TranslationKeys): string {
  return translations[locale][key];
}

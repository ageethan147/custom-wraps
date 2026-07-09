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
};

const zhTW: TranslationKeys = {
  appName: "寶可夢對戰中心",
  appTagline: "上傳你嘅真實卡牌，同全球訓練員即時對戰",
  selectLanguage: "選擇卡牌語言",
  selectLanguageDesc: "你會同使用相同語言卡牌嘅訓練員配對對戰",
  trainerName: "訓練員名稱",
  trainerNamePlaceholder: "輸入你嘅訓練員名稱",
  startJourney: "開始冒險",
  myCollection: "我的卡冊",
  myDeck: "組建牌組",
  battleLobby: "對戰大廳",
  settings: "設定",
  uploadCard: "上傳卡牌",
  uploadCardDesc: "影相或上傳你嘅真實寶可夢卡牌",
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
  noCardsDesc: "上傳你嘅第一張真實卡牌開始收集！",
  deleteCard: "刪除",
  deckBuilder: "牌組編輯",
  deckBuilderDesc: "從卡冊揀選卡牌組成對戰牌組（最少 3 張）",
  cardsInDeck: "牌組卡牌",
  minDeckSize: "最少需要 3 張卡牌",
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
};

const zhCN: TranslationKeys = {
  ...zhTW,
  appName: "宝可梦对战中心",
  appTagline: "上传你的真实卡牌，与全球训练师实时对战",
  selectLanguage: "选择卡牌语言",
  selectLanguageDesc: "你会与使用相同语言卡牌的训练师配对对战",
  trainerName: "训练师名称",
  trainerNamePlaceholder: "输入你的训练师名称",
  startJourney: "开始冒险",
  myCollection: "我的卡册",
  myDeck: "组建牌组",
  battleLobby: "对战大厅",
  settings: "设置",
  uploadCard: "上传卡牌",
  uploadCardDesc: "拍照或上传你的真实宝可梦卡牌",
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
  noCardsDesc: "上传你的第一张真实卡牌开始收集！",
  deleteCard: "删除",
  deckBuilder: "牌组编辑",
  deckBuilderDesc: "从卡册选择卡牌组成对战牌组（最少 3 张）",
  cardsInDeck: "牌组卡牌",
  minDeckSize: "最少需要 3 张卡牌",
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
};

const ja: TranslationKeys = {
  appName: "ポケモン対戦センター",
  appTagline: "実物カードを登録して、世界中のトレーナーとリアルタイム対戦",
  selectLanguage: "カード言語を選択",
  selectLanguageDesc: "同じ言語のカードを使うトレーナーとマッチングします",
  trainerName: "トレーナー名",
  trainerNamePlaceholder: "トレーナー名を入力",
  startJourney: "冒険を始める",
  myCollection: "コレクション",
  myDeck: "デッキ構築",
  battleLobby: "対戦ロビー",
  settings: "設定",
  uploadCard: "カード登録",
  uploadCardDesc: "実物のポケモンカードを撮影またはアップロード",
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
  noCardsDesc: "最初の実物カードを登録してコレクションを始めましょう！",
  deleteCard: "削除",
  deckBuilder: "デッキ編集",
  deckBuilderDesc: "コレクションから対戦デッキを構築（最低3枚）",
  cardsInDeck: "デッキ枚数",
  minDeckSize: "最低3枚必要です",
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
};

const en: TranslationKeys = {
  appName: "Pokémon Battle Hub",
  appTagline: "Upload your real cards and battle trainers worldwide in real-time",
  selectLanguage: "Select Card Language",
  selectLanguageDesc: "You'll be matched with trainers using cards in the same language",
  trainerName: "Trainer Name",
  trainerNamePlaceholder: "Enter your trainer name",
  startJourney: "Start Adventure",
  myCollection: "My Collection",
  myDeck: "Build Deck",
  battleLobby: "Battle Lobby",
  settings: "Settings",
  uploadCard: "Upload Card",
  uploadCardDesc: "Photo or upload your real Pokémon cards",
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
  noCardsDesc: "Upload your first real card to start collecting!",
  deleteCard: "Delete",
  deckBuilder: "Deck Builder",
  deckBuilderDesc: "Select cards from your collection to build a battle deck (min 3 cards)",
  cardsInDeck: "Cards in Deck",
  minDeckSize: "Minimum 3 cards required",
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
};

const ko: TranslationKeys = {
  appName: "포켓몬 배틀 허브",
  appTagline: "실물 카드를 등록하고 전 세계 트레이너와 실시간 대전",
  selectLanguage: "카드 언어 선택",
  selectLanguageDesc: "같은 언어 카드를 사용하는 트레이너와 매칭됩니다",
  trainerName: "트레이너 이름",
  trainerNamePlaceholder: "트레이너 이름을 입력하세요",
  startJourney: "모험 시작",
  myCollection: "내 컬렉션",
  myDeck: "덱 구성",
  battleLobby: "배틀 로비",
  settings: "설정",
  uploadCard: "카드 등록",
  uploadCardDesc: "실물 포켓몬 카드를 촬영하거나 업로드",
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
  noCardsDesc: "첫 번째 실물 카드를 등록하여 컬렉션을 시작하세요!",
  deleteCard: "삭제",
  deckBuilder: "덱 편집",
  deckBuilderDesc: "컬렉션에서 대전 덱 구성 (최소 3장)",
  cardsInDeck: "덱 카드 수",
  minDeckSize: "최소 3장 필요",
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

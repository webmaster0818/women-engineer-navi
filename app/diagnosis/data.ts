// 診断の質問・点数・各社の説明（診断本体と、ページの「点数の付け方」表で共用）
export type Key =
  | "workport"
  | "reworks"
  | "typewoman"
  | "levtech"
  | "recruit"
  | "doda"
  | "geekly"
  | "green"
  | "techgo";

export const AGENTS: Record<
  Key,
  { name: string; tagline: string; href: string; reason: string; accent: string }
> = {
  workport: {
    name: "ワークポート",
    tagline: "未経験からの育成に強い総合型",
    href: "/reviews/workport/",
    reason:
      "未経験からエンジニアを目指すあなたには、無料スクール「みんなのスクール」や東京都の女性ITエンジニア育成事業の受託実績を持つワークポートが向いています。学習から転職までを一貫して支援してもらえます。",
    accent: "#7c3a55",
  },
  reworks: {
    name: "ReWorks（リワークス）",
    tagline: "フルリモート求人に特化",
    href: "/reviews/reworks/",
    reason:
      "フルリモートで働きたいあなたには、フルリモート求人に特化したReWorksが向いています。場所に縛られない柔軟な働き方の求人を効率よく探せます。",
    accent: "#c15f47",
  },
  typewoman: {
    name: "type女性の転職エージェント",
    tagline: "女性専門の転職エージェント",
    href: "/reviews/type-woman/",
    reason:
      "女性ならではの相談（産休・育休、働き方）を重視するあなたには、女性の転職支援に長年取り組むtype女性の転職エージェントが向いています。ライフイベントを見据えたサポートが受けられます。",
    accent: "#7c3a55",
  },
  levtech: {
    name: "レバテックキャリア",
    tagline: "IT・Web特化で専門性が高い",
    href: "/reviews/levtech/",
    reason:
      "ITの専門性と年収アップを重視するあなたには、IT・Web領域に特化し技術理解の深いレバテックキャリアが向いています。スキルに見合った求人と年収交渉が期待できます。",
    accent: "#bd8a3c",
  },
  recruit: {
    name: "リクルートエージェント",
    tagline: "全業界・全職種の総合型",
    href: "/reviews/recruit-agent/",
    reason:
      "求人の選択肢を広げたいあなたには、全業界・全職種を扱うリクルートエージェントが向いています。公式サイトの求人数は公開約72万件・非公開約24万件（2026年11月30日時点）です。",
    accent: "#c15f47",
  },
  doda: {
    name: "doda（デューダ）",
    tagline: "エージェントとサイトを併用できる総合型",
    href: "/reviews/doda/",
    reason:
      "幅広い求人から総合的に比較したいあなたには、エージェントと転職サイトの両方の機能を持つ総合型のdodaが向いています。求人の紹介を受けながら、自分でも求人を探せます。",
    accent: "#7c3a55",
  },
  geekly: {
    name: "Geekly（ギークリー）",
    tagline: "IT・Web・ゲーム業界に特化",
    href: "/reviews/geekly/",
    reason:
      "ゲーム・エンタメ業界も視野に入れたいあなたには、IT・Web・ゲーム業界に特化したGeeklyが向いています。専門領域に強いアドバイザーから的確な紹介を受けられます。",
    accent: "#bd8a3c",
  },
  techgo: {
    name: "テックゴー（TechGo）",
    tagline: "年収交渉に強いIT特化型",
    href: "/reviews/techgo/",
    reason:
      "実務経験を活かして年収を上げたいあなたには、年収交渉に強みを持つIT特化型のテックゴーが向いています。平均年収アップ144万円（2026年3月実績）・年収アップ成功率86%（2026年3月実績）を公式サイトで公表しており、交渉を任せたい方の選択肢になります。",
    accent: "#bd8a3c",
  },
  green: {
    name: "Green（グリーン）",
    tagline: "IT業界のカジュアル転職",
    href: "/reviews/green/",
    reason:
      "自分のペースでカジュアルに探したいあなたには、IT業界のカジュアル転職に強いGreenが向いています。企業と直接やり取りしながら、気軽に情報収集を進められます。",
    accent: "#c15f47",
  },
};

export const QUESTIONS: {
  q: string;
  options: { label: string; scores: Partial<Record<Key, number>> }[];
}[] = [
  {
    q: "今のあなたの経験段階に近いのは？",
    options: [
      { label: "未経験からエンジニアを目指している", scores: { workport: 2, green: 1 } },
      { label: "実務経験があり、キャリアアップしたい", scores: { levtech: 2, recruit: 1, techgo: 1 } },
      { label: "ブランクがあり、復職・再挑戦したい", scores: { typewoman: 2, workport: 1 } },
    ],
  },
  {
    q: "エージェントに最も求めるサポートは？",
    options: [
      { label: "女性ならではの相談（産育・働き方）", scores: { typewoman: 2 } },
      { label: "IT・技術への深い理解", scores: { levtech: 2, geekly: 1 } },
      { label: "求人数・選択肢の多さ", scores: { recruit: 2, doda: 1 } },
    ],
  },
  {
    q: "希望する働き方に近いのは？",
    options: [
      { label: "フルリモート中心で働きたい", scores: { reworks: 2 } },
      { label: "ワークライフバランス重視（時短・柔軟）", scores: { typewoman: 1, reworks: 1 } },
      { label: "年収アップを最優先したい", scores: { levtech: 2, techgo: 2, recruit: 1 } },
    ],
  },
  {
    q: "興味のある領域は？",
    options: [
      { label: "Web系・自社開発サービス", scores: { green: 2, geekly: 1 } },
      { label: "ゲーム・エンタメ業界", scores: { geekly: 2 } },
      { label: "業界を問わず幅広く比較したい", scores: { doda: 2, recruit: 1 } },
    ],
  },
  {
    q: "転職活動の進め方の希望は？",
    options: [
      { label: "手厚く伴走してほしい", scores: { recruit: 1, typewoman: 1, workport: 1 } },
      { label: "自分のペースでカジュアルに", scores: { green: 2 } },
      { label: "専門特化のエージェントに任せたい", scores: { levtech: 1, geekly: 1, techgo: 1 } },
    ],
  },
  {
    q: "あなたの状況に最も近いのは？",
    options: [
      { label: "20代でキャリアの土台を作りたい", scores: { workport: 1, green: 1 } },
      { label: "30代で専門性・年収を高めたい", scores: { levtech: 2, techgo: 1 } },
      { label: "育児・家庭と両立したい", scores: { typewoman: 2, reworks: 1 } },
    ],
  },
  {
    q: "希望する勤務地・住まいの状況は？",
    options: [
      { label: "地方在住・Uターンで地元を離れず働きたい", scores: { reworks: 2, doda: 1 } },
      { label: "都市部で求人の選択肢を最大化したい", scores: { recruit: 2, doda: 1 } },
      { label: "場所にはこだわらず良い求人を探したい", scores: { green: 1, levtech: 1 } },
    ],
  },
  {
    q: "現在の就業状況に近いのは？",
    options: [
      { label: "在職中で、自分のペースで情報収集したい", scores: { green: 2, doda: 1 } },
      { label: "早く次を決めたい（離職中・期限がある）", scores: { recruit: 2, workport: 1 } },
      { label: "社会人経験が浅い（第二新卒・20代前半）", scores: { workport: 2, doda: 1 } },
    ],
  },
];

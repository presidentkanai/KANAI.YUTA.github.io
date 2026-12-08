// サイトに表示する文章とリンクをまとめたファイル。
// 文章を直したいときは、基本的にこのファイルだけ編集すれば大丈夫です。

export const site = {
  name: "Yuta Kanai",
  wordmark: "KANAI.YUTA",
  description: "Yuta Kanai Portfolio - Motorsport / Web3 / AI",
  badge: "CIT 2027",
  school: "千葉工業大学",
  department: "情報通信システム工学科",
  interests: ["Motorsport", "Web3", "AI"],
  intro:
    "千葉工業大学 情報通信システム工学科。モータースポーツの「速さ」とWeb3の「透明性」を融合させ、次世代のビジネスモデルを構築することに情熱を注いでいます。",
};

// メニューに並ぶページ。action はトップページのボタンに出る文言。
export const pages = [
  { name: "About Me", href: "/about", action: "経歴を見る" },
  { name: "Class", href: "/class", action: "学びを見る" },
  { name: "Main Project", href: "/othello", action: "作品を見る" },
  { name: "Vision", href: "/vision", action: "目標を見る" },
];

export const socials = [
  {
    name: "Instagram",
    handle: "@kanaiyuta_07",
    href: "https://www.instagram.com/kanaiyuta_07/",
  },
  { name: "X", handle: "@kanaiyuuta", href: "https://x.com/kanaiyuuta" },
  {
    name: "Facebook",
    handle: "Yuta Kanai",
    href: "https://www.facebook.com/profile.php?id=100074776384590",
  },
  {
    name: "GitHub",
    handle: "presidentkanai",
    href: "https://github.com/presidentkanai",
  },
];

// About Me の年表。planned: true は「これからの予定」。
export const timeline = [
  { date: "2005.07", title: "誕生", detail: "千葉県にて誕生。" },
  {
    date: "2015.04",
    title: "陸上を始める",
    detail: "短距離走を中心に、スポーツの基礎と精神力を養う。",
  },
  {
    date: "2021.04",
    title: "高校入学",
    detail: "プログラミングや技術への興味が深まった時期。",
  },
  {
    date: "2024.03",
    title: "高校卒業",
    detail: "仲間と共に成長した3年間を終える。",
  },
  {
    date: "2024.04",
    title: "千葉工業大学入学",
    detail: "情報通信システム工学科にて、Web3やAIの研究をスタート。",
  },
  {
    date: "2028.03",
    title: "卒業予定",
    detail: "技術を武器に社会へ貢献することを目指して邁進中。",
    planned: true,
  },
];

export const academic = {
  school: "千葉工業大学 (CIT)",
  period: "2024 – 2028 (Expected)",
  detail:
    "情報通信システム工学科。ネットワーク、データ通信、人工知能の基礎を幅広く学んでいます。",
  focus: [
    "機械学習を用いたゲームエンジンの構築",
    "Web3技術による車検証NFT（Vehicle Inspection NFT）の試作",
    "次世代モータースポーツビジネスのロードマップ作成",
  ],
};

export const projects = [
  {
    id: "nft",
    title: "Vehicle Inspection NFT",
    description:
      "ERC721とIPFSを活用し、車検証や資産情報を改ざん不可能な形で安全に管理するシステム。Web3技術を実社会のインフラに統合する試みです。",
    tags: ["Solidity", "Next.js", "IPFS", "ERC721"],
  },
  {
    id: "othello",
    title: "Deep Learning Othello AI",
    description:
      "ディープラーニングを活用した思考エンジンを搭載したWebオセロゲーム。強化学習のアルゴリズムを用い、精度の高い次の一手を算出します。",
    tags: ["Python", "TensorFlow", "React", "AI"],
  },
];

export const goals = [
  {
    id: "company",
    title: "Build the world's No.1 company",
    subtitle: "世界で一番有名な企業をつくる",
    description:
      "既存の枠組みに捉われず、テクノロジーと情熱を武器に、世界中の人々が知る革新的な企業を立ち上げます。",
  },
  {
    id: "f1",
    title: "F1 motorsport team",
    subtitle: "Formula Oneへの挑戦",
    description:
      "自らのチームでモータースポーツの最高峰、F1へ参戦。勝負の世界で最速を証明するチームを構築します。",
  },
];

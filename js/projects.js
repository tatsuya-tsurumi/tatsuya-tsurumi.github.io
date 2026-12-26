// カードの表示順にプロジェクトを並べる。画像パスは index.html からの相対パス。
const projects = [
  {
    title: "Sololio",
    image: "./assets/images/sololio.svg",
    imageAlt: "ダッシュボードと顧客・案件・タスク管理を表した線画",
    summary: "フリーランス・個人事業主向けの顧客・案件・タスク管理Webアプリケーション",
    purpose: "顧客情報と案件の進捗、日々のタスクを一か所で管理し、個人で仕事を進める際の状況把握をしやすくするために開発しました。",
    technologies: ["Next.js", "TypeScript", "Supabase", "Cloudflare Workers", "D1"],
    release: {
      category: "個人開発",
      status: "無料β版公開中",
      date: "2026-12-20",
      dateLabel: "2026年12月20日",
      url: "https://sololio-prod.itexperiment-lab.workers.dev",
    },
    features: [
      "顧客情報の登録・管理",
      "顧客にひもづく案件の管理",
      "案件にひもづくタスクの管理",
      "ダッシュボードとカレンダーでの状況確認",
    ],
    contributions: [
      "要件定義、設計、実装、テスト、本番公開、運用設計まで一貫して担当。",
      "ChatGPTとCodexを開発支援に活用。",
      "ユーザー認証、利用者ごとのアクセス制御、不正利用を抑えるセキュリティ対策を実装。",
      "バックアップと復元の手順を整備し、隔離環境で復元を確認。監視・障害対応の手順も整備。",
    ],
  },
  {
    title: "ITニュース自動収集",
    image: "./assets/images/it-news.svg",
    imageAlt: "ニュース記事を集めて分類する流れを表した線画",
    summary: "国内外のITニュースを自動収集し、生成AIを活用して日本語で要約・分類するワークフローを開発。",
    purpose: "日々の情報収集を効率化し、重要な技術トレンドを把握することを目的としています。",
    technologies: ["Dify", "Python", "RSS", "生成AI"],
    features: [
      "RSSを利用したニュース収集",
      "記事の重複排除",
      "生成AIによる日本語要約",
      "カテゴリ分類",
      "重要度判定",
      "スケジュールによる自動実行",
    ],
  },
];

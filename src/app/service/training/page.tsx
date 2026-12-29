import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle,
  ArrowRight,
  GraduationCap,
  Users,
  BookOpen,
  Zap,
  TrendingUp,
  Award,
  Download,
  Monitor,
  Clock,
} from "lucide-react";
import FadeInSection from "@/components/ui/FadeInSection";
import SectionHeader from "@/components/ui/SectionHeader";
import JsonLd from "@/components/seo/JsonLd";

const trainingServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://seasonsezon.co.jp/service/training",
  name: "SNS・AI研修・社内人材育成",
  alternateName: "企業向けSNS研修・ChatGPT活用研修・ショート動画制作研修",
  provider: {
    "@type": "Organization",
    name: "株式会社セゾン",
    url: "https://seasonsezon.co.jp",
  },
  description:
    "社内にSNS・AIのプロを育てる企業研修。100社以上の現場知識を凝縮した実践型プログラム。座学＋実習形式。1回30名まで対応。1日〜複数回実施可能。",
  serviceType: "企業研修・人材育成・SNS/AIトレーニング",
  areaServed: "JP",
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    priceSpecification: {
      "@type": "PriceSpecification",
      priceCurrency: "JPY",
      description: "まずは無料相談。カスタマイズ対応可。",
    },
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "研修メニュー",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "SNS運用研修" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "ChatGPT・AI活用研修" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "ショート動画制作研修" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "SNS内製化サポート研修" } },
    ],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://seasonsezon.co.jp" },
    { "@type": "ListItem", position: 2, name: "サービス", item: "https://seasonsezon.co.jp/service" },
    { "@type": "ListItem", position: 3, name: "SNS・AI研修", item: "https://seasonsezon.co.jp/service/training" },
  ],
};

export const metadata: Metadata = {
  title: "SNS・AI研修・社内人材育成",
  description:
    "社内にSNS・AIのプロを育てる企業研修。SNS運用研修・ChatGPT/AI活用研修・ショート動画制作研修。累計100社以上の現場知識を凝縮した実践型プログラム。座学＋実習形式。1日〜複数回対応。",
  keywords: [
    "SNS研修",
    "AI研修 企業",
    "社内SNS人材育成",
    "ChatGPT 社員研修",
    "ショート動画 研修",
    "Instagram運用 研修",
    "企業研修 マーケティング",
    "株式会社セゾン 研修",
  ],
  alternates: {
    canonical: "https://seasonsezon.co.jp/service/training",
  },
  openGraph: {
    title: "SNS・AI研修・社内人材育成 | 株式会社セゾン",
    description:
      "100社以上の現場ノウハウを凝縮した実践型SNS・AI研修。社内に人材を育てる。",
    url: "https://seasonsezon.co.jp/service/training",
    type: "website",
    images: [{ url: "https://seasonsezon.co.jp/images/logos/ogp.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SNS・AI研修・社内人材育成 | 株式会社セゾン",
    description: "100社以上の現場ノウハウを凝縮した実践型SNS・AI研修。社内に人材を育てる。",
    images: ["https://seasonsezon.co.jp/images/logos/ogp.png"],
  },
};

const programs = [
  {
    icon: TrendingUp,
    title: "SNS運用研修",
    tag: "SNS",
    desc: "TikTok・Instagram・YouTube ShortsなどのSNS運用の基礎から応用まで。アカウント設計・コンテンツ制作・分析・改善のすべてを体系的に学ぶ。",
    items: ["アカウント戦略設計", "コンテンツ制作の実践", "アルゴリズム対策", "エンゲージメント向上施策", "数値分析とPDCA"],
  },
  {
    icon: Zap,
    title: "AI活用研修",
    tag: "AI",
    desc: "ChatGPT・Claude・SoloptiLink AIなどの最新AIツールを業務に活用する実践研修。プロンプトエンジニアリングから業務自動化まで。",
    items: ["AIツール基礎・使い方", "プロンプトエンジニアリング", "業務自動化の実装", "AI×SNSコンテンツ生成", "SoloptiLink AI活用法"],
  },
  {
    icon: BookOpen,
    title: "SNS×AI統合研修",
    tag: "COMBO",
    desc: "SNS運用とAI活用を組み合わせた最上位プログラム。コンテンツの企画からAIによる自動生成・投稿管理まで、次世代のSNS運用体制を社内に構築。",
    items: ["SNS戦略とAI活用の融合", "AIによるコンテンツ大量生成", "SNS自動化・効率化", "社内運用体制の構築", "成果測定と継続改善"],
  },
];

const features = [
  {
    icon: Award,
    title: "100社以上の現場知識を凝縮",
    desc: "教科書的な内容ではなく、累計100社以上の実際の運用現場から生まれたリアルなノウハウを提供。",
  },
  {
    icon: Users,
    title: "座学＋実践形式",
    desc: "理論を学んだらすぐに実際に手を動かす実践形式。研修後すぐに現場で使えるスキルを習得。",
  },
  {
    icon: GraduationCap,
    title: "カスタマイズ対応",
    desc: "業種・職種・SNSプラットフォーム・習熟度に合わせてカスタマイズ。御社の状況に最適なプログラムを設計。",
  },
  {
    icon: TrendingUp,
    title: "人材開発助成金の活用",
    desc: "国の「事業展開等リスキリング支援コース」では、中小企業の訓練経費の75%が助成されます（2026年度末までの制度で、条件と審査があります）。",
  },
];

const steps = [
  { num: "01", title: "ヒアリング・プログラム設計", desc: "現状の課題・スキルレベル・目標をヒアリング。貴社に最適な研修プログラムをカスタマイズします。" },
  { num: "02", title: "事前学習コンテンツ提供", desc: "研修当日の効果を最大化するための事前学習資料をご提供。インプットを済ませた状態で研修に参加できます。" },
  { num: "03", title: "研修実施（座学＋実践）", desc: "現役SNSマーケター・AIエンジニアが直接指導。座学と実践ワークを組み合わせた濃密な研修を実施します。" },
  { num: "04", title: "フォローアップ・相談サポート", desc: "研修後も実践の中で生まれる疑問・課題に対応するフォローアップサポートを提供します。" },
];

const faqs = [
  {
    q: "1日だけの研修でも効果はありますか？",
    a: "はい、1日集中研修でも十分な効果を発揮します。ただし、継続的なスキル定着のためには複数回の研修や実践サポートの組み合わせが最も効果的です。",
  },
  {
    q: "全くSNSを使ったことがない社員でも参加できますか？",
    a: "はい、まったく問題ありません。参加者のレベルに合わせた入門コースから上級コースまでご用意しています。事前にレベルをお聞きしてカスタマイズします。",
  },
  {
    q: "人材開発支援助成金は必ず受給できますか？",
    a: "必ず受給できるものではありません。条件と審査があり、研修を始める前の届け出が必要です。使えそうな制度のご案内と、当社サービスの見積書など必要な資料の用意をします。申請書はお客様ご自身か、行政書士・社会保険労務士が作成します。",
  },
];

const trainingFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "SNS・AI研修はどのような内容ですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "株式会社セゾンのSNS・AI研修は、実際に100社以上を支援してきたノウハウに基づいたハンズオン研修です。Instagram・TikTok運用の実践スキル、ChatGPTなどの生成AIツールの業務活用法、SNSコンテンツ制作の基礎から応用まで、企業の目的に合わせてカスタマイズして提供します。",
      },
    },
    {
      "@type": "Question",
      name: "研修は何名から依頼できますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "1名の個人研修から、数十名規模の企業全体研修まで対応しています。チームや部署単位での研修も可能です。オンライン・対面どちらも選択できます。",
      },
    },
    {
      "@type": "Question",
      name: "研修後に社内でSNS運用を内製化できますか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "はい、内製化を目標とした研修プランをご用意しています。研修後のフォローアップ・コンサルティングも対応しており、自走できる体制を一緒に構築します。まず外注でスタートし、徐々に内製化するハイブリッド型もおすすめです。",
      },
    },
    {
      "@type": "Question",
      name: "研修の費用はいくらですか？",
      acceptedAnswer: {
        "@type": "Answer",
        text: "研修の内容・時間・人数によって異なります。半日研修・1日研修・連続研修など形式も選べます。まずは無料相談でご要望をお聞かせください。人材開発支援助成金を活用できる場合もあります。",
      },
    },
  ],
};

export default function TrainingServicePage() {
  return (
    <div className="min-h-screen bg-[#080808]">
      <JsonLd data={trainingServiceSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={trainingFaqSchema} />
      {/* Hero */}
      <section className="relative pt-36 pb-28 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#F8F8F8 1px, transparent 1px), linear-gradient(90deg, #F8F8F8 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[#CC2222]/10 blur-[140px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeInSection>
            <p className="text-[#CC2222] text-xs font-bold tracking-[0.4em] uppercase mb-6">
              SNS & AI TRAINING
            </p>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight"
              style={{ fontFamily: "Noto Serif JP, serif" }}
            >
              社内に<span className="text-[#CC2222]">SNS・AIのプロ</span>を<br />
              育てる
            </h1>
            <p className="text-white/50 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
              累計100社以上の現場知識を研修プログラムに凝縮。<br />
              座学＋実践形式で、研修後すぐに使えるスキルを習得。
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#CC2222] text-white font-black text-sm tracking-widest rounded hover:bg-[#E53333] transition-all duration-200 hover:shadow-2xl hover:shadow-[#CC2222]/30"
            >
              研修について相談する
              <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeInSection>
        </div>
      </section>

      {/* Programs */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <FadeInSection>
            <SectionHeader
              eyebrow="PROGRAMS"
              title="研修プログラム"
              subtitle="目的・レベル・業種に合わせて最適なプログラムをカスタマイズします。"
            />
          </FadeInSection>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {programs.map((p, i) => {
              const Icon = p.icon;
              return (
                <FadeInSection key={p.title} delay={i * 100}>
                  <div className="bg-[#0f0f0f] border border-white/5 rounded-2xl p-8 hover:border-[#CC2222]/20 transition-all duration-300 h-full flex flex-col">
                    <div className="flex items-start gap-4 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#CC2222]/10 border border-[#CC2222]/20 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-[#CC2222]" />
                      </div>
                      <div>
                        <span className="text-[#CC2222] text-xs font-bold tracking-widest">{p.tag}</span>
                        <h3
                          className="text-lg font-bold text-white mt-1"
                          style={{ fontFamily: "Noto Serif JP, serif" }}
                        >
                          {p.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-white/50 text-sm leading-relaxed mb-6">{p.desc}</p>
                    <div className="mt-auto space-y-2">
                      {p.items.map((item) => (
                        <div key={item} className="flex items-center gap-2">
                          <CheckCircle className="w-3 h-3 text-[#CC2222] flex-shrink-0" />
                          <span className="text-white/60 text-xs">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </FadeInSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <FadeInSection>
            <SectionHeader
              eyebrow="FEATURES"
              title="セゾンの研修が選ばれる理由"
            />
          </FadeInSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <FadeInSection key={f.title} delay={i * 80}>
                  <div className="bg-[#0f0f0f] border border-white/5 rounded-2xl p-7 text-center h-full">
                    <div className="w-12 h-12 rounded-full bg-[#CC2222]/10 border border-[#CC2222]/20 flex items-center justify-center mx-auto mb-5">
                      <Icon className="w-5 h-5 text-[#CC2222]" />
                    </div>
                    <h3 className="text-white font-bold text-sm mb-3">{f.title}</h3>
                    <p className="text-white/50 text-xs leading-relaxed">{f.desc}</p>
                  </div>
                </FadeInSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto">
          <FadeInSection>
            <SectionHeader
              eyebrow="PROCESS"
              title="研修実施の流れ"
            />
          </FadeInSection>
          <div className="space-y-5">
            {steps.map((s, i) => (
              <FadeInSection key={s.num} delay={i * 80}>
                <div className="flex gap-6 bg-[#0f0f0f] border border-white/5 rounded-2xl p-7 hover:border-[#CC2222]/20 transition-all duration-300">
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-[#CC2222]/10 border border-[#CC2222]/20 flex items-center justify-center">
                    <span className="text-[#CC2222] text-lg font-black">{s.num}</span>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg mb-2">{s.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <FadeInSection>
            <SectionHeader eyebrow="FAQ" title="よくある質問" />
          </FadeInSection>
          <div className="space-y-5">
            {faqs.map((faq, i) => (
              <FadeInSection key={i} delay={i * 100}>
                <div className="bg-[#0f0f0f] border border-white/5 rounded-2xl p-7">
                  <p className="text-[#CC2222] text-xs font-bold tracking-widest mb-3">Q</p>
                  <p className="text-white font-bold mb-4">{faq.q}</p>
                  <div className="w-8 h-px bg-white/10 mb-4" />
                  <p className="text-[#C9A84C] text-xs font-bold tracking-widest mb-3">A</p>
                  <p className="text-white/60 text-sm leading-relaxed">{faq.a}</p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* LMS Online Training Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]">
        <div className="max-w-5xl mx-auto">
          <FadeInSection>
            <SectionHeader
              eyebrow="ONLINE LMS"
              title="AI時代のSNS活用 DX化対応人材育成講座"
              subtitle="オンラインで学べるLMS（学習管理システム）型の研修プログラム。好きな時間に、自分のペースで学べます。"
            />
          </FadeInSection>

          <FadeInSection>
            <div className="bg-[#0f0f0f] border border-white/5 rounded-3xl overflow-hidden mb-8">
              {/* ヘッダー */}
              <div className="bg-gradient-to-r from-[#CC2222]/20 to-[#C9A84C]/10 border-b border-white/5 p-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <p className="text-[#CC2222] text-xs font-bold tracking-widest mb-2">LMS PROGRAM</p>
                    <h3 className="text-white text-2xl font-black" style={{ fontFamily: "Noto Serif JP, serif" }}>
                      AI時代のSNS活用における<br />DX化対応人材育成講座
                    </h3>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-white/40 text-xs mb-1">1名あたり</p>
                    <p className="text-white text-3xl font-black">291,000<span className="text-lg">円</span></p>
                    <p className="text-white/40 text-xs">＋税 / 1年間見放題</p>
                  </div>
                </div>
              </div>

              {/* 特徴 */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 divide-y sm:divide-y-0 sm:divide-x divide-white/5">
                <div className="p-6 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#CC2222]/10 border border-[#CC2222]/20 flex items-center justify-center flex-shrink-0">
                    <Monitor className="w-4 h-4 text-[#CC2222]" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm mb-1">6つのプログラム</p>
                    <p className="text-white/50 text-xs leading-relaxed">Instagram・TikTok・公式LINE・X・YouTube・検索最適化をAIと組み合わせて学習</p>
                  </div>
                </div>
                <div className="p-6 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4 text-[#C9A84C]" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm mb-1">1年間いつでも視聴</p>
                    <p className="text-white/50 text-xs leading-relaxed">業務の合間に少しずつ学習可能。動画教材なので何度でも繰り返し視聴できます</p>
                  </div>
                </div>
                <div className="p-6 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#CC2222]/10 border border-[#CC2222]/20 flex items-center justify-center flex-shrink-0">
                    <Award className="w-4 h-4 text-[#CC2222]" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm mb-1">国の助成金が使える場合があります</p>
                    <p className="text-white/50 text-xs leading-relaxed">中小企業は訓練経費の75%（事業展開等リスキリング支援コース・2026年度末まで。条件と審査あり）</p>
                  </div>
                </div>
              </div>

              {/* プログラム一覧 */}
              <div className="p-8 border-t border-white/5">
                <p className="text-white/40 text-xs font-bold tracking-widest mb-5">収録プログラム</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { color: "#ec4899", label: "AI×Instagram研修" },
                    { color: "#000000", label: "AI×X研修" },
                    { color: "#3b82f6", label: "AI×TikTok研修" },
                    { color: "#CC2222", label: "AI×YouTube研修" },
                    { color: "#22c55e", label: "AI×公式LINE研修" },
                    { color: "#C9A84C", label: "AI×検索最適化研修" },
                  ].map((prog) => (
                    <div key={prog.label} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-sm flex-shrink-0" style={{ backgroundColor: prog.color === "#000000" ? "#888" : prog.color }} />
                      <span className="text-white/70 text-xs">{prog.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeInSection>

          {/* 資料請求CTA */}
          <FadeInSection>
            <div className="bg-gradient-to-r from-[#CC2222]/10 to-[#C9A84C]/10 border border-[#CC2222]/20 rounded-2xl p-8 text-center">
              <p className="text-[#CC2222] text-xs font-bold tracking-widest mb-3">DOCUMENT</p>
              <h4 className="text-white text-xl font-black mb-3" style={{ fontFamily: "Noto Serif JP, serif" }}>
                カリキュラム詳細資料（PDF）を無料ダウンロード
              </h4>
              <p className="text-white/50 text-sm mb-7 max-w-lg mx-auto leading-relaxed">
                6つの研修プログラムすべてのカリキュラム・学習時間・収録コンテンツ一覧を記載した資料を無料でご覧いただけます。助成金の届け出に必要な資料としてもお使いいただけます。
              </p>
              <a
                href="/documents/training-dx-sns-ai.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#CC2222] text-white font-black text-sm tracking-widest rounded hover:bg-[#E53333] transition-all duration-200 hover:shadow-2xl hover:shadow-[#CC2222]/30"
              >
                <Download className="w-4 h-4" />
                カリキュラム資料をダウンロード（PDF）
              </a>
              <p className="text-white/30 text-xs mt-4">登録不要・無料・26ページ</p>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#CC2222] py-20 px-4">
        <FadeInSection>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-white/70 text-xs font-bold tracking-[0.4em] uppercase mb-4">
              CONTACT
            </p>
            <h2
              className="text-white text-3xl sm:text-4xl font-black mb-6"
              style={{ fontFamily: "Noto Serif JP, serif" }}
            >
              SNS・AIの内製化で、<br />コスト削減と競争力強化を同時に
            </h2>
            <p className="text-white/70 text-base mb-10 max-w-xl mx-auto">
              研修内容・費用・助成金活用について、まずはお気軽にご相談ください。
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-10 py-4 bg-white text-[#CC2222] font-black text-sm tracking-widest rounded hover:bg-[#F8F8F8] transition-all duration-200 hover:shadow-2xl hover:shadow-black/20"
            >
              無料相談・お問い合わせ
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeInSection>
      </section>
    </div>
  );
}

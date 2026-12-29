import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle,
  ArrowRight,
  Building2,
  DollarSign,
  FileText,
  TrendingUp,
  Clock,
  Shield,
} from "lucide-react";
import FadeInSection from "@/components/ui/FadeInSection";
import SectionHeader from "@/components/ui/SectionHeader";
import JsonLd from "@/components/seo/JsonLd";

const subsidyServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://seasonsezon.co.jp/service/subsidy",
  name: "補助金・助成金のご案内",
  provider: {
    "@type": "Organization",
    name: "株式会社セゾン",
    url: "https://seasonsezon.co.jp",
  },
  description:
    "使えそうな制度のご案内と、当社サービスの見積書など必要な資料の用意をします。申請書はお客様ご自身か、行政書士・社会保険労務士が作成します。",
  serviceType: "補助金・助成金のご案内",
  areaServed: "JP",
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    priceSpecification: {
      "@type": "PriceSpecification",
      priceCurrency: "JPY",
      description: "初回のご相談は無料です。",
    },
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "ご案内している主な制度",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "デジタル化・AI導入補助金（旧IT導入補助金）" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "人材開発支援助成金" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "小規模事業者持続化補助金" } },
    ],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://seasonsezon.co.jp" },
    { "@type": "ListItem", position: 2, name: "サービス", item: "https://seasonsezon.co.jp/service" },
    { "@type": "ListItem", position: 3, name: "補助金・助成金のご案内", item: "https://seasonsezon.co.jp/service/subsidy" },
  ],
};

export const metadata: Metadata = {
  title: "補助金・助成金のご案内",
  description:
    "研修・ホームページ制作・システム導入に使えそうな国の補助金・助成金をご案内します。見積書など必要な資料もご用意します。申請書はお客様ご自身か、行政書士・社会保険労務士が作成します。",
  keywords: [
    "補助金 中小企業",
    "助成金 研修",
    "人材開発支援助成金",
    "小規模事業者持続化補助金",
    "デジタル化・AI導入補助金",
    "補助金 ホームページ制作",
    "株式会社セゾン 補助金",
  ],
  alternates: {
    canonical: "https://seasonsezon.co.jp/service/subsidy",
  },
  openGraph: {
    title: "補助金・助成金のご案内 | 株式会社セゾン",
    description:
      "研修・ホームページ制作・システム導入に使えそうな国の補助金・助成金をご案内します。見積書など必要な資料もご用意します。申請書はお客様ご自身か、行政書士・社会保険労務士が作成します。",
    url: "https://seasonsezon.co.jp/service/subsidy",
    type: "website",
    images: [{ url: "https://seasonsezon.co.jp/images/logos/ogp.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "補助金・助成金のご案内 | 株式会社セゾン",
    description: "研修・ホームページ制作・システム導入に使えそうな国の補助金・助成金をご案内します。見積書など必要な資料もご用意します。申請書はお客様ご自身か、行政書士・社会保険労務士が作成します。",
    images: ["https://seasonsezon.co.jp/images/logos/ogp.png"],
  },
};

const subsidyTypes = [
  {
    icon: DollarSign,
    title: "人材開発支援助成金",
    desc: "社員向けのSNS・AI研修に使える場合があります。国の「事業展開等リスキリング支援コース」では、中小企業の訓練経費の75%が助成されます（2026年度末までの制度で、条件と審査があります）。研修を始める前の届け出が必要です。",
    max: "訓練経費の75%",
  },
  {
    icon: FileText,
    title: "小規模事業者持続化補助金",
    desc: "ホームページ制作が対象になる場合があります。補助率は2/3以内で、ウェブサイト関連費と広報費はそれぞれ30万円が上限です。どちらか1つだけでは申請できません。第20回の受付は2026年12月15日に終わり、次回の日程は発表を待つ必要があります。",
    max: "通常 50万円まで",
  },
  {
    icon: Building2,
    title: "デジタル化・AI導入補助金（旧IT導入補助金）",
    desc: "事務局に登録されたITツールの導入が対象です。通常枠の補助率は1/2以内（条件により2/3以内）です。ホームページ制作は対象外です。当社のサービスが対象になるかは、個別の確認が必要です。",
    max: "通常枠 450万円まで",
  },
];

const benefits = [
  {
    icon: Shield,
    title: "使える・使えないを先にお伝え",
    desc: "対象にならない費用もはっきりお伝えします。毎月の運用代行の費用は、原則として自己負担でお考えください。",
  },
  {
    icon: Clock,
    title: "必要な資料をご用意",
    desc: "見積書や研修のカリキュラムなど、当社サービスについて申請に必要な資料をご用意します。",
  },
  {
    icon: TrendingUp,
    title: "申請書は専門家かご自身で",
    desc: "申請書はお客様ご自身か、行政書士・社会保険労務士が作成します。当社では作成しません。",
  },
];

const steps = [
  { num: "01", title: "無料相談", desc: "やりたいことと会社の規模をうかがい、使えそうな制度をご案内します。" },
  { num: "02", title: "条件の確認", desc: "最新の要領で、対象になる費用と締め切りを確かめます。はっきりしない点は、事務局や窓口への確認をお願いします。" },
  { num: "03", title: "資料のご用意・申請", desc: "当社サービスの見積書などをご用意します。申請書はお客様ご自身か、行政書士・社会保険労務士が作成し、提出します。" },
  { num: "04", title: "決定のあとに契約・実施", desc: "補助金は、交付が決まる前に契約や支払いをすると対象から外れます。決定を待ってから始めます。研修の助成金は、始める前の届け出が必要です。" },
  { num: "05", title: "報告・受け取り", desc: "終わったあとに報告書を出し、審査を経てお金が入ります。費用はいったん全額お支払いいただきます。" },
];

const faqs = [
  {
    q: "補助金はいつでも申請できますか？",
    a: "補助金には受付の期間があり、締め切りを過ぎると次の回を待つことになります。最新の日程は、各制度の公式サイトでご確認ください。",
  },
  {
    q: "SNS運用代行の費用に補助金は使えますか？",
    a: "毎月の運用代行の費用は、原則として自己負担でお考えください。小規模事業者持続化補助金は、広報費として対象になる可能性がありますが、毎月の投稿代行が含まれるかは事務局への確認が必要です。",
  },
  {
    q: "申請はどこまで手伝ってもらえますか？",
    a: "使えそうな制度のご案内と、当社サービスの見積書など必要な資料の用意をします。申請書はお客様ご自身か、行政書士・社会保険労務士が作成します。",
  },
  {
    q: "採択されなかった場合はどうなりますか？",
    a: "採択は保証できません。採択されなかった場合の費用は全額自己負担になりますので、補助金がなくても進められる計画でご検討ください。",
  },
];

const subsidyFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function SubsidyServicePage() {
  return (
    <div className="min-h-screen bg-[#080808]">
      <JsonLd data={subsidyServiceSchema} />
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={subsidyFaqSchema} />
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
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[#C9A84C]/10 blur-[140px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeInSection>
            <p className="text-[#C9A84C] text-xs font-bold tracking-[0.4em] uppercase mb-6">
              SUBSIDY SUPPORT
            </p>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight"
              style={{ fontFamily: "Noto Serif JP, serif" }}
            >
              使える<span className="text-[#C9A84C]">補助金・助成金</span>を<br />
              ご案内します
            </h1>
            <p className="text-white/50 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
              社員向けのSNS・AI研修には、国の助成金が使える場合があります。<br />
              毎月の運用代行の費用は対象外です。
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#CC2222] text-white font-black text-sm tracking-widest rounded hover:bg-[#E53333] transition-all duration-200 hover:shadow-2xl hover:shadow-[#CC2222]/30"
            >
              無料で相談する
              <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeInSection>
        </div>
      </section>

      {/* Subsidy Types */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto">
          <FadeInSection>
            <SectionHeader
              eyebrow="SUBSIDIES"
              title="ご案内している主な制度"
              subtitle="2026年12月時点の内容です。申請の前に、公式の要領で最新の条件をご確認ください。"
            />
          </FadeInSection>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {subsidyTypes.map((s, i) => {
              const Icon = s.icon;
              return (
                <FadeInSection key={s.title} delay={i * 100}>
                  <div className="bg-[#0f0f0f] border border-white/5 rounded-2xl p-8 hover:border-[#C9A84C]/20 transition-all duration-300">
                    <div className="flex items-start justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#C9A84C]" />
                      </div>
                      <span className="text-[#C9A84C] text-sm font-black">{s.max}</span>
                    </div>
                    <h3
                      className="text-xl font-bold text-white mb-3"
                      style={{ fontFamily: "Noto Serif JP, serif" }}
                    >
                      {s.title}
                    </h3>
                    <p className="text-white/50 text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </FadeInSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <FadeInSection>
            <SectionHeader
              eyebrow="BENEFITS"
              title="株式会社セゾンがお手伝いすること"
            />
          </FadeInSection>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {benefits.map((b, i) => {
              const Icon = b.icon;
              return (
                <FadeInSection key={b.title} delay={i * 100}>
                  <div className="bg-[#0f0f0f] border border-white/5 rounded-2xl p-7 text-center h-full">
                    <div className="w-12 h-12 rounded-full bg-[#CC2222]/10 border border-[#CC2222]/20 flex items-center justify-center mx-auto mb-5">
                      <Icon className="w-5 h-5 text-[#CC2222]" />
                    </div>
                    <h3 className="text-white font-bold mb-3 text-sm">{b.title}</h3>
                    <p className="text-white/50 text-xs leading-relaxed">{b.desc}</p>
                  </div>
                </FadeInSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Combination */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto">
          <FadeInSection>
            <SectionHeader
              eyebrow="COMBINATION"
              title="当社サービスと制度の対応"
            />
          </FadeInSection>
          <FadeInSection delay={100}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                "SNS・AI研修：人材開発支援助成金が使える場合があります",
                "ホームページ・LP制作：小規模事業者持続化補助金の対象になる場合があります",
                "AI・システム導入：登録されたITツールだけが対象です。個別の確認が必要です",
                "毎月のSNS運用代行：原則として自己負担でお考えください",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 bg-[#0f0f0f] border border-white/5 rounded-xl px-5 py-4"
                >
                  <CheckCircle className="w-4 h-4 text-[#C9A84C] flex-shrink-0 mt-0.5" />
                  <span className="text-white/70 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* Steps */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <FadeInSection>
            <SectionHeader
              eyebrow="PROCESS"
              title="ご相談から受け取りまでの流れ"
            />
          </FadeInSection>
          <div className="space-y-5">
            {steps.map((s, i) => (
              <FadeInSection key={s.num} delay={i * 80}>
                <div className="flex gap-6 bg-[#0f0f0f] border border-white/5 rounded-2xl p-7 hover:border-[#C9A84C]/20 transition-all duration-300">
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center">
                    <span className="text-[#C9A84C] text-lg font-black">{s.num}</span>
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
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0a0a0a]">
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
              使える制度があるか、<br />無料でご相談ください
            </h2>
            <p className="text-white/70 text-base mb-10 max-w-xl mx-auto">
              条件と審査があり、必ず使えるものではありません。まずはやりたいことをお聞かせください。
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-10 py-4 bg-white text-[#CC2222] font-black text-sm tracking-widest rounded hover:bg-[#F8F8F8] transition-all duration-200 hover:shadow-2xl hover:shadow-black/20"
            >
              無料で相談する
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeInSection>
      </section>
    </div>
  );
}

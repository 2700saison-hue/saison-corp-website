import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import SectionHeader from "@/components/ui/SectionHeader";
import ContactForm from "@/components/contact/ContactForm";
import { KaigoFaq, KaigoGuideLinks, crumbLd, faqLd } from "@/components/kaigo/KaigoParts";

const URL = "https://seasonsezon.co.jp/kaigo";
const TITLE = "介護施設のSNS運用代行｜職員採用と利用者募集を支援";
const DESCRIPTION =
  "介護施設・介護事業所向けのSNS運用代行。企画・撮影・編集・投稿・分析まで一括で、月額10万円から。顔出しなしの運用も可能。職員採用や利用者募集の無料相談を受け付けています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: `${TITLE} | 株式会社セゾン`,
    description: DESCRIPTION,
    url: URL,
    type: "website",
    images: [{ url: "https://seasonsezon.co.jp/images/logos/ogp.png", width: 1200, height: 630 }],
  },
};

const problems = [
  "求人を出しても応募が来ない",
  "人材紹介の手数料が重い",
  "SNSのアカウントはあるが、更新が止まっている",
  "忙しくて、撮影や投稿を担当する人がいない",
  "利用者の写真の扱いが不安で、投稿できない",
  "施設の良さが、地域やご家族に伝わっていない",
];

const points = [
  { t: "現場の手を止めない", d: "企画、撮影、編集、投稿、分析までまとめてお引き受けします。施設には撮影の日程調整と内容の確認をお願いします。" },
  { t: "顔を出さずに運用できる", d: "役者が演じるドラマ型の短い動画なら、利用者や職員の顔を出さずに職場の雰囲気を伝えられます。" },
  { t: "プライバシーに配慮する", d: "撮影してよい範囲と同意の確認を最初に決めます。公開前に施設の確認を受けます。" },
  { t: "1日の撮影で複数本", d: "まとめて撮影するため、撮影のための時間を何度も空ける必要がありません。" },
];

const flow = [
  ["無料相談", "採用か利用者募集か、今困っていることを伺います。"],
  ["ご提案", "媒体、投稿の本数、費用をご提示します。"],
  ["撮影の準備", "台本と、撮影してよい範囲・同意を確認します。"],
  ["撮影・編集・投稿", "確認していただいた内容を公開します。"],
  ["毎月の振り返り", "数字を見て、次の投稿を直します。"],
];

const faqs = [
  { q: "介護施設のSNS運用代行の費用はいくらですか？", a: "株式会社セゾンのSNS運用代行は月額10万円からです。媒体や本数によって変わるため、無料相談のうえでお見積もりします。" },
  { q: "利用者や職員の顔を出さなくても運用できますか？", a: "できます。役者が演じるドラマ型の動画や、後ろ姿・手元の撮影を組み合わせます。" },
  { q: "どんな介護事業所が相談できますか？", a: "特別養護老人ホーム、有料老人ホーム、グループホーム、デイサービス、訪問介護など、介護の事業所であればご相談いただけます。" },
  { q: "東京以外の施設でも依頼できますか？", a: "全国対応しています。撮影は施設などに伺い、打ち合わせと運用はオンラインで進めます。" },
  { q: "SNSを担当できる職員がいなくても大丈夫ですか？", a: "大丈夫です。企画から投稿までお引き受けします。内容を確認する担当の方を1人決めてください。" },
];

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "介護施設向けSNS運用代行",
  serviceType: "SNS運用代行",
  url: URL,
  description: DESCRIPTION,
  areaServed: "JP",
  audience: { "@type": "BusinessAudience", audienceType: "介護施設・介護事業所" },
  provider: { "@type": "Organization", name: "株式会社セゾン", url: "https://seasonsezon.co.jp", telephone: "090-1251-6837" },
};

export default function KaigoPage() {
  return (
    <div className="min-h-screen bg-[#080808]">
      <JsonLd data={serviceLd} />
      <JsonLd data={faqLd(faqs)} />
      <JsonLd data={crumbLd([["介護施設の方へ", "/kaigo"]])} />

      <section className="pt-36 pb-20 px-6 text-center">
        <p className="text-[#CC2222] text-xs font-bold tracking-[0.3em] mb-6">介護施設・介護事業所の方へ</p>
        <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight mb-6" style={{ fontFamily: "Noto Serif JP, serif" }}>
          介護施設のSNS運用代行
        </h1>
        <p className="text-white/70 max-w-2xl mx-auto leading-relaxed mb-8">
          株式会社セゾンは、介護施設の職員採用と利用者募集のためのSNS運用を代行します。
          企画・撮影・編集・投稿・分析まで一括で、月額10万円から。顔を出さない運用もできます。
        </p>
        <a href="#soudan" className="inline-block bg-[#CC2222] hover:bg-[#E53333] text-white font-bold px-10 py-4 rounded-full transition-colors">
          無料で相談する
        </a>
      </section>

      <section className="py-20 px-6 max-w-5xl mx-auto">
        <SectionHeader title="こんなお悩みはありませんか" />
        <ul className="grid sm:grid-cols-2 gap-4">
          {problems.map((p) => (
            <li key={p} className="bg-[#0f0f0f] border border-white/5 rounded-xl p-5 text-white/80 text-sm">{p}</li>
          ))}
        </ul>
      </section>

      <section className="py-20 px-6 max-w-5xl mx-auto">
        <SectionHeader title="セゾンの進め方の特長" />
        <div className="grid sm:grid-cols-2 gap-5">
          {points.map((p) => (
            <div key={p.t} className="bg-[#0f0f0f] border border-white/5 rounded-2xl p-7">
              <h3 className="text-white font-bold text-lg mb-3">{p.t}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 px-6 max-w-3xl mx-auto">
        <SectionHeader title="支援事例" />
        <div className="bg-[#0f0f0f] border border-[#CC2222]/30 rounded-2xl p-8 text-center">
          <p className="text-white/60 text-sm mb-2">株式会社マザアス様（介護・サービス）</p>
          <p className="text-white text-xl sm:text-2xl font-black leading-relaxed">7か月で1万フォロワー、毎月3〜5件の採用応募</p>
          <p className="text-white/40 text-xs mt-4">成果は施設の地域や条件によって異なります。</p>
        </div>
      </section>

      <section className="py-20 px-6 max-w-3xl mx-auto">
        <SectionHeader title="ご相談から投稿まで" />
        <ol className="space-y-4">
          {flow.map(([t, d], i) => (
            <li key={t} className="flex gap-5 bg-[#0f0f0f] border border-white/5 rounded-xl p-5">
              <span className="text-[#CC2222] font-black">{i + 1}</span>
              <div>
                <h3 className="text-white font-bold mb-1">{t}</h3>
                <p className="text-white/60 text-sm">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="py-20 px-6 max-w-5xl mx-auto">
        <SectionHeader title="介護施設のSNSお役立ち情報" />
        <KaigoGuideLinks />
      </section>

      <section className="py-20 px-6 max-w-3xl mx-auto">
        <SectionHeader title="よくある質問" />
        <KaigoFaq faqs={faqs} />
        <p className="text-center text-white/50 text-sm mt-8">
          サービス全体の内容は<Link href="/service/sns" className="text-[#CC2222] underline">SNS運用代行のページ</Link>をご覧ください。
        </p>
      </section>

      <div id="soudan" className="scroll-mt-24 pt-20">
        <SectionHeader title="無料相談" subtitle="「何から始めればよいか分からない」という段階でもご相談ください。" />
        <ContactForm source="介護施設ページ" defaultServices={["ドラマ型SNS動画"]} />
      </div>
    </div>
  );
}

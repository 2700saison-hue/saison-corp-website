import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import { kaigoGuides, KAIGO_UPDATED } from "@/data/kaigo";
import { KaigoFaq, KaigoGuideLinks, crumbLd, faqLd } from "@/components/kaigo/KaigoParts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return kaigoGuides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = kaigoGuides.find((x) => x.slug === slug);
  if (!g) return {};
  const url = `https://seasonsezon.co.jp/kaigo/${g.slug}`;
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: url },
    openGraph: { title: g.title, description: g.description, url, type: "article", images: [{ url: "https://seasonsezon.co.jp/images/logos/ogp.png", width: 1200, height: 630 }] },
  };
}

export default async function KaigoGuidePage({ params }: Props) {
  const { slug } = await params;
  const g = kaigoGuides.find((x) => x.slug === slug);
  if (!g) notFound();
  const url = `https://seasonsezon.co.jp/kaigo/${g.slug}`;
  return (
    <div className="min-h-screen bg-[#080808] pt-36 pb-24 px-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: g.title,
          description: g.description,
          dateModified: KAIGO_UPDATED,
          datePublished: KAIGO_UPDATED,
          mainEntityOfPage: url,
          author: { "@type": "Organization", name: "株式会社セゾン", url: "https://seasonsezon.co.jp" },
          publisher: { "@type": "Organization", name: "株式会社セゾン" },
        }}
      />
      <JsonLd data={faqLd(g.faqs)} />
      <JsonLd data={crumbLd([["介護施設の方へ", "/kaigo"], [g.label, `/kaigo/${g.slug}`]])} />

      <article className="max-w-3xl mx-auto">
        <p className="text-sm text-white/40 mb-6">
          <Link href="/kaigo" className="text-[#CC2222]">介護施設の方へ</Link> / {g.label}
        </p>
        <h1 className="text-2xl sm:text-4xl font-black text-white leading-snug mb-4" style={{ fontFamily: "Noto Serif JP, serif" }}>
          {g.title}
        </h1>
        <p className="text-white/30 text-xs mb-8">更新日 {KAIGO_UPDATED}／株式会社セゾン</p>
        <p className="text-white/80 leading-loose mb-12">{g.lead}</p>
        {g.sections.map((s) => (
          <section key={s.h2} className="mb-12">
            <h2 className="text-xl font-bold text-white border-l-4 border-[#CC2222] pl-4 mb-5">{s.h2}</h2>
            {s.body?.map((p) => (
              <p key={p} className="text-white/70 leading-loose mb-4">{p}</p>
            ))}
            {s.list && (
              <ul className="list-disc pl-5 space-y-2 text-white/70 leading-relaxed">
                {s.list.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <h2 className="text-xl font-bold text-white mb-5">よくある質問</h2>
        <KaigoFaq faqs={g.faqs} />
        <div className="my-14 bg-[#141414] border border-[#CC2222]/30 rounded-2xl p-8 text-center">
          <p className="text-white font-bold mb-5">介護施設のSNS運用のご相談は無料です</p>
          <Link href="/kaigo#soudan" className="inline-block bg-[#CC2222] hover:bg-[#E53333] text-white font-bold px-8 py-3 rounded-full">
            無料で相談する
          </Link>
        </div>
      </article>
      <div className="max-w-5xl mx-auto">
        <KaigoGuideLinks current={g.slug} />
      </div>
    </div>
  );
}

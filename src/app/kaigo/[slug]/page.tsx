import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import { kaigoGuides, KAIGO_UPDATED } from "@/data/kaigo";
import { ContactButtons, KaigoFaq, KaigoGuideLinks, crumbLd, faqLd } from "@/components/kaigo/KaigoParts";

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
    <div className="pt-28 pb-20 px-5">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: g.title,
          description: g.description,
          dateModified: g.date ?? KAIGO_UPDATED,
          datePublished: g.date ?? KAIGO_UPDATED,
          mainEntityOfPage: url,
          author: { "@type": "Organization", name: "株式会社セゾン", url: "https://seasonsezon.co.jp" },
          publisher: { "@type": "Organization", name: "株式会社セゾン" },
        }}
      />
      <JsonLd data={faqLd(g.faqs)} />
      <JsonLd data={crumbLd([["介護施設の方へ", "/kaigo"], [g.label, `/kaigo/${g.slug}`]])} />

      <article className="max-w-3xl mx-auto">
        <p className="text-sm text-[#8A7B6C] mb-6">
          <Link href="/kaigo" className="text-[#B8532B] underline">介護施設の方へ</Link> / {g.label}
        </p>
        <h1 className="text-2xl sm:text-4xl font-black leading-snug mb-4">
          {g.title}
        </h1>
        <p className="text-[#8A7B6C] text-xs mb-8">更新日 {g.date ?? KAIGO_UPDATED}／株式会社セゾン</p>
        <p className="rounded-3xl bg-[#FCEBDA] p-6 mb-12 font-bold">{g.lead}</p>
        {g.sections.map((s) => (
          <section key={s.h2} className="mb-12">
            <h2 className="text-xl font-black border-l-8 rounded-sm border-[#F4B183] pl-4 mb-5 leading-snug">{s.h2}</h2>
            {s.body?.map((p) => (
              <p key={p} className="mb-4">{p}</p>
            ))}
            {s.list && (
              <ul className="list-disc space-y-2 rounded-3xl bg-white py-6 pl-10 pr-6 marker:text-[#4F7F5E]">
                {s.list.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <h2 className="text-xl font-black mb-5">よくある質問</h2>
        <KaigoFaq faqs={g.faqs} />
        <div className="my-14 rounded-3xl bg-[#EAF3E8] p-7 text-center">
          <p className="mb-5 text-lg font-black">介護施設のSNSのご相談は、無料です</p>
          <ContactButtons formHref="/kaigo#soudan" center />
        </div>
      </article>
      <div className="max-w-5xl mx-auto">
        <KaigoGuideLinks current={g.slug} />
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import { crumbLd, faqLd } from "@/components/kaigo/KaigoParts";
import { CallButtons, GuideLinks, KensetsuFaq } from "@/components/kensetsu/KensetsuParts";
import { KENSETSU_UPDATED, kensetsuGuides } from "@/data/kensetsu";

type Props = { params: Promise<{ slug: string }> };

// 本文の **太字** だけを読み替える
function rich(text: string) {
  return text.split("**").map((t, i) => (i % 2 ? <strong key={i}>{t}</strong> : t));
}

export const dynamicParams = false;

export function generateStaticParams() {
  return kensetsuGuides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = kensetsuGuides.find((x) => x.slug === slug);
  if (!g) return {};
  const url = `https://seasonsezon.co.jp/kensetsu/${g.slug}`;
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: url },
    openGraph: { title: g.title, description: g.description, url, type: "article", images: [{ url: "https://seasonsezon.co.jp/images/logos/ogp.png", width: 1200, height: 630 }] },
  };
}

export default async function KensetsuGuidePage({ params }: Props) {
  const { slug } = await params;
  const g = kensetsuGuides.find((x) => x.slug === slug);
  if (!g) notFound();
  const url = `https://seasonsezon.co.jp/kensetsu/${g.slug}`;
  const updated = g.updated ?? KENSETSU_UPDATED;
  return (
    <div className="px-5 py-12 sm:py-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: g.title,
          description: g.description,
          datePublished: updated,
          dateModified: updated,
          mainEntityOfPage: url,
          author: { "@type": "Organization", name: "株式会社セゾン", url: "https://seasonsezon.co.jp" },
          publisher: { "@type": "Organization", name: "株式会社セゾン" },
        }}
      />
      {g.faqs.length > 0 && <JsonLd data={faqLd(g.faqs)} />}
      <JsonLd data={crumbLd([["建設業の採用SNS", "/kensetsu"], [g.label, `/kensetsu/${g.slug}`]])} />
      <article className="mx-auto max-w-3xl">
        <p className="mb-5 text-sm"><Link href="/kensetsu" className="font-bold underline">建設業の採用SNS</Link> ／ {g.label}</p>
        <h1 className="text-[28px] font-black leading-snug sm:text-4xl">{g.title}</h1>
        <p className="mb-8 mt-3 text-sm text-[#4A5157]">更新日 {updated}／株式会社セゾン</p>
        <p className="mb-12 border-l-[10px] border-[#FFC800] bg-white p-6 text-lg font-bold">{g.lead}</p>
        {g.intro && <div className={g.reel ? "" : "mb-12"}>{g.intro.map((p) => <p key={p} className="mb-4 leading-loose">{p}</p>)}</div>}
        {g.reel && (
          <a href={`https://www.instagram.com/reel/${g.reel.id}/`} target="_blank" rel="noopener noreferrer" className="mx-auto mb-12 mt-8 block max-w-[260px] border-2 border-[#15181B] bg-white">
            <Image src={`/images/kensetsu/${g.reel.image}.jpg`} alt={`動画「${g.reel.title}」の表紙`} width={396} height={703} className="h-auto w-full" />
            <span className="block p-3 text-center font-bold underline">Instagramで動画を見る</span>
          </a>
        )}
        {g.sections.map((s) => (
          <section key={s.h2} className="mb-12">
            <h2 className="mb-5 border-b-4 border-[#15181B] pb-2 text-2xl font-black leading-snug">{s.h2}</h2>
            {s.body?.map((p) => <p key={p} className="mb-4 leading-loose">{rich(p)}</p>)}
            {s.list && (
              <ul className="space-y-3 bg-white p-6">
                {s.list.map((l) => <li key={l} className="flex gap-3"><span aria-hidden className="mt-2 h-3.5 w-3.5 shrink-0 bg-[#E2A900]" />{l}</li>)}
              </ul>
            )}
            {s.after?.map((p) => <p key={p} className="mt-4 leading-loose">{p}</p>)}
          </section>
        ))}
        {g.faqs.length > 0 && (
          <>
            <h2 className="mb-5 text-2xl font-black">よく聞かれること</h2>
            <KensetsuFaq faqs={g.faqs} />
          </>
        )}
        <div className="my-14 bg-[#FFC800] p-7">
          <p className="mb-5 text-xl font-black">建設業の採用とSNSのご相談は、無料です</p>
          <CallButtons formHref="/kensetsu#soudan" />
        </div>
      </article>
      <div className="mx-auto max-w-5xl"><GuideLinks current={g.slug} /></div>
    </div>
  );
}

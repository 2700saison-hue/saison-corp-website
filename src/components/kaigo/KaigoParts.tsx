import Link from "next/link";
import { kaigoGuides } from "@/data/kaigo";

export function KaigoFaq({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="space-y-4">
      {faqs.map((f) => (
        <div key={f.q} className="bg-[#0f0f0f] border border-white/5 rounded-2xl p-6">
          <h3 className="text-white font-bold mb-3">Q. {f.q}</h3>
          <p className="text-white/60 text-sm leading-relaxed">{f.a}</p>
        </div>
      ))}
    </div>
  );
}

export function KaigoGuideLinks({ current }: { current?: string }) {
  return (
    <div className="grid sm:grid-cols-3 gap-4">
      {kaigoGuides
        .filter((g) => g.slug !== current)
        .map((g) => (
          <Link
            key={g.slug}
            href={`/kaigo/${g.slug}`}
            className="block bg-[#0f0f0f] border border-white/10 rounded-2xl p-6 hover:border-[#CC2222] transition-colors"
          >
            <p className="text-[#CC2222] text-xs font-bold mb-2">{g.label}</p>
            <p className="text-white text-sm font-bold leading-relaxed">{g.title}</p>
          </Link>
        ))}
    </div>
  );
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function crumbLd(items: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["ホーム", ""], ...items].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `https://seasonsezon.co.jp${path}`,
    })),
  };
}

import Link from "next/link";
import { ChevronDown, Phone, PencilLine, ChevronRight } from "lucide-react";
import { kaigoGuides } from "@/data/kaigo";

export function Heading({ children, note }: { children: React.ReactNode; note?: string }) {
  return (
    <div className="text-center mb-10">
      <h2 className="text-[26px] sm:text-4xl font-black leading-snug text-balance">{children}</h2>
      <div className="mx-auto mt-4 h-1.5 w-14 rounded-full bg-[#F4B183]" />
      {note && <p className="mt-5 text-[#6B5D50]">{note}</p>}
    </div>
  );
}

// 電話とフォームの2つの入口
export function ContactButtons({ formHref = "#soudan", center }: { formHref?: string; center?: boolean }) {
  return (
    <div className={`flex flex-col sm:flex-row gap-3 ${center ? "justify-center items-stretch sm:items-center" : ""}`}>
      <a href="tel:090-1251-6837" className="inline-flex items-center justify-center gap-3 rounded-full bg-[#B8532B] px-7 py-3 text-white hover:bg-[#9F4522] transition-colors">
        <Phone className="w-6 h-6 shrink-0" />
        <span className="leading-tight text-left">
          <span className="block text-xs font-medium">電話で相談する</span>
          <span className="block text-xl font-black">090-1251-6837</span>
        </span>
      </a>
      <Link href={formHref} className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#B8532B] bg-white px-7 py-4 font-bold text-[#B8532B] hover:bg-[#FDF0E6] transition-colors">
        <PencilLine className="w-5 h-5" />
        文章で相談する
      </Link>
    </div>
  );
}

export function KaigoFaq({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="space-y-4">
      {faqs.map((f) => (
        <details key={f.q} className="group rounded-3xl bg-white shadow-[0_4px_20px_rgba(120,90,60,0.08)]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-6 font-bold [&::-webkit-details-marker]:hidden">
            <span>{f.q}</span>
            <ChevronDown className="w-6 h-6 shrink-0 text-[#B8532B] transition-transform group-open:rotate-180" />
          </summary>
          <p className="px-5 sm:px-6 pb-6 text-[#6B5D50]">{f.a}</p>
        </details>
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
            className="flex flex-col rounded-3xl bg-white p-6 shadow-[0_4px_20px_rgba(120,90,60,0.08)] hover:shadow-[0_8px_28px_rgba(120,90,60,0.16)] transition-shadow"
          >
            <p className="text-[#4F7F5E] text-sm font-bold mb-2">{g.label}</p>
            <p className="font-bold leading-relaxed text-base">{g.title}</p>
            <span className="mt-auto pt-4 inline-flex items-center gap-1 text-sm font-bold text-[#B8532B]">
              読んでみる <ChevronRight className="w-4 h-4" />
            </span>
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

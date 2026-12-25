import Link from "next/link";
import { ChevronRight, Phone, Plus } from "lucide-react";
import { kensetsuGuides } from "@/data/kensetsu";

export const TEL = "090-1251-6837";

// 黄色と黒のトラ柄の帯
export function Stripe({ className = "h-3" }: { className?: string }) {
  return <div aria-hidden className={`${className} bg-[repeating-linear-gradient(-45deg,#FFC800_0_18px,#15181B_18px_36px)]`} />;
}

export function Heading({ no, children, note, dark }: { no: string; children: React.ReactNode; note?: string; dark?: boolean }) {
  return (
    <div className="mb-8 sm:mb-12">
      <div className={`flex items-start gap-4 border-b-4 pb-4 ${dark ? "border-[#FFC800]" : "border-[#15181B]"}`}>
        <span className="mt-1 shrink-0 bg-[#FFC800] px-2.5 py-0.5 text-lg font-black text-[#15181B] sm:text-2xl">{no}</span>
        <h2 className="text-[26px] font-black leading-snug sm:text-4xl">{children}</h2>
      </div>
      {note && <p className={`mt-4 ${dark ? "text-white/80" : "text-[#4A5157]"}`}>{note}</p>}
    </div>
  );
}

export function CallButtons({ formHref = "#soudan" }: { formHref?: string }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a href={`tel:${TEL}`} className="flex items-center justify-center gap-3 bg-[#15181B] px-7 py-3 text-white hover:bg-black">
        <Phone className="h-7 w-7 shrink-0 text-[#FFC800]" />
        <span className="leading-tight">
          <span className="block text-xs font-bold">電話で相談（無料）</span>
          <span className="block text-2xl font-black tabular-nums">{TEL}</span>
        </span>
      </a>
      <Link href={formHref} className="flex items-center justify-center gap-1 border-[3px] border-[#15181B] bg-white px-7 py-4 text-lg font-black text-[#15181B] hover:bg-[#F1F1EC]">
        フォームで相談<ChevronRight className="h-5 w-5" />
      </Link>
    </div>
  );
}

export function KensetsuFaq({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="border-t-2 border-[#15181B]">
      {faqs.map((f) => (
        <details key={f.q} className="group border-b-2 border-[#15181B]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold [&::-webkit-details-marker]:hidden">
            <span>{f.q}</span>
            <Plus className="h-6 w-6 shrink-0 transition-transform group-open:rotate-45" />
          </summary>
          <p className="pb-6 text-[#4A5157]">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function GuideLinks({ current }: { current?: string }) {
  return (
    <ul className={`grid gap-4 ${current ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
      {kensetsuGuides.filter((g) => g.slug !== current).map((g) => (
        <li key={g.slug}>
          <Link href={`/kensetsu/${g.slug}`} className="flex h-full flex-col border-2 border-[#15181B] bg-white p-6 hover:bg-[#FFF6D1]">
            <span className="mb-3 self-start bg-[#15181B] px-2 text-sm font-bold text-[#FFC800]">{g.label}</span>
            <span className="font-bold leading-relaxed">{g.title}</span>
            <span className="mt-auto flex items-center pt-4 text-sm font-bold underline">読む<ChevronRight className="h-4 w-4" /></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

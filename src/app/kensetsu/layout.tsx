import Link from "next/link";
import { Noto_Sans_JP } from "next/font/google";
import { Phone } from "lucide-react";
import { Stripe, TEL } from "@/components/kensetsu/KensetsuParts";

const gothic = Noto_Sans_JP({ weight: ["500", "700", "900"], subsets: ["latin"], preload: false });

const nav = [
  ["実績", "/kensetsu#jisseki"],
  ["サービス内容", "/kensetsu#service"],
  ["仕事の分担", "/kensetsu#buntan"],
  ["工程", "/kensetsu#koutei"],
  ["読みもの", "/kensetsu#yomimono"],
];

export default function KensetsuLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${gothic.className} bg-[#F7F7F3] text-[17px] font-medium leading-relaxed text-[#15181B] [word-break:auto-phrase] selection:bg-[#FFC800]`}>
      <header className="sticky top-0 z-50 border-b-2 border-[#15181B] bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <Link href="/kensetsu" className="leading-tight">
            <span className="block text-lg font-black sm:text-xl">建設業の採用SNS</span>
            <span className="block text-[11px] font-bold text-[#4A5157]">運営：株式会社セゾン</span>
          </Link>
          <nav aria-label="建設業向けページ" className="hidden items-center gap-6 text-sm font-bold lg:flex">
            {nav.map(([l, h]) => <Link key={h} href={h} className="hover:underline">{l}</Link>)}
          </nav>
          <a href={`tel:${TEL}`} aria-label={`電話で相談 ${TEL}`} className="flex items-center gap-2 bg-[#FFC800] px-3 py-2 font-black sm:px-4">
            <Phone className="h-5 w-5" /><span className="tabular-nums sm:text-lg">{TEL}</span>
          </a>
        </div>
      </header>
      {children}
      <footer className="bg-[#15181B] pb-24 text-white sm:pb-0">
        <Stripe />
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-2">
          <dl className="grid grid-cols-[6em_1fr] gap-y-2 text-base">
            {[["会社名", "株式会社セゾン"], ["代表", "代表取締役　古田 太陽"], ["創業", "2023年9月"], ["所在地", "東京都足立区新田3-37-12-708"], ["電話", TEL], ["メール", "info@seasonsezon.co.jp"]].map(([k, v]) => (
              <div key={k} className="contents"><dt className="text-[#FFC800]">{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <ul className="space-y-3 text-base md:text-right">
            <li><Link href="/" className="underline">株式会社セゾンのホームページ</Link></li>
            <li><Link href="/about/company" className="underline">会社概要</Link></li>
            <li><Link href="/privacy" className="underline">プライバシーポリシー</Link></li>
          </ul>
        </div>
      </footer>
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t-2 border-[#15181B] sm:hidden">
        <a href={`tel:${TEL}`} className="flex h-14 items-center justify-center gap-2 bg-[#15181B] font-black text-white"><Phone className="h-5 w-5 text-[#FFC800]" />電話する</a>
        <Link href="/kensetsu#soudan" className="flex h-14 items-center justify-center bg-[#FFC800] font-black">フォームで相談</Link>
      </div>
    </div>
  );
}

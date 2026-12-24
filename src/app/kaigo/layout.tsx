import { Zen_Maru_Gothic } from "next/font/google";

// 介護施設向けの特設ページだけ、明るく丸みのある見た目にする
const maru = Zen_Maru_Gothic({ weight: ["500", "700", "900"], subsets: ["latin"], preload: false });

export default function KaigoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${maru.className} min-h-screen bg-[#FBF7F0] text-[#453A30] text-[17px] leading-loose [word-break:auto-phrase] selection:bg-[#F6D9B8]`}>
      {children}
    </div>
  );
}

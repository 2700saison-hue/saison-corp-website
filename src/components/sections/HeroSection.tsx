"use client";

import { useState, useEffect, CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle } from "lucide-react";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const stats = [
  { value: 100,       suffix: "社以上", label: "累計導入実績",       useCommas: false, finalDisplay: undefined    },
  { value: 195,       suffix: "%",     label: "平均ROI",            useCommas: false, finalDisplay: undefined    },
  { value: 100000000, suffix: "",      label: "SNS累計再生数",      useCommas: true,  finalDisplay: "1億回以上"  },
  { value: 200000000, suffix: "",      label: "SNS売上最大達成実績", useCommas: true,  finalDisplay: "2億円"     },
];

export default function HeroSection() {
  const [heroReady, setHeroReady] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroReady(true), 80);
    return () => clearTimeout(t);
  }, []);

  // 各要素のフェードイン・スライドアップ用スタイル生成
  const rise = (delay: number): CSSProperties => ({
    opacity:    heroReady ? 1 : 0,
    transform:  heroReady ? "translateY(0px)" : "translateY(32px)",
    transition: `opacity 0.9s ease ${delay}ms, transform 0.9s ease ${delay}ms`,
  });

  return (
    <>

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(248,248,248,1) 1px, transparent 1px), linear-gradient(90deg, rgba(248,248,248,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Red glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-[#CC2222] opacity-[0.07] blur-[150px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-[#CC2222] opacity-[0.04] blur-[120px] pointer-events-none" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-28 md:py-36">
          <div className="grid md:grid-cols-2 gap-12 items-center">

            {/* ===== LEFT: テキストエリア ===== */}
            <div>
              {/* Eyebrow */}
              <p
                className="text-[#CC2222] text-sm font-bold tracking-[0.25em] mb-8"
                style={rise(0)}
              >
                SNSマーケティング × AIシステム開発
              </p>

              {/* H1 */}
              <h1
                className="text-4xl sm:text-5xl md:text-5xl lg:text-6xl font-bold leading-[1.2] mb-8"
                style={{ fontFamily: "Noto Serif JP, serif" }}
              >
                <span className="block text-[#F8F8F8]" style={rise(150)}>「採用が変わった」</span>
                <span className="block text-[#F8F8F8]" style={rise(300)}>「コストが消えた」と</span>
                <span className="block text-[#CC2222]"  style={rise(480)}>言われ続けて100社。</span>
              </h1>

              {/* Subtitle */}
              <p
                className="text-white/50 text-base sm:text-lg mb-10 leading-relaxed"
                style={rise(650)}
              >
                プロ舞台役者のドラマ型SNS動画で採用難を突破し、
                AIが業務システムを一から開発する——東京のチームです。
              </p>

              {/* CTA Buttons */}
              <div
                className="flex flex-col sm:flex-row gap-4 mb-12"
                style={rise(820)}
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-3 bg-[#CC2222] hover:bg-[#E53333] text-white font-bold px-10 py-5 rounded-full transition-all duration-300 hover:shadow-[0_0_40px_rgba(204,34,34,0.5)] text-base tracking-wide hover:scale-105"
                >
                  無料でご相談する
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/cases"
                  className="inline-flex items-center justify-center gap-3 border-2 border-white/30 hover:border-[#CC2222] text-[#F8F8F8] hover:text-[#CC2222] font-bold px-10 py-5 rounded-full transition-all duration-300 text-base tracking-wide hover:bg-[#CC2222]/5"
                >
                  導入事例を見る
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>

              {/* 業種別の入口 */}
              <div className="mb-10" style={rise(880)}>
                <p className="text-white/60 text-sm mb-3">業種に合わせたご案内</p>
                <div className="grid grid-cols-2 gap-3">
                  <Link href="/kaigo" className="rounded-2xl bg-[#EAF3E8] p-4 text-[#2F4F39] transition-transform hover:scale-105">
                    <span className="block font-bold text-sm sm:text-base">介護施設の方へ →</span>
                    <span className="block text-xs mt-1">職員採用・入居募集のSNS</span>
                  </Link>
                  <Link href="/kensetsu" className="rounded-2xl bg-[#F2C200] p-4 text-[#15181B] transition-transform hover:scale-105">
                    <span className="block font-bold text-sm sm:text-base">建設業の方へ →</span>
                    <span className="block text-xs mt-1">職人・現場の採用のSNS</span>
                  </Link>
                </div>
              </div>

              {/* Trust indicators */}
              <div
                className="flex flex-wrap gap-5 text-white/30 text-xs"
                style={rise(950)}
              >
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#CC2222]/60" />
                  初回相談・お見積り完全無料
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#CC2222]/60" />
                  24時間以内にご返信
                </span>
              </div>
            </div>

            {/* ===== RIGHT: 代表写真 ===== */}
            <div className="relative" style={rise(200)}>
              {/* 写真フレーム */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
                <Image
                  src="/images/team/CEO2.jpeg"
                  alt="代表取締役 古田太陽"
                  fill
                  className="object-cover object-center"
                  style={{ filter: "brightness(1.15) contrast(1.05)" }}
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {/* 下グラデーション */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                {/* 名前バッジ */}
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-white font-bold text-lg" style={{ fontFamily: "Noto Serif JP, serif" }}>
                    古田 太陽
                  </p>
                  <p className="text-white/60 text-xs tracking-widest uppercase mt-0.5">
                    代表取締役 / Founder
                  </p>
                </div>
                {/* 赤い縁取り */}
                <div className="absolute inset-0 rounded-2xl border border-[#CC2222]/20 pointer-events-none" />
              </div>

              {/* フローティング実績バッジ */}
              <div
                className="absolute -left-6 top-1/3 bg-[#141414] border border-white/[0.1] rounded-2xl p-4 shadow-xl"
                style={{ backdropFilter: "blur(12px)" }}
              >
                <p className="text-[#CC2222] font-black text-2xl" style={{ fontFamily: "Noto Serif JP, serif" }}>
                  100社+
                </p>
                <p className="text-white/40 text-xs mt-0.5">累計導入実績</p>
              </div>

              <div
                className="absolute -right-4 bottom-1/4 bg-[#141414] border border-white/[0.1] rounded-2xl p-4 shadow-xl"
                style={{ backdropFilter: "blur(12px)" }}
              >
                <p className="text-[#C9A84C] font-black text-2xl" style={{ fontFamily: "Noto Serif JP, serif" }}>
                  ROI 195%
                </p>
                <p className="text-white/40 text-xs mt-0.5">平均投資対効果</p>
              </div>
            </div>
          </div>

          {/* Stats — 下段 */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-12 border-t border-white/[0.06]"
            style={rise(1050)}
          >
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <p
                  className="text-2xl sm:text-3xl font-bold text-[#F8F8F8] mb-1 whitespace-nowrap"
                  style={{ fontFamily: "Noto Serif JP, serif" }}
                >
                  <AnimatedCounter
                    end={s.value}
                    suffix={s.suffix}
                    delay={300}
                    useCommas={s.useCommas}
                    finalDisplay={s.finalDisplay}
                    trigger={heroReady}
                  />
                </p>
                <p className="text-white/40 text-xs tracking-wider whitespace-nowrap">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-20">
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-px h-14 bg-white animate-pulse" />
        </div>
      </section>
    </>
  );
}

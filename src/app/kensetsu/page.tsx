import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Phone } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import { crumbLd, faqLd } from "@/components/kaigo/KaigoParts";
import KensetsuForm from "@/components/kensetsu/KensetsuForm";
import { CallButtons, GuideLinks, Heading, KensetsuFaq, Stripe, TEL } from "@/components/kensetsu/KensetsuParts";
import { kensetsuColumns } from "@/data/kensetsu";

const URL = "https://seasonsezon.co.jp/kensetsu";
const TITLE = "建設業のSNS運用代行｜職人・施工管理の採用を支援";
const DESCRIPTION =
  "建設会社の採用に向けたSNS運用代行。企画・撮影・編集・投稿・報告まで一括で、月額10万円から。1年間の運用で応募11人・3名採用の実績があります。現場の撮影の注意点も公開。相談無料、全国対応。";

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

const board = [
  ["件名", "若手採用のSNS運用"],
  ["お客様", "山﨑組様（総合建設業）"],
  ["期間", "2023年7月から1年間"],
  ["内容", "Instagram・LINE"],
];

const worries = [
  "求人を出しても、電話が鳴らない",
  "来るのは50代、60代ばかり",
  "紹介会社の手数料が高い",
  "会社名で検索しても、何も出てこない",
  "SNSは作ったが、半年前で止まっている",
  "若い社員に任せたら、続かなかった",
];

const steps = [
  { n: "78", u: "人", t: "LINEに登録" },
  { n: "11", u: "人", t: "応募" },
  { n: "3", u: "名", t: "採用" },
];

// 山﨑組様のInstagramで2023年7月から1年間に投稿したリールを数えたもの（2026年12月24日時点の表示）
const totals = [
  { n: "約618", u: "万回", t: "動画の合計再生数" },
  { n: "219.6", u: "万回", t: "一番見られた動画" },
  { n: "16", u: "本", t: "10万回を超えた動画" },
  { n: "131", u: "本", t: "1年間に出した動画" },
];

const story = [
  ["困っていたこと", "建設の採用が難しく、若い人がなかなか来ない。Instagramはあるが、フォロワーは349人でした。"],
  ["やったこと", "現場の技、職人のあるある、新人と先輩のやりとりを動画にして出し続けました。見た人がLINEで相談できる流れも作りました。"],
  ["1年後", "総フォロワーは11,287人に。SNSを見た11人から応募があり、3名の採用につながりました。"],
];

// [画像, Instagramの番号, 題名, 再生数]
const reels: { t: string; d: string; items: [string, string, string, string][] }[] = [
  {
    t: "技と安全を見せる",
    d: "職人なら、つい口を出したくなる題材です。職人同士の会話が生まれます。",
    items: [
      ["rope", "C8ohEpjSTxp", "ロープワーク みんなは南京結び？", "219.6万"],
      ["bansen", "C8y1UJcScU3", "番線の縛り方 これ言われたことある？", "24万"],
      ["futekisetsu", "CuZFg-FPzr_", "不適切な所はいくつある？", "13.9万"],
    ],
  },
  {
    t: "新人と先輩のやりとり",
    d: "「入ったら、どう教わるのか」が見えます。応募を迷う人の不安を減らします。",
    items: [
      ["showa-reiwa", "Cv68zoHNWc1", "もうすぐ定時！昭和と令和の違い", "38.5万"],
      ["kyuryo", "CvW5g1KrCPd", "給料相談 ○○すれば給料上がる？", "21.4万"],
      ["wakate", "CvmVln1P7MM", "若手の挑戦 ユンボー", "10.2万"],
    ],
  },
  {
    t: "現場あるある",
    d: "同じ仕事の人が「分かる」と思う内容です。経験者にも会社を知ってもらえます。",
    items: [
      ["truck", "Cwzkqjfrikp", "現場あるある トラック", "25.5万"],
      ["shokunin", "CwAGOEwOb9h", "現場あるある 職人", "21.2万"],
      ["kantoku", "Cu9JAIbv9O5", "現場あるある 現場監督", "15.1万"],
    ],
  },
  {
    t: "くすっと笑えるドラマ",
    d: "建設を知らない人も、最後まで見られます。会社の名前を覚えてもらう動画です。",
    items: [
      ["shacho", "CujZAutJZrZ", "従業員が喧嘩しても落ち着いて対処する社長", "14.2万"],
      ["fukushu", "CvwueoUP7OZ", "彼女に復讐された結果", "13.9万"],
      ["hitori", "C6DuUe1rH6_", "現場に1人は必ずいる奴", "13.5万"],
    ],
  },
];

// [作業, 御社, セゾン]
const share: [string, string, string][] = [
  ["企画・台本", "", "●"],
  ["撮影してよい現場を決める", "●", "一緒に確認"],
  ["撮影（機材も持参）", "場所の用意", "●"],
  ["編集・字幕", "", "●"],
  ["公開前の確認", "●", ""],
  ["投稿", "", "●"],
  ["毎月の数字の報告", "", "●"],
  ["面接・採用", "●", ""],
];

// [工程, 始まり(列), 長さ, 担当] 6か月の例
const schedule: [string, number, number, string][] = [
  ["打ち合わせ・見積もり", 1, 1, "bg-[#15181B]"],
  ["アカウントの準備・台本", 1, 2, "bg-[#15181B]"],
  ["撮影・編集", 2, 5, "bg-[#E2A900]"],
  ["投稿", 2, 5, "bg-[#E2A900]"],
  ["毎月の報告・見直し", 2, 5, "bg-[#2F6B4F]"],
];

const estimate = [
  ["企画・台本", "含む"],
  ["撮影・編集", "含む"],
  ["投稿・アカウントの管理", "含む"],
  ["毎月の報告", "含む"],
  ["役者の出演・動画の本数", "内容により変動"],
];

const dramas = [
  ["/images/kaigo/hatadora-1.jpg", "男尊女卑を覆す"],
  ["/images/kaigo/hatadora-2.jpg", "母の小言と、私の成功"],
  ["/images/kaigo/hatadora-3.jpg", "サイレントアプローチ"],
];

const faqs = [
  { q: "建設業のSNS運用代行の費用はいくらですか？", a: "株式会社セゾンのSNS運用代行は月額10万円からです。動画の本数や役者の出演の有無で変わるため、始める前にお見積もりを出します。" },
  { q: "現場が忙しくて、撮影に時間を取れません。", a: "1日にまとめて何本も撮ります。現場を止められないときは、事務所や倉庫での撮影、役者が演じる動画に切り替えられます。" },
  { q: "元請けの現場なので、撮影の許可が出るか分かりません。", a: "撮ってよい場所と人を、最初に一緒に確認します。許可が出ない現場は映さず、別の場所で撮る企画にします。" },
  { q: "社員や職人が顔を出したがりません。", a: "顔を出さなくても作れます。手元や道具の撮影、役者が演じるドラマの形を組み合わせます。" },
  { q: "どんな会社が頼めますか？", a: "総合建設、工務店、設備、電気、塗装、足場、土木、解体など、建設業であればご相談いただけます。会社の規模は問いません。" },
  { q: "東京以外でも頼めますか？", a: "全国対応しています。撮影は現場や会社に伺い、打ち合わせはオンラインでもできます。" },
  { q: "必ず採用できますか？", a: "人数や時期はお約束できません。地域や職種、給与などの条件で変わります。毎月の数字をお見せして、止まっているところを直していきます。" },
];

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "建設業向けSNS運用代行",
  serviceType: "SNS運用代行",
  url: URL,
  description: DESCRIPTION,
  areaServed: "JP",
  audience: { "@type": "BusinessAudience", audienceType: "建設会社・工務店・専門工事会社" },
  provider: { "@type": "Organization", name: "株式会社セゾン", url: "https://seasonsezon.co.jp", telephone: TEL },
};

const wrap = "mx-auto max-w-6xl px-5";
const sec = "scroll-mt-16 py-16 sm:py-24";

export default function KensetsuPage() {
  return (
    <>
      <JsonLd data={serviceLd} />
      <JsonLd data={faqLd(faqs)} />
      <JsonLd data={crumbLd([["建設業の採用SNS", "/kensetsu"]])} />

      <section className="bg-[#FFC800]">
        <div className={`${wrap} grid items-center gap-10 py-12 sm:py-20 lg:grid-cols-[1.15fr_1fr]`}>
          <div>
            <h1>
              <span className="mb-4 inline-block bg-[#15181B] px-3 py-1 font-bold text-[#FFC800]">建設業のSNS運用代行</span>
              <span className="block whitespace-nowrap text-[min(36px,10vw)] font-black leading-[1.25] sm:text-6xl">人が来ない会社を、<br />人が来る会社に。</span>
            </h1>
            <p className="my-6 text-lg font-bold">
              御社の現場と人を動画にして、採用につなげます。<br />企画も撮影も投稿も、セゾンが引き受けます。
            </p>
            <CallButtons />
          </div>

          {/* 工事黒板 */}
          <figure className="border-[10px] border-[#8A5A2B] bg-[#1F4D3A] p-5 text-white shadow-[8px_8px_0_#15181B] sm:p-7">
            <table className="w-full border-collapse text-left">
              <tbody>
                {board.map(([k, v]) => (
                  <tr key={k} className="border-2 border-white/70">
                    <th scope="row" className="w-[5.5em] border-r-2 border-white/70 px-3 py-2 font-bold">{k}</th>
                    <td className="px-3 py-2 font-bold">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-5 grid grid-cols-2 text-center">
              <p><span className="block font-bold">応募</span><span className="text-6xl font-black text-[#FFE27A] sm:text-7xl">11</span><span className="text-2xl font-black">人</span></p>
              <p><span className="block font-bold">採用</span><span className="text-6xl font-black text-[#FFE27A] sm:text-7xl">3</span><span className="text-2xl font-black">名</span></p>
            </div>
            <figcaption className="mt-3 text-center text-sm">SNS経由の人数。成果は地域や条件で変わります。</figcaption>
          </figure>
        </div>
        <Stripe />
      </section>

      <section className={sec}>
        <div className={wrap}>
          <Heading no="1">こんなことで、困っていませんか</Heading>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {worries.map((w) => (
              <li key={w} className="flex items-center gap-4 border-b border-[#15181B]/25 py-4 text-lg font-bold sm:text-xl">
                <span aria-hidden className="h-6 w-6 shrink-0 border-[3px] border-[#15181B] bg-white" />{w}
              </li>
            ))}
          </ul>
          <p className="mt-8 text-lg font-bold">ひとつでも当てはまれば、お力になれるかもしれません。</p>
        </div>
      </section>

      <section id="jisseki" className={`${sec} bg-[#15181B] text-white`}>
        <div className={wrap}>
          <Heading no="2" dark note="千葉で100年以上続く総合建設会社、山﨑組様の例です。">実績</Heading>
          <ol className="mb-10 grid gap-6 md:grid-cols-3">
            {story.map(([k, v]) => (
              <li key={k} className="border-l-4 border-[#FFC800] pl-4">
                <h3 className="mb-1 text-xl font-black text-[#FFC800]">{k}</h3>
                <p className="text-white/90">{v}</p>
              </li>
            ))}
          </ol>
          <ol className="grid gap-3 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.t} className={`p-6 text-center ${i === 2 ? "bg-[#FFC800] text-[#15181B]" : "bg-white/10"}`}>
                <p className="text-lg font-bold">{s.t}</p>
                <p className="font-black"><span className="text-7xl">{s.n}</span><span className="text-2xl">{s.u}</span></p>
              </li>
            ))}
          </ol>
          <table className="mt-8 w-full border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-white/40 text-sm sm:text-base"><th className="py-3 font-bold">項目</th><th className="py-3 font-bold">運用前</th><th className="py-3 font-bold">1年後</th></tr>
            </thead>
            <tbody>
              {[["総フォロワー数", "349人", "11,287人"], ["1か月に見た人の数", "4,295", "97,824"]].map(([k, a, b]) => (
                <tr key={k} className="border-b border-white/25"><th scope="row" className="py-4 pr-3 font-bold">{k}</th><td className="py-4 pr-3 tabular-nums">{a}</td><td className="py-4 text-xl font-black tabular-nums text-[#FFC800] sm:text-3xl">{b}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-sm text-white/70">1年間の運用当時の数字です。成果は地域や条件で変わります。</p>

          <h3 className="mb-5 mt-14 text-2xl font-black sm:text-3xl">1年間で出した動画、これだけ見られました</h3>
          <ul className="grid grid-cols-2 gap-px border border-white/25 bg-white/25 lg:grid-cols-4">
            {totals.map((x) => (
              <li key={x.t} className="bg-[#15181B] px-2 py-6 text-center">
                <p className="whitespace-nowrap font-black text-[#FFC800]"><span className="text-[min(30px,8vw)] tabular-nums sm:text-5xl">{x.n}</span><span className="text-sm sm:text-lg">{x.u}</span></p>
                <p className="mt-1 text-sm font-bold sm:text-base">{x.t}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-white/70">山﨑組様のInstagramに、2023年7月から2024年6月に投稿した動画です。再生数は2026年12月24日時点の表示を数えました。</p>
        </div>
      </section>

      <section className={sec}>
        <div className={wrap}>
          <Heading no="3" note="施工写真を並べるだけでは、応募は増えません。山﨑組様の1年間で、よく見られた動画です。押すとInstagramで見られます。">どんな動画を出すのか</Heading>
          <div className="grid gap-x-10 gap-y-12 lg:grid-cols-2">
            {reels.map((g) => (
              <div key={g.t}>
                <h3 className="text-2xl font-black">{g.t}</h3>
                <p className="mb-4 mt-1 text-[#4A5157] lg:min-h-[3.5em]">{g.d}</p>
                <ul className="grid grid-cols-3 gap-2 sm:gap-3">
                  {g.items.map(([img, id, t, v]) => (
                    <li key={id}>
                      <a href={`https://www.instagram.com/reel/${id}/`} target="_blank" rel="noopener noreferrer" className="group block">
                        <Image src={`/images/kensetsu/${img}.jpg`} alt={`山﨑組様の動画「${t}」の表紙`} width={396} height={703} sizes="(min-width: 1024px) 180px, 33vw" className="w-full border-2 border-[#15181B]" />
                        <span className="block whitespace-nowrap bg-[#15181B] py-1.5 text-center font-black text-[#FFC800]"><span className="text-lg tabular-nums sm:text-2xl">{v}</span><span className="text-xs sm:text-sm">回再生</span></span>
                        <span className="mt-1.5 block text-sm font-bold leading-snug group-hover:underline">{t}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-[#4A5157]">再生数は2026年12月24日時点の表示です。お顔はぼかしています。</p>
          <div className="mt-14 grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h3 className="mb-4 text-2xl font-black sm:text-3xl">現場を映せないときは、<br />役者が演じます</h3>
              <p>セゾンは、プロの舞台役者が出るドラマ型の動画を作っています。元請けの許可が出ない現場でも、社員が顔を出したくなくても、仕事のやりがいを伝えられます。</p>
              <p className="mt-4"><a href="https://www.tiktok.com/@hataraku_drama" target="_blank" rel="noopener noreferrer" className="inline-flex items-center font-bold underline">作品「はたらくってドラマだ！」をTikTokで見る<ChevronRight className="h-5 w-5" /></a></p>
            </div>
            <ul className="grid grid-cols-3 gap-2">
              {dramas.map(([src, t]) => (
                <li key={src}><Image src={src} alt={`ショートドラマ「${t}」の場面`} width={294} height={373} sizes="(min-width: 1024px) 180px, 33vw" className="w-full" /></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="buntan" className={`${sec} bg-white`}>
        <div className={wrap}>
          <Heading no="4" note="本業の手を止めないように、手のかかるところはセゾンが持ちます。">仕事の分担</Heading>
          <table className="w-full border-collapse border-2 border-[#15181B] text-center">
            <thead><tr className="bg-[#15181B] text-white"><th className="p-3 text-left">作業</th><th className="w-[27%] p-3">御社</th><th className="w-[27%] bg-[#FFC800] p-3 text-[#15181B]">セゾン</th></tr></thead>
            <tbody>
              {share.map(([t, a, b]) => (
                <tr key={t} className="border-b border-[#15181B]/40">
                  <th scope="row" className="p-3 text-left font-bold">{t}</th>
                  {[a, b].map((v, i) => (
                    <td key={i} className={`border-l border-[#15181B]/40 p-3 ${i ? "bg-[#FFF6D1]" : ""} ${v === "●" ? "text-2xl" : "text-sm font-bold"}`}>
                      {v === "●" ? <><span aria-hidden>●</span><span className="sr-only">担当</span></> : v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-12 border-l-[10px] border-[#FFC800] bg-[#F7F7F3] p-6 sm:p-8">
            <h3 className="mb-3 text-xl font-black sm:text-2xl">撮影の前に、現場の決まりを確認します</h3>
            <ul className="grid gap-2 sm:grid-cols-2">
              {["発注者・元請けの撮影許可", "ヘルメットなど、必要な装備", "立ち入ってよい場所と時間", "図面・表札・車のナンバーの映り込み"].map((t) => <li key={t} className="flex gap-3 font-bold"><span aria-hidden>■</span>{t}</li>)}
            </ul>
            <p className="mt-4"><Link href="/kensetsu/satsuei" className="font-bold underline">現場を撮影するときの注意点を読む</Link></p>
          </div>
        </div>
      </section>

      <section id="koutei" className={sec}>
        <div className={wrap}>
          <Heading no="5" note="6か月の場合の例です。時期は、ご相談のうえで決めます。">工程表</Heading>
          <div className="border-2 border-[#15181B] bg-white">
            <div className="grid grid-cols-[7.5em_repeat(6,1fr)] border-b-2 border-[#15181B] bg-[#15181B] text-center text-sm font-bold text-white sm:grid-cols-[14em_repeat(6,1fr)] sm:text-base">
              <span className="p-2 text-left">工程</span>
              {[1, 2, 3, 4, 5, 6].map((m) => <span key={m} className="border-l border-white/30 py-2">{m}<span className="hidden sm:inline">か月目</span></span>)}
            </div>
            {schedule.map(([t, from, len, color]) => (
              <div key={t} className="grid grid-cols-[7.5em_repeat(6,1fr)] items-center border-b border-[#15181B]/25 last:border-0 sm:grid-cols-[14em_repeat(6,1fr)]">
                <span className="p-2 text-sm font-bold leading-snug sm:py-4 sm:text-base">{t}</span>
                <span style={{ gridColumn: `${from + 1} / span ${len}` }} className={`mx-1 h-6 ${color}`}><span className="sr-only">{from}か月目から{from + len - 1}か月目</span></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ryoukin" className={`${sec} bg-white`}>
        <div className={wrap}>
          <Heading no="6">料金</Heading>
          <div className="mx-auto max-w-3xl border-2 border-[#15181B] bg-white p-5 sm:p-10">
            <p className="mb-6 text-center text-2xl font-black tracking-[0.5em]">御見積書<span className="ml-1 align-middle text-sm tracking-normal">（例）</span></p>
            <p className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b-4 border-double border-[#15181B] pb-3 font-black">
              <span className="text-lg">SNS運用代行　一式</span>
              <span className="text-2xl">月額 <span className="text-5xl sm:text-6xl">10</span>万円から</span>
            </p>
            <table className="w-full border-collapse">
              <tbody>
                {estimate.map(([k, v]) => <tr key={k} className="border-b border-[#15181B]/30"><th scope="row" className="py-3 text-left font-bold">{k}</th><td className="py-3 text-right">{v}</td></tr>)}
              </tbody>
            </table>
            <p className="mt-6 text-sm text-[#4A5157]">金額は、始める前に見積書でお出しします。ご納得いただいてから始めます。</p>
          </div>
          <p className="mx-auto mt-6 max-w-3xl text-base"><Link href="/kensetsu/ryokin" className="font-bold underline">月10万円の中身と、見積もりの見方を読む</Link></p>
          <p className="mx-auto mt-6 max-w-3xl text-base">
            社員の方向けのSNS・AI研修には、国の助成金が使える場合があります（条件と審査があり、月々の運用代行の費用は対象外です）。
            <Link href="/service/subsidy" className="font-bold underline">助成金について</Link>
          </p>
        </div>
      </section>

      <section className={sec}>
        <div className={wrap}>
          <Heading no="7">よく聞かれること</Heading>
          <KensetsuFaq faqs={faqs} />
        </div>
      </section>

      <section id="yomimono" className={`${sec} bg-white`}>
        <div className={wrap}>
          <Heading no="8" note="ご自分でやってみたい方も、参考にしてください。">建設業のSNSと採用の読みもの</Heading>
          <GuideLinks />
          <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">
            {kensetsuColumns.map(([slug, t]) => (
              <li key={slug} className="border-b border-[#15181B]/25">
                <Link href={`/column/${slug}`} className="flex items-center justify-between py-4 font-bold hover:underline">{t}<ChevronRight className="h-5 w-5 shrink-0" /></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Stripe />
      <section id="soudan" className="scroll-mt-16 bg-[#FFC800] py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-5">
          <h2 className="text-center text-3xl font-black leading-snug sm:text-5xl">まずは、話だけでも。</h2>
          <p className="mt-4 text-center font-bold">相談も見積もりも無料です。</p>
          <a href={`tel:${TEL}`} className="my-8 flex flex-col items-center bg-[#15181B] p-6 text-white hover:bg-black">
            <span className="flex items-center gap-2 font-bold"><Phone className="h-5 w-5 text-[#FFC800]" />電話のほうが早い方はこちら</span>
            <span className="text-[34px] font-black tabular-nums text-[#FFC800] sm:text-6xl">{TEL}</span>
          </a>
          <KensetsuForm />
        </div>
      </section>
    </>
  );
}

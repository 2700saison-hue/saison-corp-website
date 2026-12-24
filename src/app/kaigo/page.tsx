import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Clapperboard, Building2, Lightbulb, UserPlus, Wallet, PauseCircle, Clock, ShieldQuestion, Sprout, CalendarDays, CheckCheck, Video, Check } from "lucide-react";
import JsonLd from "@/components/seo/JsonLd";
import KaigoForm from "@/components/kaigo/KaigoForm";
import { HeroIllustration } from "@/components/kaigo/Illustrations";
import { ContactButtons, Heading, KaigoFaq, KaigoGuideLinks, crumbLd, faqLd } from "@/components/kaigo/KaigoParts";

const URL = "https://seasonsezon.co.jp/kaigo";
const TITLE = "介護施設のSNS運用代行｜職員採用と利用者募集を支援";
const DESCRIPTION =
  "介護施設・介護事業所向けのSNS運用代行。企画・撮影・編集・投稿・分析まで一括で、月額10万円から。顔出しなしの運用も可能。職員採用や利用者募集の無料相談を受け付けています。";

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

const strengths = [
  { icon: Clapperboard, t: "ドラマ型の動画が作れます", d: "役者が演じる短いドラマにできます。職員さんや利用者さんが顔を出さなくても、仕事のやりがいや施設の空気が伝わります。" },
  { icon: Building2, t: "介護施設の運用で成果を出しています", d: "株式会社マザアス様、株式会社ケアメディカル様など、介護の会社のSNSで、採用につながる結果が出ています。" },
  { icon: Lightbulb, t: "介護で見られる内容を知っています", d: "介助のOKとNG、介護職の2択、現役スタッフへの質問など、現場向けの企画を持っています。ゼロから考えていただく必要はありません。" },
];

const results = [
  { img: "/images/kaigo/account-mazasu.jpg", h: 1190, name: "株式会社マザアス様", lead: "始めて7か月で", big: "1万フォロワー", sub: "採用の応募が", big2: "毎月3〜5件", links: [["Instagram", "https://www.instagram.com/motherth.kk_recruit/"], ["TikTok", "https://www.tiktok.com/@heart_work_motherth"]] },
  { img: "/images/kaigo/account-caremedical.jpg", h: 870, w: 640, name: "株式会社ケアメディカル様", lead: "1年間の運用で、SNSから", big: "介護士9名を採用", sub: "InstagramとTikTokの合計", big2: "1万フォロワー超", links: [["Instagram", "https://www.instagram.com/caremedical2013/"], ["TikTok", "https://www.tiktok.com/@caremedical2013"]] },
  { img: "/images/kaigo/account-eldero-ig.jpg", h: 518, w: 660, name: "介護施設のエルデロ様", lead: "千葉・埼玉の介護施設", big: "現場の本音を発信", sub: "Instagramのフォロワー", big2: "4,600人以上", links: [["Instagram", "https://www.instagram.com/eldero_care_recruit/"], ["TikTok", "https://www.tiktok.com/@kaze_kaigo1210"]] },
];

const dramas = [
  ["/images/kaigo/drama-1.jpg", "介助のNG例を紹介する動画"],
  ["/images/kaigo/drama-2.jpg", "介護の疑問に答える動画"],
  ["/images/kaigo/drama-3.jpg", "家族向けに介護の知識を伝える動画"],
];

const hatadora = [
  ["/images/kaigo/hatadora-1.jpg", "男尊女卑を覆す"],
  ["/images/kaigo/hatadora-2.jpg", "母の小言と、私の成功"],
  ["/images/kaigo/hatadora-3.jpg", "サイレントアプローチ"],
];

const problems = [
  { icon: UserPlus, t: "求人を出しても、応募が来ない" },
  { icon: Wallet, t: "人材紹介の手数料が重い" },
  { icon: PauseCircle, t: "SNSを作ったけれど、止まっている" },
  { icon: Clock, t: "忙しくて、担当できる人がいない" },
  { icon: ShieldQuestion, t: "利用者さんの写真が不安で、出せない" },
  { icon: Sprout, t: "施設の良さが、伝わっていない" },
];

const yours = [
  { icon: CalendarDays, t: "撮影の日を決める", d: "ご都合のよい日をお聞きします。まとめて撮るので、何度も時間を空ける必要はありません。" },
  { icon: CheckCheck, t: "できた動画を確認する", d: "公開する前に見ていただきます。確認の担当を1人決めてください。" },
];

const flow = [
  ["お電話・フォームで相談", "今困っていることを、そのままお話しください。"],
  ["ご提案", "何をどのくらい出すか、費用はいくらかをお伝えします。"],
  ["撮影の準備", "台本と、撮ってよい場所・人を一緒に確認します。"],
  ["撮影して、投稿", "確認していただいた内容を公開します。"],
  ["月に1回の振り返り", "どれくらい見られたかを確かめて、次を直します。"],
];

const faqs = [
  { q: "介護施設のSNS運用代行の費用はいくらですか？", a: "株式会社セゾンのSNS運用代行は月額10万円からです。媒体や本数によって変わるため、無料相談のうえでお見積もりします。" },
  { q: "利用者や職員の顔を出さなくても運用できますか？", a: "できます。役者が演じるドラマ型の動画や、後ろ姿・手元の撮影を組み合わせます。" },
  { q: "どんな介護事業所が相談できますか？", a: "特別養護老人ホーム、有料老人ホーム、グループホーム、デイサービス、訪問介護など、介護の事業所であればご相談いただけます。" },
  { q: "東京以外の施設でも依頼できますか？", a: "全国対応しています。撮影は施設などに伺い、打ち合わせと運用はオンラインで進めます。" },
  { q: "SNSを担当できる職員がいなくても大丈夫ですか？", a: "大丈夫です。企画から投稿までお引き受けします。内容を確認する担当の方を1人決めてください。" },
];

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "介護施設向けSNS運用代行",
  serviceType: "SNS運用代行",
  url: URL,
  description: DESCRIPTION,
  areaServed: "JP",
  audience: { "@type": "BusinessAudience", audienceType: "介護施設・介護事業所" },
  provider: { "@type": "Organization", name: "株式会社セゾン", url: "https://seasonsezon.co.jp", telephone: "090-1251-6837" },
};

export default function KaigoPage() {
  return (
    <>
      <JsonLd data={serviceLd} />
      <JsonLd data={faqLd(faqs)} />
      <JsonLd data={crumbLd([["介護施設の方へ", "/kaigo"]])} />

      <section className="px-5 pt-28 pb-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="text-center lg:text-left">
            <h1 className="font-black leading-snug">
              <span className="mb-5 inline-block rounded-full bg-[#E4F0E4] px-5 py-1 text-sm font-bold text-[#3F6B4E]">介護施設のSNS運用代行</span>
              <span className="block text-[32px] sm:text-5xl">介護に強い、<br />ドラマ型動画の<br />SNS運用会社です。</span>
            </h1>
            <p className="mt-6 text-[#6B5D50]">
              介護施設のSNSで、フォロワーを増やし、職員の採用につなげてきました。
              企画も撮影も投稿も、私たちがまとめてお引き受けします。
            </p>
            <ul className="my-5 inline-block space-y-1 text-left font-bold">
              {["顔を出さずに作れるドラマ型の動画", "介護施設の運用実績と知見", "研修には国の助成金も（条件あり）"].map((t) => (
                <li key={t} className="flex gap-2"><Check className="mt-1.5 h-5 w-5 shrink-0 text-[#4F7F5E]" />{t}</li>
              ))}
            </ul>
            <div className="flex justify-center lg:justify-start"><ContactButtons /></div>
            <p className="mt-3 text-sm text-[#6B5D50]">ご相談は無料です</p>
          </div>
          <HeroIllustration className="mx-auto w-full max-w-xl" />
        </div>
      </section>

      <section className="bg-[#FCEBDA] px-5 py-16">
        <div className="mx-auto max-w-5xl">
          <Heading>ほかの会社と、<br className="sm:hidden" />違うところ</Heading>
          <div className="grid gap-4 lg:grid-cols-3">
            {strengths.map(({ icon: Icon, t, d }) => (
              <div key={t} className="rounded-3xl bg-white p-7 text-center">
                <span className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#FCEBDA] text-[#B8532B]"><Icon className="h-10 w-10" /></span>
                <h3 className="mb-2 text-xl font-black">{t}</h3>
                <p className="text-base text-[#6B5D50]">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <Heading note="求人票では伝わらない現場を、役者が演じる短いドラマにします。">ドラマ型の動画を<br className="sm:hidden" />作っています</Heading>
          <h3 className="mb-4 text-center text-xl font-black">介護が題材の作品<br />「寄り添う仕事が『人生』を支える」</h3>
          <ul className="mx-auto mb-4 grid max-w-md grid-cols-2 gap-4">
            {[["1", "https://www.tiktok.com/@hataraku_drama/video/7605915946813017352"], ["2", "https://www.tiktok.com/@hataraku_drama/video/7610724072900545813"]].map(([n, href]) => (
              <li key={n} className="text-center">
                <a href={href} target="_blank" rel="noopener noreferrer" className="block">
                  <Image src={`/images/kaigo/hatadora-kaigo-${n}.jpg`} alt={`訪問介護が題材のショートドラマ 第${n}話の場面`} width={214} height={260} sizes="220px" className="w-full rounded-2xl shadow-[0_4px_20px_rgba(120,90,60,0.15)]" />
                  <span className="mt-2 block text-sm font-bold text-[#B8532B] underline">第{n}話を見る</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mb-12 text-center text-sm text-[#6B5D50]">訪問介護のヘルパーと、ある親子のお話です。</p>

          <h3 className="mb-4 text-center text-lg font-black">ほかの仕事の作品</h3>
          <ul className="grid grid-cols-3 gap-3 sm:gap-5">
            {hatadora.map(([src, t]) => (
              <li key={src} className="text-center">
                <Image src={src} alt={`ショートドラマ「${t}」の場面`} width={294} height={373} sizes="(min-width: 1024px) 290px, 33vw" className="w-full rounded-2xl shadow-[0_4px_20px_rgba(120,90,60,0.15)]" />
                <p className="mt-2 text-xs font-bold leading-relaxed sm:text-sm">{t}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center font-bold">ショートドラマ「はたらくってドラマだ！」</p>
          <div className="mt-3 flex justify-center gap-3">
            {[["Instagram", "https://www.instagram.com/hataraku_drama/"], ["TikTok", "https://www.tiktok.com/@hataraku_drama"]].map(([label, href]) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#B8532B] px-5 py-3 text-sm font-bold text-white">{label}で見る</a>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-5xl">
          <Heading note="実際のアカウントの画面です。">お手伝いした介護施設</Heading>
          <p className="mx-auto mb-8 max-w-2xl rounded-2xl bg-white px-5 py-4 text-center text-sm text-[#6B5D50]">
            このホームページでは、お客様の職員の方や利用者さんのお顔が映るものは、掲載を控えさせていただいています（画面のお顔はぼかしています）。実際の投稿は、各アカウントのリンクからご覧ください。
          </p>
          <div className="grid gap-5 lg:grid-cols-3">
            {results.map((r) => (
              <div key={r.name} className="flex flex-col rounded-[2rem] bg-white p-6 text-center shadow-[0_4px_20px_rgba(120,90,60,0.10)]">
                <div className="mb-5 flex h-[420px] items-center justify-center overflow-hidden rounded-2xl bg-[#FBF7F0]">
                  <Image src={r.img} alt={`${r.name}のSNSアカウントの画面`} width={r.w ?? 647} height={r.h} sizes="(min-width: 1024px) 300px, 80vw" className="h-auto max-h-full w-auto max-w-full" />
                </div>
                <p className="font-black">{r.name}</p>
                <p className="mt-3 text-base">{r.lead}</p>
                <p className="text-2xl font-black text-[#B8532B]">{r.big}</p>
                <p className="mt-2 text-base">{r.sub}</p>
                <p className="text-2xl font-black text-[#B8532B]">{r.big2}</p>
                <div className="mt-auto flex justify-center gap-3 pt-5">
                  {r.links.map(([label, href]) => (
                    <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${r.name}の${label}を開く`} className="rounded-full border-2 border-[#B8532B] px-4 py-2 text-sm font-bold text-[#B8532B]">{label}を見る</a>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-center text-sm text-[#6B5D50]">数字は運用当時、または2026年12月時点のものです。成果は施設の地域や条件によって異なります。</p>

          <h3 className="mb-5 mt-14 text-center text-xl font-black">こんな動画を投稿しています</h3>
          <ul className="grid grid-cols-3 gap-3 sm:gap-5">
            {dramas.map(([src, t]) => (
              <li key={src} className="text-center">
                <Image src={src} alt={t} width={647} height={1150} sizes="(min-width: 1024px) 300px, 33vw" className="rounded-2xl shadow-[0_4px_20px_rgba(120,90,60,0.15)]" />
                <p className="mt-2 text-xs font-bold leading-relaxed sm:text-sm">{t}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-5xl">
          <Heading>こんなこと、ありませんか？</Heading>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {problems.map(({ icon: Icon, t }) => (
              <li key={t} className="flex items-center gap-4 rounded-3xl bg-white p-5 shadow-[0_4px_20px_rgba(120,90,60,0.08)] lg:flex-col lg:text-center">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#FCEBDA] text-[#B8532B]"><Icon className="h-7 w-7" /></span>
                <span className="font-bold leading-relaxed">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#EAF3E8] px-5 py-16">
        <div className="mx-auto max-w-4xl">
          <Heading note="企画、撮影、編集、投稿、数字の確認は、私たちが行います。">施設にお願いするのは、<br className="sm:hidden" />2つだけ</Heading>
          <div className="grid gap-4 sm:grid-cols-2">
            {yours.map(({ icon: Icon, t, d }, i) => (
              <div key={t} className="rounded-3xl bg-white p-7 text-center">
                <span className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#E4F0E4] text-[#3F6B4E]"><Icon className="h-10 w-10" /></span>
                <h3 className="mb-2 text-xl font-black">{i + 1}. {t}</h3>
                <p className="text-base text-[#6B5D50]">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto grid max-w-5xl items-center gap-8 lg:grid-cols-2">
          <figure>
            <Image src="/images/kaigo/satsuei.jpg" alt="照明とカメラを使ったセゾンの撮影の様子" width={1400} height={1050} sizes="(min-width: 1024px) 500px, 100vw" className="rounded-[2rem] shadow-[0_8px_30px_rgba(120,90,60,0.18)]" />
            <div className="mt-3 grid grid-cols-3 gap-3">
              {[["studio-1", "台本を確認しながらの撮影"], ["studio-2", "カメラと照明を使った撮影"], ["studio-0", "ベッドを置いた撮影の場面づくり"]].map(([f, alt]) => (
                <Image key={f} src={`/images/kaigo/${f}.jpg`} alt={alt} width={1400} height={1050} sizes="(min-width: 1024px) 160px, 33vw" className="rounded-2xl" />
              ))}
            </div>
            <figcaption className="mt-3 text-center text-sm text-[#6B5D50]">当社の撮影の様子</figcaption>
          </figure>
          <div>
            <h2 className="mb-5 flex items-center gap-3 text-[26px] font-black leading-snug sm:text-3xl"><Video className="h-8 w-8 shrink-0 text-[#B8532B]" />撮影は、私たちが伺います</h2>
            <p className="mb-5 text-[#6B5D50]">カメラや照明は持っていきます。撮り方を覚える必要はありません。</p>
            <ul className="space-y-3">
              {["顔を出さなくても作れます（役者が演じるドラマの形）", "撮ってよい場所と人は、最初に一緒に決めます", "全国の施設に伺います"].map((t) => (
                <li key={t} className="flex gap-3 font-bold"><Check className="mt-1.5 h-5 w-5 shrink-0 text-[#4F7F5E]" />{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <Heading>費用のこと</Heading>
          <p className="font-bold">動画づくりから投稿まで、まとめて</p>
          <p className="my-2 text-4xl font-black sm:text-5xl">月額<span className="text-[#B8532B]">10万円</span>から</p>
          <p className="text-[#6B5D50]">出す本数などで変わります。始める前に、お見積もりをお見せします。</p>
          <div className="mt-10 rounded-[2rem] bg-[#EAF3E8] p-7 text-left sm:p-9">
            <h3 className="mb-3 text-center text-xl font-black">研修には、国の助成金が使える場合があります</h3>
            <p>職員の方向けのSNS・AI研修は、<b>人材開発支援助成金</b>の対象になる場合があります。中小企業の場合、<b className="text-[#B8532B]">研修の費用の最大75%</b>が助成されます。</p>
            <p className="mt-3 text-sm text-[#6B5D50]">条件と審査があり、研修を始める前の届け出が必要です。制度には期限があります。上の月々の運用代行の費用は対象外です。</p>
            <p className="mt-3 text-center"><Link href="/service/subsidy" className="font-bold text-[#B8532B] underline">助成金について詳しく見る</Link></p>
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <Heading>ご相談から投稿まで</Heading>
          <ol>
            {flow.map(([t, d], i) => (
              <li key={t} className="relative flex gap-5 pb-6 last:pb-0">
                {i < flow.length - 1 && <span className="absolute left-6 top-12 bottom-0 w-1 bg-[#F6D9B8]" />}
                <span className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-[#B8532B] text-xl font-black text-white">{i + 1}</span>
                <div className="flex-1 rounded-3xl bg-white p-5 shadow-[0_4px_20px_rgba(120,90,60,0.08)]">
                  <h3 className="font-black">{t}</h3>
                  <p className="text-base text-[#6B5D50]">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <Heading note="聞きたいところを押すと、答えが出ます。">よくある質問</Heading>
          <KaigoFaq faqs={faqs} />
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-5xl">
          <Heading>読みもの</Heading>
          <KaigoGuideLinks />
          <p className="mt-8 text-center text-sm text-[#6B5D50]">
            サービス全体の内容は<Link href="/service/sns" className="text-[#B8532B] underline">SNS運用代行のページ</Link>をご覧ください。
          </p>
        </div>
      </section>

      <section id="soudan" className="scroll-mt-20 bg-[#EAF3E8] px-5 py-16">
        <div className="mx-auto max-w-2xl">
          <Heading note="「何から始めればよいか分からない」でも大丈夫です。">まずは、無料でご相談ください</Heading>
          <div className="mb-8 flex justify-center">
            <a href="tel:090-1251-6837" className="text-center">
              <span className="block text-sm font-bold">お電話が早い方はこちら</span>
              <span className="block text-3xl font-black text-[#B8532B] underline underline-offset-4">090-1251-6837</span>
            </a>
          </div>
          <KaigoForm />
          <p className="mt-6 text-center text-sm text-[#6B5D50]">
            株式会社セゾン（東京都足立区新田3-37-12-708）<br />info@seasonsezon.co.jp
          </p>
        </div>
      </section>
    </>
  );
}

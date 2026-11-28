import StatusBeacon from "../components/soloptilink/StatusBeacon";
import ChunkRecovery from "../lib/self-recovery/ChunkRecovery";
import ConnectionGuard from "../lib/self-recovery/ConnectionGuard";
import type { Metadata, Viewport } from "next";
import { Noto_Serif_JP, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingCTA from "@/components/ui/FloatingCTA";
import JsonLd from "@/components/seo/JsonLd";
import GoogleAnalytics from "@/components/seo/GoogleAnalytics";

const notoSerifJP = Noto_Serif_JP({
  weight: ["400", "500", "600", "700", "900"],
  subsets: ["latin"],
  variable: "--font-noto-serif",
  display: "swap",
});

const notoSansJP = Noto_Sans_JP({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-noto-sans",
  display: "swap",
});

const BASE_URL = "https://seasonsezon.co.jp";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#CC2222",
};

export const metadata: Metadata = {
  title: {
    default: "株式会社セゾン | SNS×AI×DXで企業変革を牽引するマーケティングパートナー",
    template: "%s | 株式会社セゾン",
  },
  description:
    "株式会社セゾンは、SNS運用代行・SoloptiLink AI・ホームページ制作・LP制作・公式LINE構築など幅広いデジタルマーケティングを提供。累計100社以上の導入実績。東京都足立区発。無料相談受付中。",
  keywords: [
    "株式会社セゾン",
    "SNS運用代行",
    "SoloptiLink AI",
    "デジタルマーケティング",
    "ホームページ制作",
    "LP制作",
    "公式LINE構築",
    "SNS×AI",
    "DX支援",
    "ドラマ型SNS動画",
    "SNSマーケティング",
    "Instagram運用",
    "中小企業 マーケティング",
    "補助金 SNS運用",
    "古田太陽",
    "SNS運用代行 東京",
    "AI導入支援 中小企業",
    "採用動画 制作",
    "ドラマ型 採用SNS",
    "DX 東京 中小企業",
    "足立区 デジタルマーケティング",
    "セゾン 株式会社",
    "SNS集客 代行",
    "採用 Instagram 代行",
    "IT導入補助金 活用",
  ],
  authors: [{ name: "株式会社セゾン", url: BASE_URL }],
  creator: "株式会社セゾン",
  publisher: "株式会社セゾン",
  metadataBase: new URL(BASE_URL),
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: BASE_URL,
    siteName: "株式会社セゾン",
    title: "株式会社セゾン | SNS×AI×DXで企業変革を牽引するマーケティングパートナー",
    description:
      "SNS運用・AI導入・DX支援で企業を変革する伴走者。累計100社以上の実績。無料相談受付中。",
    images: [
      {
        url: `${BASE_URL}/images/logos/ogp.png`,
        width: 1200,
        height: 630,
        alt: "株式会社セゾン",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "株式会社セゾン | SNS×AI×DXで企業変革を牽引するマーケティングパートナー",
    description:
      "SNS運用・AI導入・DX支援で企業を変革する伴走者。累計100社以上の実績。無料相談受付中。",
    images: [`${BASE_URL}/images/logos/ogp.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
    types: {
      "application/rss+xml": `${BASE_URL}/feed.xml`,
    },
  },
  verification: {
    google: "k78ElWhdTHj9NVM4jRs3Ww0hd-izCWI6SIZwJTwK4rk",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.ico",
  },
  manifest: "/manifest.webmanifest",
};

// グローバルJSON-LD: Organization + LocalBusiness + WebSite
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
  "@id": `${BASE_URL}/#organization`,
  name: "株式会社セゾン",
  alternateName: "SAISON Co., Ltd.",
  url: BASE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${BASE_URL}/images/logos/logo-picaai.png`,
    width: 400,
    height: 120,
  },
  description:
    "SNS運用代行・SoloptiLink AI・ホームページ制作・LP制作・公式LINE構築など幅広いデジタルマーケティングを提供する会社。累計100社以上の導入実績。",
  foundingDate: "2023-09-01",
  founders: [
    {
      "@type": "Person",
      name: "古田太陽",
      alternateName: "Taiyo Furuta",
      givenName: "太陽",
      familyName: "古田",
      birthDate: "2002-06-13",
      jobTitle: "代表取締役",
      url: `${BASE_URL}/about/ceo`,
      image: `${BASE_URL}/images/team/CEO2.jpeg`,
      alumniOf: {
        "@type": "EducationalOrganization",
        name: "早稲田大学",
        department: "スポーツ科学部",
      },
      sameAs: [
        "https://www.instagram.com/saison_taiyo/",
        `${BASE_URL}/about/ceo`,
      ],
      knowsAbout: [
        "SNSマーケティング",
        "Instagram運用代行",
        "TikTok運用代行",
        "AI業務自動化",
        "SoloptiLink AI",
        "中小企業DX支援",
      ],
    },
  ],
  telephone: "+81-90-1251-6837",
  email: "info@seasonsezon.co.jp",
  address: {
    "@type": "PostalAddress",
    streetAddress: "新田3丁目37-12-708",
    addressLocality: "足立区",
    addressRegion: "東京都",
    postalCode: "123-0865",
    addressCountry: "JP",
  },
  areaServed: "JP",
  geo: {
    "@type": "GeoCoordinates",
    latitude: 35.7656,
    longitude: 139.7976,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  ],
  priceRange: "¥¥",
  hasMap: "https://maps.google.com/?q=東京都足立区新田3丁目37-12",
  currenciesAccepted: "JPY",
  paymentAccepted: "銀行振込, クレジットカード",
  serviceType: [
    "SNS運用代行",
    "AIシステム導入支援",
    "ホームページ制作",
    "LP制作",
    "公式LINE構築",
    "PR動画制作",
    "システム開発",
    "補助金申請支援",
    "SNS・AI研修",
  ],
  numberOfEmployees: {
    "@type": "QuantitativeValue",
    value: 11,
  },
  sameAs: [
    "https://seasonsezon.com",
    "https://www.instagram.com/saison_taiyo/",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    availableLanguage: "Japanese",
    url: `${BASE_URL}/contact`,
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  url: BASE_URL,
  name: "株式会社セゾン",
  description:
    "SNS×AI×DXで企業変革を牽引するデジタルマーケティングパートナー",
  publisher: {
    "@id": `${BASE_URL}/#organization`,
  },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${BASE_URL}/cases?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
  inLanguage: "ja",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`h-full ${notoSerifJP.variable} ${notoSansJP.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
      </head>
      <body className="min-h-full flex flex-col bg-[#080808] text-[#F8F8F8]">
        {/* SOLOPTILINK-STATUS-BEACON:BEGIN 生成物の状態表示(自動注入・この区間は削除しないでください) */}
        <StatusBeacon />
        {/* SOLOPTILINK-STATUS-BEACON:END */}
        {/* SOLOPTILINK-SELF-RECOVERY:BEGIN 自己回復部品(自動注入・この区間は削除しないでください) */}
        <ChunkRecovery />
        <ConnectionGuard />
        {/* SOLOPTILINK-SELF-RECOVERY:END */}
        <GoogleAnalytics />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingCTA />
      </body>
    </html>
  );
}

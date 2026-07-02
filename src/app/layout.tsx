import type { Metadata } from "next";
import { Zen_Kaku_Gothic_New, Shippori_Mincho_B1 } from "next/font/google";
import "./globals.css";

const zenKaku = Zen_Kaku_Gothic_New({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-zen-kaku",
  display: "swap",
});

const shippori = Shippori_Mincho_B1({
  weight: ["500", "600"],
  subsets: ["latin"],
  variable: "--font-shippori",
  display: "swap",
});

const siteUrl = "https://example.com"; // デプロイ後に本番URLへ変更してください

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "AI活用・文章作成・業務効率化サポート",
  description:
    "ChatGPT・Claude・Codexなどを活用し、文章作成、YouTube台本、note販売、業務効率化、発信導線設計を実践。AI初心者にもわかりやすく、仕事に使える形でサポートします。",
  alternates: { canonical: siteUrl },
  openGraph: {
    title: "AI活用・文章作成・業務効率化サポート",
    description:
      "ChatGPT・Claude・Codexなどを活用し、文章作成、YouTube台本、note販売、業務効率化、発信導線設計を実践。AI初心者にもわかりやすく、仕事に使える形でサポートします。",
    url: siteUrl,
    siteName: "AIを、仕事に使える形へ。",
    locale: "ja_JP",
    type: "website",
    images: ["/images/common/ogp.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body className={`${zenKaku.variable} ${shippori.variable}`}>
        {children}
      </body>
    </html>
  );
}

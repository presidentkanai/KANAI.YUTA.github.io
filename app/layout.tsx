import type { Metadata, Viewport } from "next";
import "./globals.css";
import { bodyFont, displayFont } from "./fonts";
import { site } from "./content";
import Navbar from "./Navbar";
import Footer from "./Footer";

export const metadata: Metadata = {
  title: {
    default: site.wordmark,
    template: `%s | ${site.wordmark}`,
  },
  description: site.description,
  openGraph: {
    title: site.wordmark,
    description: site.description,
    type: "website",
    locale: "ja_JP",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c1018",
};

// イントロを再生済み（または「動きを減らす」設定）のとき、
// ページが描かれる前に目印を付けて、イントロが一瞬ちらつくのを防ぐ。
const introGuard = `try{if(sessionStorage.getItem("kanai-intro-seen")||matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.intro="done"}}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${displayFont.variable} ${bodyFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introGuard }} />
        <noscript>
          <style>{`.intro-overlay{display:none}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}

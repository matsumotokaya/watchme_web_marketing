import type { Metadata } from "next";
import { Inter, Noto_Sans_JP } from "next/font/google";
import "@/app/globals.css";
import "@/app/language.css";
import type { Locale } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });
const notoSansJp = Noto_Sans_JP({
  weight: ["400", "700", "900"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jp",
});

export const icons: Metadata["icons"] = {
  icon: [
    { url: '/images/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    { url: '/images/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    { url: '/images/favicon-128x128.png', sizes: '128x128', type: 'image/png' },
  ],
  shortcut: '/images/favicon-32x32.png',
  apple: '/images/favicon-128x128.png',
};

export default function SiteLayout({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  return (
    <html lang={lang}>
      <body id="page-top" className={`${inter.className} ${notoSansJp.variable}`}>
        <Header lang={lang} />
        {children}
        <Footer lang={lang} />
      </body>
    </html>
  );
}

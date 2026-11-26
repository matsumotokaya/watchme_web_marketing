import type { Metadata } from "next";
import { Inter, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });
const notoSansJp = Noto_Sans_JP({
  weight: ["400", "700", "900"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jp",
});

export const metadata: Metadata = {
  title: "WatchMe - いつもの会話から、こころの変化が見える",
  description: "録音するだけ。AI が家族の会話を聞き取り、その日の出来事と、続けたときの変化を見えるようにするアプリです。診断ではなく、その子自身の「いつも」と比べます。",
  icons: {
    icon: [
      { url: '/images/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/images/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/images/favicon-128x128.png', sizes: '128x128', type: 'image/png' },
    ],
    shortcut: '/images/favicon-32x32.png',
    apple: '/images/favicon-128x128.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link
          href="https://fonts.googleapis.com/icon?family=Material+Icons"
          rel="stylesheet"
        />
      </head>
      <body className={`${inter.className} ${notoSansJp.variable}`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

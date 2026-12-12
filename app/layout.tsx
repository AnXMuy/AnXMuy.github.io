import type { Metadata } from "next";
import localFont from "next/font/local";
import { IBM_Plex_Mono, Noto_Sans_SC } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { LanguageProvider } from "@/components/language-provider";
import { FooterVisual } from "@/components/footer-visual";
import { ExperienceProvider } from "@/components/experience-provider";
import { site } from "@/data/site";
import "./globals.css";
import "./ocean.css";
import "./experience.css";
import "./editorial.css";

const chinese = Noto_Sans_SC({ weight: ["400", "500", "600"], preload: false, variable: "--font-cjk", display: "swap" });
const body = localFont({ src: "./fonts/SourceSans3-Variable.ttf", weight: "200 900", variable: "--font-body", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" });
const editorial = localFont({
  src: [
    { path: "./fonts/InstrumentSerif-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/InstrumentSerif-Italic.ttf", weight: "400", style: "italic" },
  ],
  variable: "--font-editorial-en",
  display: "swap",
});
const editorialChinese = localFont({
  src: "./fonts/NotoSerifSC-Homepage.ttf",
  weight: "400",
  variable: "--font-editorial-cjk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://andrewjiang.top"),
  title: {
    default: "Zixuan Jiang | Academic Homepage",
    template: "%s | Zixuan Jiang",
  },
  description: site.description,
  authors: [{ name: "Zixuan Jiang" }],
  openGraph: {
    title: "Zixuan Jiang | Academic Homepage",
    description: site.description,
    url: "https://andrewjiang.top",
    siteName: "Zixuan Jiang",
    images: [{ url: "/images/prof_pic.jpg", width: 1639, height: 2048 }],
    type: "website",
  },
  icons: {
    icon: [
      { url: "/images/personal-icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/personal-icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/images/personal-icon-32.png",
    apple: "/images/personal-icon-180.png",
  },
  manifest: "/images/site.webmanifest",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${chinese.variable} ${body.variable} ${mono.variable} ${editorial.variable} ${editorialChinese.variable}`}>
      <body id="top">
        <LanguageProvider>
          <ExperienceProvider>
            <a className="skip-link" href="#main-content">Skip to content / 跳至正文</a>
            <SiteHeader />
            <div id="main-content" tabIndex={-1}>{children}</div>
            <FooterVisual />
          </ExperienceProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}

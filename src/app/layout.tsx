import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/data/site";
import { assetPath } from "@/lib/assets";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.shortName} | ${siteConfig.fullName}`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description:
    "The Asian Academy of Diagnostic Ultrasound & Musculoskeletal Disorders (AADUM / 亞洲超聲波造影及肌骼痛症研究中心). Setting the gold standard in musculoskeletal ultrasound education, dry needling workshops, and clinical care across Asia.",
  icons: {
    icon: assetPath("/images/brand/aadum-icon.png"),
    apple: assetPath("/images/brand/aadum-icon-270.png"),
  },
  openGraph: {
    title: `${siteConfig.shortName} — ${siteConfig.fullName}`,
    description: siteConfig.tagline,
    type: "website",
    locale: "en_HK",
    siteName: siteConfig.shortName,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-ink antialiased selection:bg-sono-500/20 selection:text-navy-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

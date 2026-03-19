import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nirav Nemali — CS @ UW | AI/ML",
  description:
    "First-year CS student at the University of Washington passionate about machine learning, AI research, and building impactful software. Open to undergraduate research opportunities.",
  keywords: [
    "CS student",
    "University of Washington",
    "AI research",
    "machine learning",
    "software engineer",
    "portfolio",
  ],
  authors: [{ name: "Nirav Nemali" }],
  openGraph: {
    title: "Nirav Nemali — CS @ UW | AI/ML",
    description:
      "First-year CS student at the University of Washington passionate about machine learning and AI research.",
    type: "website",
    locale: "en_US",
    siteName: "Nirav Nemali Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nirav Nemali — CS @ UW | AI/ML",
    description:
      "First-year CS student at UW passionate about AI/ML research and software development.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-[#0a0f1a] text-slate-100 font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

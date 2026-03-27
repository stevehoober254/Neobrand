import type { Metadata } from "next";
import { Inter, Space_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/providers/LenisProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Neobrand Group — Service Ecosystem",
  description:
    "Neobrand Group is a next-generation brand transformation studio. We architect digital identities, engineer compelling narratives, and build the ecosystems that drive intelligent growth.",
  keywords: [
    "branding",
    "digital strategy",
    "brand identity",
    "UI/UX design",
    "web development",
    "content strategy",
    "AI marketing",
    "growth analytics",
  ],
  openGraph: {
    title: "Neobrand Group — Service Ecosystem",
    description:
      "Next-generation brand transformation studio architecting digital identities and intelligent growth ecosystems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${geistMono.variable}`}
    >
      <body>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}

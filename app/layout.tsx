import type { Metadata } from "next";
import { Playfair_Display, Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MantraSetu — Bridge to Sacred Wisdom",
  description:
    "Explore authentic meditation mantras rooted in India's spiritual heritage. Discover shortened mantras, audio guidance, and detailed explanations for modern seekers.",
  keywords: [
    "mantras",
    "meditation",
    "Indian spirituality",
    "Devanagari",
    "Sanskrit",
    "sacred chanting",
    "yoga",
    "mindfulness",
  ],
  openGraph: {
    title: "MantraSetu — Bridge to Sacred Wisdom",
    description:
      "A digital platform helping Indian youth explore meditation through traditional spiritual practices.",
    type: "website",
    locale: "en_IN",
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
      className={`${playfair.variable} ${inter.variable} ${notoDevanagari.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">{children}</body>
    </html>
  );
}

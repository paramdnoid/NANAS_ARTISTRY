import type { Metadata } from "next";
import { Playfair_Display, DM_Sans, Caveat, Syne } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Nana's Artistry | Nähatelier in Ilanz",
  description:
    "Ich nähe auf Bestellung ganz nach deiner Wahl! Overalls, Pumphosen, Jacken, Mützen, Pullover und vieles mehr. Handgemachte Nähkunst aus Ilanz, Graubünden.",
  keywords: [
    "Nähen",
    "Näherei",
    "Ilanz",
    "Graubünden",
    "Schweiz",
    "Kinderkleidung",
    "Pumphosen",
    "Overalls",
    "Handgemacht",
    "Nana's Artistry",
  ],
  authors: [{ name: "Nana's Artistry" }],
  openGraph: {
    title: "Nana's Artistry | Nähatelier in Ilanz",
    description:
      "Ich nähe auf Bestellung ganz nach deiner Wahl! Handgemachte Nähkunst aus Ilanz, Graubünden.",
    locale: "de_CH",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de-CH" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${dmSans.variable} ${caveat.variable} ${syne.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

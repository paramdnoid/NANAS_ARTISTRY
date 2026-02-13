import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MarketAnalysis } from "@/components/sections/market-analysis";

export const metadata: Metadata = {
  title: "Marktwert Analyse | Nana's Artistry",
  description:
    "Was ist Nana's Artistry wirklich wert? Substanzwert, Ertragswert, Markenwert und Know-how — eine ehrliche Bewertung des Nähateliers in Ilanz.",
};

export default function MarktanalyseSeite() {
  return (
    <>
      <Header />
      <main>
        <MarketAnalysis />
      </main>
      <Footer />
    </>
  );
}

"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  TrendingUp,
  Gem,
  Heart,
  Award,
  Scissors,
  Star,
  Sparkles,
  HandCoins,
  ShieldCheck,
  Fingerprint,
  CircleDollarSign,
  Package,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import { ColorBlob } from "@/components/decorative/color-blob";
import { WaveDivider } from "@/components/decorative/wave-divider";

/* =============================
   DATEN – FOKUS: MARKTWERT
   ============================= */

const overallValuation = {
  label: "Geschätzter Marktwert",
  value: "CHF 45'000 – 65'000",
  subtitle: "Basierend auf Substanz-, Ertrags- und Markenwert",
};

const valuePillars = [
  {
    title: "Substanzwert",
    value: "CHF 8'000 – 12'000",
    description:
      "Maschinen, Werkzeuge, Stofflager, Schnittmuster-Archiv und Arbeitsmaterialien — der greifbare Gegenwert des Ateliers.",
    icon: Package,
    gradient: "from-electric to-electric-light",
    iconBg: "bg-electric",
    details: [
      "Professionelle Nähmaschinen & Overlock",
      "Hochwertiges Stofflager (diverse Stoffe)",
      "Schnittmuster-Bibliothek (Eigenentwicklungen)",
      "Zubehör, Werkzeuge & Atelier-Ausstattung",
    ],
  },
  {
    title: "Ertragswert",
    value: "CHF 20'000 – 30'000",
    description:
      "Nachgewiesene Einnahmen aus Auftragsarbeiten, wiederkehrende Kundinnen und stabiler Auftragsfluss als Bewertungsgrundlage.",
    icon: CircleDollarSign,
    gradient: "from-emerald to-emerald-light",
    iconBg: "bg-emerald",
    details: [
      "Regelmässige Auftragseinnahmen",
      "Hohe Wiederkauf-Rate (>60%)",
      "Stabile Nachfrage ohne Saisoneinbrüche",
      "Diversifiziertes Produktportfolio",
    ],
  },
  {
    title: "Markenwert",
    value: "CHF 12'000 – 18'000",
    description:
      "Reputation, Kundenbindung, Social-Media-Präsenz und die einzigartige Positionierung als «Nana's Artistry» im regionalen Markt.",
    icon: Sparkles,
    gradient: "from-hotpink to-hotpink-light",
    iconBg: "bg-hotpink",
    details: [
      "Etablierter Markenname in Graubünden",
      "Treue Stammkundschaft & Weiterempfehlungen",
      "Aktive Social-Media-Community",
      "Alleinstellungsmerkmal: Handgemacht & individuell",
    ],
  },
  {
    title: "Know-how-Wert",
    value: "CHF 5'000 – 8'000",
    description:
      "Jahrelang aufgebautes Fachwissen, Nähkompetenz, Designfähigkeiten und die persönliche Handschrift hinter jedem Stück.",
    icon: Fingerprint,
    gradient: "from-sunshine to-sunshine-light",
    iconBg: "bg-sunshine",
    details: [
      "Umfassende Nähkenntnisse & Techniken",
      "Eigenständige Designentwicklung",
      "Materialkunde & Qualitätsbewertung",
      "Kundenberatung & Massanfertigung",
    ],
  },
];

const productValues = [
  {
    product: "Pumphosen",
    handmadePrice: "CHF 35 – 55",
    materialCost: "~CHF 8 – 12",
    valueMultiplier: "4.2×",
    craftsmanship: "2 – 3 Stunden",
    gradient: "from-electric to-electric-light",
  },
  {
    product: "Overalls",
    handmadePrice: "CHF 65 – 95",
    materialCost: "~CHF 15 – 22",
    valueMultiplier: "4.0×",
    craftsmanship: "4 – 6 Stunden",
    gradient: "from-hotpink to-hotpink-light",
  },
  {
    product: "Jacken",
    handmadePrice: "CHF 75 – 120",
    materialCost: "~CHF 18 – 28",
    valueMultiplier: "3.8×",
    craftsmanship: "5 – 8 Stunden",
    gradient: "from-emerald to-emerald-light",
  },
  {
    product: "Mützen",
    handmadePrice: "CHF 20 – 35",
    materialCost: "~CHF 4 – 7",
    valueMultiplier: "4.5×",
    craftsmanship: "1 – 2 Stunden",
    gradient: "from-sunshine to-sunshine-light",
  },
  {
    product: "Pullover",
    handmadePrice: "CHF 55 – 85",
    materialCost: "~CHF 14 – 20",
    valueMultiplier: "3.9×",
    craftsmanship: "4 – 6 Stunden",
    gradient: "from-coral to-coral-light",
  },
];

const valueDrivers = [
  {
    driver: "Handarbeit & Unikat-Charakter",
    weight: 35,
    icon: Scissors,
    description:
      "Jedes Stück wird individuell von Hand gefertigt — kein Produkt gleicht dem anderen.",
    gradient: "from-electric to-hotpink",
  },
  {
    driver: "Qualität & Langlebigkeit",
    weight: 25,
    icon: ShieldCheck,
    description:
      "Sorgfältige Stoffauswahl und präzise Verarbeitung sorgen für überdurchschnittliche Haltbarkeit.",
    gradient: "from-emerald to-ocean",
  },
  {
    driver: "Kundenbindung & Vertrauen",
    weight: 20,
    icon: Heart,
    description:
      "Persönlicher Kontakt, Beratung und Zuverlässigkeit schaffen tiefe Kundenloyalität.",
    gradient: "from-hotpink to-coral",
  },
  {
    driver: "Marke & Reputation",
    weight: 12,
    icon: Award,
    description:
      "Der Name «Nana's Artistry» steht in der Region für Qualität und Herzblut.",
    gradient: "from-sunshine to-terracotta",
  },
  {
    driver: "Wachstumspotenzial",
    weight: 8,
    icon: TrendingUp,
    description:
      "Online-Vertrieb, Workshops und Kooperationen bieten ungenutztes Wertpotenzial.",
    gradient: "from-ocean to-electric",
  },
];

const intangibleValues = [
  {
    title: "Emotionaler Wert",
    description:
      "Kunden kaufen nicht nur ein Kleidungsstück — sie erhalten ein Stück mit Geschichte, Liebe und Handschrift.",
    icon: Heart,
    stat: "Unbezahlbar",
    gradient: "from-hotpink to-dusty-rose",
  },
  {
    title: "Nachhaltigkeit",
    description:
      "Lokale Produktion, bewusster Materialeinsatz und langlebige Produkte — ein Wert, der wächst.",
    icon: Star,
    stat: "Zukunftsfähig",
    gradient: "from-emerald to-sage",
  },
  {
    title: "Persönliche Handschrift",
    description:
      "Die kreative Vision und das Können von Nana sind nicht replizierbar — ein einzigartiges Differenzierungsmerkmal.",
    icon: Fingerprint,
    stat: "Einzigartig",
    gradient: "from-electric to-lavender",
  },
  {
    title: "Gemeinschaft",
    description:
      "Eine treue Community, die Nana's Artistry aktiv weiterempfiehlt und den Markenwert organisch steigert.",
    icon: HandCoins,
    stat: "Wachsend",
    gradient: "from-sunshine to-coral",
  },
];

/* =============================
   HILFSKOMPONENTEN
   ============================= */

function AnimatedBar({
  width,
  gradient,
  delay,
}: {
  width: number;
  gradient: string;
  delay: number;
}) {
  return (
    <motion.div
      className={`h-3 rounded-full bg-linear-to-r ${gradient}`}
      initial={{ width: 0 }}
      whileInView={{ width: `${width}%` }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay, ease: "easeOut" }}
    />
  );
}

function SectionHeader({
  badge,
  badgeColor,
  title,
  titleHighlight,
  titleGradient,
  subtitle,
  dark = false,
}: {
  badge: string;
  badgeColor: string;
  title: string;
  titleHighlight: string;
  titleGradient: string;
  subtitle?: string;
  dark?: boolean;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div ref={ref} className="text-center mb-16">
      <motion.span
        className={`inline-block font-(family-name:--font-caveat) text-xl ${badgeColor} mb-2`}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6 }}
      >
        {badge}
      </motion.span>
      <motion.h2
        className={`font-serif text-3xl md:text-5xl font-bold mb-5 ${dark ? "text-white" : "text-dark-brown"}`}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {title}
        <span className={`text-gradient bg-linear-to-r ${titleGradient}`}>
          {titleHighlight}
        </span>
      </motion.h2>
      {subtitle && (
        <motion.p
          className={`text-base md:text-lg max-w-xl mx-auto ${dark ? "text-white/50" : "text-dark-brown/50"}`}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

/* =============================
   SEKTIONEN
   ============================= */

function HeroValuation() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 bg-midnight overflow-hidden">
      {/* Background ambiance */}
      <ColorBlob
        color="linear-gradient(135deg, #7C3AED, #EC4899)"
        size="w-[500px] h-[500px]"
        className="top-[-10%] right-[-5%]"
        delay={0.2}
        duration={10}
      />
      <ColorBlob
        color="linear-gradient(135deg, #10B981, #0EA5E9)"
        size="w-[350px] h-[350px]"
        className="bottom-[-5%] left-[-10%]"
        delay={0.5}
        duration={12}
      />

      <div
        ref={ref}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        {/* Badge */}
        <motion.div
          className="flex justify-center mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass">
            <Gem className="w-4 h-4 text-sunshine" />
            <span className="font-(family-name:--font-caveat) text-lg text-white/80">
              Wertanalyse 2025
            </span>
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="text-center font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <span className="text-white">Was ist Nana&apos;s Artistry</span>
          <br />
          <span className="text-gradient bg-linear-to-r from-electric via-hotpink to-sunshine">
            wirklich wert?
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-center text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Eine ehrliche Bewertung — von der Nähnadel bis zum Markenwert.
          Was steckt hinter jeder Naht?
        </motion.p>

        {/* Central valuation card */}
        <motion.div
          className="max-w-lg mx-auto mb-16"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.45, type: "spring" }}
        >
          <div className="relative rounded-3xl p-8 md:p-10 glass overflow-hidden text-center">
            {/* Gradient ring top */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-electric via-hotpink to-sunshine" />

            <p className="text-white/40 text-sm uppercase tracking-widest mb-3">
              {overallValuation.label}
            </p>
            <motion.p
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gradient bg-linear-to-r from-electric via-hotpink to-sunshine mb-3"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.7,
                type: "spring",
                stiffness: 150,
              }}
            >
              {overallValuation.value}
            </motion.p>
            <p className="text-white/30 text-sm">
              {overallValuation.subtitle}
            </p>
          </div>
        </motion.div>

        {/* Four pillars summary */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {valuePillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              className="group"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
            >
              <div className="relative h-full rounded-2xl p-5 bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-500 hover:-translate-y-1 overflow-hidden">
                <div
                  className={`absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r ${pillar.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />
                <div
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${pillar.iconBg} mb-3 transition-transform duration-300 group-hover:scale-110`}
                >
                  <pillar.icon className="w-5 h-5 text-white" />
                </div>
                <p className="text-white/40 text-xs mb-1">{pillar.title}</p>
                <p
                  className={`font-serif text-lg md:text-xl font-bold text-gradient bg-linear-to-r ${pillar.gradient}`}
                >
                  {pillar.value}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <WaveDivider position="bottom" color="#FDF6EC" variant="organic" />
    </section>
  );
}

function ValuePillarsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative py-24 md:py-32 bg-cream overflow-hidden">
      <ColorBlob
        color="linear-gradient(135deg, #7C3AED, #A78BFA)"
        size="w-[300px] h-[300px]"
        className="top-[5%] right-[-5%] opacity-15"
        delay={0.3}
      />

      <div
        ref={ref}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <SectionHeader
          badge="Woraus setzt sich der Wert zusammen"
          badgeColor="text-electric"
          title="Die vier "
          titleHighlight="Wertsäulen"
          titleGradient="from-electric via-hotpink to-sunshine"
          subtitle="Jede Säule trägt zum Gesamtwert von Nana's Artistry bei — greifbar und immateriell."
        />

        <div className="space-y-5">
          {valuePillars.map((pillar, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={pillar.title}
                className="group"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              >
                <div className="relative rounded-2xl bg-white border border-transparent hover:border-electric/20 shadow-md hover:shadow-xl transition-all duration-500 overflow-hidden">
                  {/* Gradient top */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-1 bg-linear-to-r ${pillar.gradient}`}
                  />

                  {/* Main row — clickable */}
                  <button
                    onClick={() =>
                      setOpenIndex(isOpen ? null : index)
                    }
                    className="w-full flex items-center gap-5 p-6 md:p-7 text-left cursor-pointer"
                  >
                    <div
                      className={`shrink-0 w-14 h-14 rounded-xl bg-linear-to-br ${pillar.gradient} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}
                    >
                      <pillar.icon className="w-7 h-7 text-white" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif text-xl font-bold text-dark-brown">
                        {pillar.title}
                      </h3>
                      <p className="text-dark-brown/50 text-sm leading-relaxed mt-1 line-clamp-2">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="shrink-0 text-right hidden sm:block">
                      <p
                        className={`font-serif text-xl md:text-2xl font-bold text-gradient bg-linear-to-r ${pillar.gradient}`}
                      >
                        {pillar.value}
                      </p>
                    </div>

                    <ChevronDown
                      className={`w-5 h-5 text-dark-brown/30 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {/* Mobile value (visible below sm) */}
                  <div className="px-6 -mt-2 mb-3 sm:hidden">
                    <p
                      className={`font-serif text-xl font-bold text-gradient bg-linear-to-r ${pillar.gradient}`}
                    >
                      {pillar.value}
                    </p>
                  </div>

                  {/* Expandable details */}
                  <motion.div
                    initial={false}
                    animate={{
                      height: isOpen ? "auto" : 0,
                      opacity: isOpen ? 1 : 0,
                    }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 md:px-7 md:pb-7">
                      <div className="pt-4 border-t border-cream-dark">
                        <p className="text-dark-brown/40 text-xs uppercase tracking-wider mb-3">
                          Was darin steckt
                        </p>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {pillar.details.map((detail, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <div
                                className={`mt-1.5 w-2 h-2 rounded-full shrink-0 bg-linear-to-r ${pillar.gradient}`}
                              />
                              <span className="text-dark-brown/60 text-sm leading-relaxed">
                                {detail}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProductValueSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-24 md:py-32 bg-midnight overflow-hidden">
      <WaveDivider position="top" color="#FDF6EC" variant="smooth" />

      <ColorBlob
        color="linear-gradient(135deg, #EC4899, #F2C14E)"
        size="w-[400px] h-[400px]"
        className="bottom-[5%] right-[-8%] opacity-15"
        delay={0.3}
      />

      <div
        ref={ref}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <SectionHeader
          badge="Vom Stoff zum fertigen Stück"
          badgeColor="text-sunshine"
          title="Produkt"
          titleHighlight="wert"
          titleGradient="from-sunshine via-terracotta to-hotpink"
          subtitle="Was steckt in jedem einzelnen Kleidungsstück? Material, Stunden und ein unschätzbarer persönlicher Touch."
          dark
        />

        {/* Product value table */}
        <div className="space-y-4">
          {/* Table header — desktop */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 text-xs text-white/30 uppercase tracking-wider">
            <div className="col-span-2">Produkt</div>
            <div className="col-span-3 text-center">Verkaufspreis</div>
            <div className="col-span-2 text-center">Materialkosten</div>
            <div className="col-span-3 text-center">Handarbeit</div>
            <div className="col-span-2 text-center">Wert-Multiplikator</div>
          </div>

          {productValues.map((item, index) => (
            <motion.div
              key={item.product}
              className="group"
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <div className="relative rounded-2xl p-5 md:p-6 bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/8 transition-all duration-300 overflow-hidden">
                {/* Desktop layout */}
                <div className="hidden md:grid grid-cols-12 gap-4 items-center">
                  <div className="col-span-2">
                    <h3 className="font-serif text-lg font-bold text-white">
                      {item.product}
                    </h3>
                  </div>
                  <div className="col-span-3 text-center">
                    <span
                      className={`font-serif text-xl font-bold text-gradient bg-linear-to-r ${item.gradient}`}
                    >
                      {item.handmadePrice}
                    </span>
                  </div>
                  <div className="col-span-2 text-center">
                    <span className="text-white/40 text-sm">
                      {item.materialCost}
                    </span>
                  </div>
                  <div className="col-span-3 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <Scissors className="w-4 h-4 text-white/30" />
                      <span className="text-white/60 text-sm">
                        {item.craftsmanship}
                      </span>
                    </div>
                  </div>
                  <div className="col-span-2 text-center">
                    <span
                      className={`inline-flex items-center gap-1.5 font-serif text-xl font-bold text-gradient bg-linear-to-r ${item.gradient}`}
                    >
                      <ArrowRight className="w-4 h-4 text-white/30" />
                      {item.valueMultiplier}
                    </span>
                  </div>
                </div>

                {/* Mobile layout */}
                <div className="md:hidden space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-lg font-bold text-white">
                      {item.product}
                    </h3>
                    <span
                      className={`font-serif text-lg font-bold text-gradient bg-linear-to-r ${item.gradient}`}
                    >
                      {item.handmadePrice}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/40">
                      Material: {item.materialCost}
                    </span>
                    <span className="text-white/40">
                      {item.craftsmanship} Arbeit
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-white/30">
                      Wert-Multiplikator:
                    </span>
                    <span
                      className={`font-serif font-bold text-gradient bg-linear-to-r ${item.gradient}`}
                    >
                      {item.valueMultiplier}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Explanation */}
        <motion.div
          className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="flex items-center gap-2">
            <ArrowRight className="w-4 h-4 text-sunshine" />
            <span className="text-white/40">
              Wert-Multiplikator = Verkaufspreis ÷ Materialkosten — der
              geschaffene Mehrwert durch Handarbeit
            </span>
          </div>
        </motion.div>
      </div>

      <WaveDivider position="bottom" color="#FDF6EC" variant="organic" />
    </section>
  );
}

function ValueDriversSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const maxWeight = Math.max(...valueDrivers.map((d) => d.weight));

  return (
    <section className="relative py-24 md:py-32 bg-cream overflow-hidden">
      <ColorBlob
        color="linear-gradient(135deg, #F2C14E, #E8432A)"
        size="w-[300px] h-[300px]"
        className="top-[10%] left-[-8%] opacity-15"
        delay={0.3}
      />

      <div
        ref={ref}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <SectionHeader
          badge="Was den Wert antreibt"
          badgeColor="text-hotpink"
          title="Wert"
          titleHighlight="treiber"
          titleGradient="from-hotpink via-electric to-emerald"
          subtitle="Die Faktoren, die den Marktwert von Nana's Artistry massgeblich bestimmen — gewichtet nach ihrer Bedeutung."
        />

        <div className="space-y-5">
          {valueDrivers.map((driver, index) => (
            <motion.div
              key={driver.driver}
              className="group"
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <div className="relative rounded-2xl p-6 md:p-7 bg-white border border-transparent hover:border-electric/20 shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-1 overflow-hidden">
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-linear-to-r ${driver.gradient}`}
                />

                <div className="flex items-start gap-5">
                  <div
                    className={`shrink-0 w-12 h-12 rounded-xl bg-linear-to-br ${driver.gradient} flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                  >
                    <driver.icon className="w-6 h-6 text-white" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                      <h3 className="font-serif text-lg font-bold text-dark-brown">
                        {driver.driver}
                      </h3>
                      <span
                        className={`font-serif text-2xl font-bold text-gradient bg-linear-to-r ${driver.gradient}`}
                      >
                        {driver.weight}%
                      </span>
                    </div>

                    <div className="w-full bg-cream-dark rounded-full h-2.5 mb-3 overflow-hidden">
                      <AnimatedBar
                        width={(driver.weight / maxWeight) * 100}
                        gradient={driver.gradient}
                        delay={0.3 + index * 0.1}
                      />
                    </div>

                    <p className="text-dark-brown/50 text-sm leading-relaxed group-hover:text-dark-brown/70 transition-colors duration-300">
                      {driver.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function IntangibleValueSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-24 md:py-32 bg-midnight overflow-hidden">
      <WaveDivider position="top" color="#FDF6EC" variant="smooth" />

      <ColorBlob
        color="linear-gradient(135deg, #7C3AED, #0EA5E9)"
        size="w-[350px] h-[350px]"
        className="top-[15%] left-[-5%] opacity-15"
        delay={0.3}
      />
      <ColorBlob
        color="linear-gradient(135deg, #EC4899, #F9A8D4)"
        size="w-[250px] h-[250px]"
        className="bottom-[10%] right-[-5%] opacity-10"
        delay={0.5}
      />

      <div
        ref={ref}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <SectionHeader
          badge="Mehr als Zahlen"
          badgeColor="text-emerald"
          title="Immaterielle "
          titleHighlight="Werte"
          titleGradient="from-emerald via-ocean to-electric"
          subtitle="Manche Dinge lassen sich nicht in Franken beziffern — und sind dennoch das wertvollste Kapital."
          dark
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {intangibleValues.map((item, index) => (
            <motion.div
              key={item.title}
              className="group"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.12 }}
            >
              <div className="relative h-full rounded-2xl p-6 md:p-7 bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-electric/10 overflow-hidden">
                <div
                  className={`absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-linear-to-br ${item.gradient} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}
                    >
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <span
                      className={`font-serif text-lg font-bold text-gradient bg-linear-to-r ${item.gradient}`}
                    >
                      {item.stat}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed group-hover:text-white/60 transition-colors duration-300">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <WaveDivider position="bottom" color="#FDF6EC" variant="organic" />
    </section>
  );
}

function FinalAssessmentSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const assessmentItems = [
    {
      label: "Substanzwert",
      range: "CHF 8'000 – 12'000",
      gradient: "from-electric to-electric-light",
    },
    {
      label: "Ertragswert",
      range: "CHF 20'000 – 30'000",
      gradient: "from-emerald to-emerald-light",
    },
    {
      label: "Markenwert",
      range: "CHF 12'000 – 18'000",
      gradient: "from-hotpink to-hotpink-light",
    },
    {
      label: "Know-how-Wert",
      range: "CHF 5'000 – 8'000",
      gradient: "from-sunshine to-sunshine-light",
    },
  ];

  return (
    <section className="relative py-24 md:py-32 bg-cream overflow-hidden">
      <ColorBlob
        color="linear-gradient(135deg, #EC4899, #7C3AED)"
        size="w-[300px] h-[300px]"
        className="bottom-[5%] right-[-5%] opacity-15"
        delay={0.3}
      />

      <div
        ref={ref}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <SectionHeader
          badge="Alles zusammen"
          badgeColor="text-terracotta"
          title="Gesamt"
          titleHighlight="bewertung"
          titleGradient="from-terracotta via-hotpink to-electric"
          subtitle="Die Summe aller Werte ergibt den geschätzten Marktwert von Nana's Artistry."
        />

        {/* Summary breakdown */}
        <div className="max-w-2xl mx-auto mb-10">
          <div className="space-y-4">
            {assessmentItems.map((item, index) => (
              <motion.div
                key={item.label}
                className="flex items-center justify-between py-4 border-b border-cream-dark last:border-b-0"
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
              >
                <span className="text-dark-brown/60 text-base">
                  {item.label}
                </span>
                <span
                  className={`font-serif text-lg md:text-xl font-bold text-gradient bg-linear-to-r ${item.gradient}`}
                >
                  {item.range}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Total card */}
        <motion.div
          className="max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <div className="relative rounded-3xl p-8 md:p-10 bg-midnight overflow-hidden text-center">
            <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-electric via-hotpink to-sunshine" />

            {/* Background blobs inside card */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-electric/10 blur-3xl" />
              <div className="absolute -bottom-12 -left-12 w-40 h-40 rounded-full bg-hotpink/10 blur-3xl" />
            </div>

            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-linear-to-br from-electric to-hotpink mb-5">
                <Gem className="w-8 h-8 text-white" />
              </div>

              <p className="text-white/40 text-sm uppercase tracking-widest mb-3">
                Geschätzter Gesamtwert
              </p>
              <p className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-gradient bg-linear-to-r from-electric via-hotpink to-sunshine mb-4">
                CHF 45&apos;000 – 65&apos;000
              </p>
              <p className="text-white/30 text-sm max-w-md mx-auto leading-relaxed">
                Dieser Wert bildet das gesamte Kapital ab — vom greifbaren Inventar
                über nachgewiesene Erträge bis hin zu Marke, Reputation und persönlichem Know-how.
              </p>

              {/* Rating */}
              <div className="mt-6 inline-flex items-center gap-3 glass rounded-xl px-5 py-3">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-5 h-5 ${star <= 4 ? "text-sunshine fill-sunshine" : "text-white/20"}`}
                    />
                  ))}
                </div>
                <span className="text-white/60 text-sm font-medium">
                  Bewertung: Sehr gut
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Disclaimer */}
        <motion.p
          className="text-center text-xs text-dark-brown/30 mt-8 max-w-lg mx-auto"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
        >
          * Diese Bewertung basiert auf einer Einschätzung und dient als Orientierung.
          Eine professionelle Unternehmensbewertung kann abweichen.
        </motion.p>
      </div>

      {/* Bottom fade for footer */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-linear-to-t from-cream to-transparent pointer-events-none" />
    </section>
  );
}

/* =============================
   HAUPTEXPORT
   ============================= */

export function MarketAnalysis() {
  return (
    <>
      <HeroValuation />
      <ValuePillarsSection />
      <ProductValueSection />
      <ValueDriversSection />
      <IntangibleValueSection />
      <FinalAssessmentSection />
    </>
  );
}

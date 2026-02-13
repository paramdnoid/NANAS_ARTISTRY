"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Baby,
  Shirt,
  Wind,
  Crown,
  Layers,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { WaveDivider } from "@/components/decorative/wave-divider";
import { ColorBlob } from "@/components/decorative/color-blob";

const services = [
  {
    icon: Baby,
    title: "Overalls",
    description:
      "Bequeme und stylische Overalls für die Kleinsten — perfekt zum Spielen und Entdecken.",
    gradient: "from-electric to-electric-light",
    bgGradient: "from-electric/10 to-electric/5",
    iconBg: "bg-electric",
    span: "sm:col-span-2 lg:col-span-1",
  },
  {
    icon: Wind,
    title: "Pumphosen",
    description:
      "Luftige Pumphosen mit viel Bewegungsfreiheit — bunt, weich und unglaublich gemütlich.",
    gradient: "from-terracotta to-coral",
    bgGradient: "from-terracotta/10 to-coral/5",
    iconBg: "bg-terracotta",
    span: "",
  },
  {
    icon: Shirt,
    title: "Jacken",
    description:
      "Kuschelige Jacken für jede Jahreszeit — vom leichten Übergangsmodell bis zur warmen Winterjacke.",
    gradient: "from-hotpink to-dusty-rose",
    bgGradient: "from-hotpink/10 to-dusty-rose/5",
    iconBg: "bg-hotpink",
    span: "",
  },
  {
    icon: Crown,
    title: "Mützen",
    description:
      "Süsse Mützen in allen Farben und Formen — liebevoll genäht für kleine und grosse Köpfe.",
    gradient: "from-sunshine to-sunshine-light",
    bgGradient: "from-sunshine/10 to-sunshine/5",
    iconBg: "bg-sunshine",
    span: "",
  },
  {
    icon: Layers,
    title: "Pullover",
    description:
      "Warme Pullover mit individuellem Design — jeder ein handgemachtes Unikat zum Wohlfühlen.",
    gradient: "from-emerald to-emerald-light",
    bgGradient: "from-emerald/10 to-emerald/5",
    iconBg: "bg-emerald",
    span: "",
  },
  {
    icon: Sparkles,
    title: "Und vieles mehr",
    description:
      "Du hast eine besondere Idee? Ich setze deine Wünsche gerne um — frag einfach an!",
    gradient: "from-electric via-hotpink to-sunshine",
    bgGradient: "from-electric/5 via-hotpink/5 to-sunshine/5",
    iconBg: "bg-linear-to-br from-electric to-hotpink",
    span: "sm:col-span-2 lg:col-span-1",
    isSpecial: true,
  },
];

export function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="angebot"
      className="relative py-24 md:py-40 bg-midnight overflow-hidden"
    >
      {/* Wave divider top */}
      <WaveDivider position="top" color="#FDF6EC" variant="organic" />

      {/* Background blobs */}
      <ColorBlob
        color="linear-gradient(135deg, #7C3AED, #EC4899)"
        size="w-[400px] h-[400px]"
        className="top-[10%] right-[-10%] opacity-15"
        delay={0.3}
      />
      <ColorBlob
        color="linear-gradient(135deg, #F2C14E, #E8432A)"
        size="w-[300px] h-[300px]"
        className="bottom-[5%] left-[-8%] opacity-10"
        delay={0.5}
      />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <motion.span
            className="inline-block font-(family-name:--font-caveat) text-xl text-hotpink mb-2"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            Was ich anbiete
          </motion.span>
          <motion.h2
            className="font-display text-3xl md:text-5xl lg:text-6xl font-extrabold text-white mb-5 tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Mein{" "}
            <span className="text-gradient bg-linear-to-r from-electric via-hotpink to-sunshine">
              Angebot
            </span>
          </motion.h2>
          <motion.p
            className="text-white/50 text-base md:text-lg max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Jedes Stück wird mit Liebe und Sorgfalt handgefertigt — ganz nach
            deinen Wünschen und Vorstellungen.
          </motion.p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className={`group ${service.span}`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + index * 0.1 }}
            >
              <div
                className={`relative h-full rounded-2xl p-6 md:p-8 transition-all duration-500 overflow-hidden cursor-default
                  ${service.isSpecial
                    ? "bg-linear-to-br from-electric/20 via-hotpink/15 to-sunshine/10 border border-white/10 hover:border-white/25"
                    : "bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10"
                  }
                  hover:-translate-y-1 hover:shadow-2xl hover:shadow-electric/10`}
              >
                {/* Gradient accent on hover */}
                <div
                  className={`absolute inset-0 bg-linear-to-br ${service.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`}
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div
                    className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${service.iconBg} mb-5 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                  >
                    <service.icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-xl font-bold text-white mb-3">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-white/50 text-sm leading-relaxed group-hover:text-white/70 transition-colors duration-300">
                    {service.description}
                  </p>

                  {/* Special CTA arrow */}
                  {service.isSpecial && (
                    <div className="mt-4 flex items-center gap-2 text-hotpink group-hover:text-white transition-colors duration-300">
                      <span className="text-sm font-medium">Anfragen</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  )}
                </div>

                {/* Gradient line at top */}
                <div
                  className={`absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Wave divider bottom */}
      <WaveDivider position="bottom" color="#FFFFFF" variant="smooth" />
    </section>
  );
}

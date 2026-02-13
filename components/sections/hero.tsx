"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ColorBlob } from "@/components/decorative/color-blob";
import { PaintSplash } from "@/components/decorative/paint-splash";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="start"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-midnight"
    >
      {/* Animated gradient mesh background */}
      <div className="absolute inset-0 bg-gradient-animated bg-linear-to-br from-midnight via-electric-dark/40 to-midnight" />

      {/* Vivid color blobs */}
      <ColorBlob
        color="linear-gradient(135deg, #7C3AED, #EC4899)"
        size="w-[500px] h-[500px]"
        className="top-[-10%] right-[-5%]"
        delay={0.2}
        duration={10}
      />
      <ColorBlob
        color="linear-gradient(135deg, #EC4899, #F2C14E)"
        size="w-[400px] h-[400px]"
        className="bottom-[-5%] left-[-10%]"
        delay={0.5}
        duration={12}
      />
      <ColorBlob
        color="linear-gradient(135deg, #10B981, #0EA5E9)"
        size="w-[300px] h-[300px]"
        className="top-[20%] left-[10%]"
        delay={0.8}
        duration={9}
      />
      <ColorBlob
        color="linear-gradient(135deg, #F2C14E, #E8432A)"
        size="w-[250px] h-[250px]"
        className="bottom-[20%] right-[15%]"
        delay={1}
        duration={11}
      />

      {/* Paint splashes */}
      <PaintSplash
        color="rgba(124, 58, 237, 0.15)"
        className="w-48 h-48 md:w-72 md:h-72 top-[5%] right-[5%]"
        variant={1}
        delay={0.3}
      />
      <PaintSplash
        color="rgba(236, 72, 153, 0.12)"
        className="w-40 h-40 md:w-56 md:h-56 bottom-[10%] left-[8%]"
        variant={2}
        delay={0.6}
      />
      <PaintSplash
        color="rgba(16, 185, 129, 0.1)"
        className="w-32 h-32 md:w-48 md:h-48 top-[40%] right-[20%]"
        variant={3}
        delay={0.9}
      />

      {/* Floating geometric shapes */}
      <motion.div
        className="absolute top-[15%] left-[20%] w-4 h-4 rounded-full bg-sunshine hidden md:block"
        animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[25%] right-[25%] w-3 h-3 rounded-full bg-hotpink hidden md:block"
        animate={{ y: [0, -15, 0], x: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <motion.div
        className="absolute bottom-[30%] left-[30%] w-6 h-6 rotate-45 bg-emerald/40 hidden md:block"
        animate={{ y: [0, -18, 0], rotate: [45, 90, 45] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />
      <motion.div
        className="absolute top-[60%] right-[10%] w-5 h-5 rounded-sm bg-terracotta/40 hidden md:block"
        animate={{ y: [0, -12, 0], rotate: [12, 25, 12] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
      />
      <motion.div
        className="absolute bottom-[15%] right-[35%] w-3 h-3 rounded-full bg-ocean hidden md:block"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-20"
      >
        {/* Top badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Sparkles className="w-4 h-4 text-sunshine" />
          <span className="font-(family-name:--font-caveat) text-lg text-white/80">
            Handgemacht mit Liebe in Ilanz
          </span>
        </motion.div>

        {/* Main heading with gradient text */}
        <motion.h1
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-[1.05] mb-8 tracking-tight"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <span className="text-white">Ich nähe auf </span>
          <br className="hidden sm:block" />
          <span className="text-white">Bestellung </span>
          <span className="text-gradient bg-linear-to-r from-electric via-hotpink to-sunshine">
            ganz nach
          </span>
          <br />
          <motion.span
            className="text-gradient bg-linear-to-r from-terracotta via-coral to-sunshine relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            deiner Wahl!
          </motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-lg md:text-xl lg:text-2xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          Einzigartige Kleidungsstücke für deine Liebsten — von Overalls bis
          Pullover, jedes Stück mit Sorgfalt genäht.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <Button
            size="lg"
            className="bg-linear-to-r from-electric to-hotpink hover:from-electric-light hover:to-hotpink-light text-white rounded-full px-10 py-7 text-base font-semibold shadow-lg shadow-electric/30 hover:shadow-xl hover:shadow-electric/40 transition-all duration-300 hover:scale-105"
            onClick={() =>
              document
                .querySelector("#angebot")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Entdecke mein Angebot
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-2 border-white/30 bg-white/15 text-white hover:bg-white/25 hover:border-white/50 rounded-full px-10 py-7 text-base font-semibold backdrop-blur-md shadow-lg shadow-black/10 transition-all duration-300 hover:scale-105"
            onClick={() =>
              document
                .querySelector("#kontakt")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Kontakt aufnehmen
          </Button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-xs uppercase tracking-widest text-white/30">Scroll</span>
        <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center">
          <ArrowDown className="w-4 h-4 text-white/40" />
        </div>
      </motion.div>

      {/* Bottom gradient fade — smooth transition to cream */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-linear-to-t from-cream via-cream/80 to-transparent" />
    </section>
  );
}

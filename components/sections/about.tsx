"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Heart, Sparkles, Star } from "lucide-react";
import { ColorBlob } from "@/components/decorative/color-blob";
import { PaintSplash } from "@/components/decorative/paint-splash";

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section
      ref={sectionRef}
      id="ueber-mich"
      className="relative py-24 md:py-40 bg-cream overflow-hidden"
    >
      {/* Background decorative blobs */}
      <ColorBlob
        color="linear-gradient(135deg, #7C3AED, #A78BFA)"
        size="w-[350px] h-[350px]"
        className="top-[-5%] right-[-8%] opacity-20"
        delay={0.3}
      />
      <ColorBlob
        color="linear-gradient(135deg, #EC4899, #F9A8D4)"
        size="w-[250px] h-[250px]"
        className="bottom-[10%] left-[-5%] opacity-15"
        delay={0.5}
      />

      {/* Paint splash accents */}
      <PaintSplash
        color="rgba(242, 193, 78, 0.08)"
        className="w-80 h-80 top-[10%] left-[5%] hidden md:block"
        variant={3}
        delay={0.4}
      />

      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section label */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block font-(family-name:--font-caveat) text-xl text-electric mb-2">
            Über mich
          </span>
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-extrabold text-dark-brown leading-tight tracking-tight">
            Hallo, ich bin{" "}
            <span className="text-gradient bg-linear-to-r from-electric via-hotpink to-terracotta">
              Ivana
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Image side — asymmetric with blob shape */}
          <motion.div
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div style={{ y: parallaxY }} className="relative">
              {/* Blob-shaped image container */}
              <div className="relative aspect-4/5 animate-blob-slow overflow-hidden bg-linear-to-br from-electric/30 via-hotpink/20 to-sunshine/20">
                <Image
                  src="/images/ivana-portrait.png"
                  alt="Ivana bei der Arbeit an der Nähmaschine"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority
                />
              </div>

              {/* Decorative colored dots */}
              <motion.div
                className="absolute -top-4 -right-4 w-8 h-8 rounded-full bg-linear-to-br from-sunshine to-terracotta hidden md:block"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute -bottom-3 -left-3 w-6 h-6 rounded-full bg-linear-to-br from-electric to-ocean hidden md:block"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              />
            </motion.div>

            {/* Floating accent card */}
            <motion.div
              className="absolute -bottom-8 -right-4 md:-right-8 glass-white rounded-2xl shadow-xl p-5 border-0"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-linear-to-br from-sunshine to-terracotta flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-serif font-bold text-dark-brown text-sm">
                    100% Handgemacht
                  </p>
                  <p className="text-xs text-dark-brown/50">Aus Ilanz, GR</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            className="lg:col-span-7 lg:pl-8"
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="space-y-5 text-dark-brown/70 text-base md:text-lg leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                Willkommen bei <strong className="text-dark-brown">Nana&apos;s Artistry</strong>!
                Mit viel Leidenschaft und Liebe zum Detail nähe ich einzigartige
                Kleidungsstücke — jedes Stück ein Unikat, ganz nach deinen
                Wünschen gefertigt.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.65 }}
              >
                Ob für die Kleinen oder die Grossen, ob farbenfroh oder schlicht:
                Bei mir bekommst du handgemachte Mode, die mit Sorgfalt und
                Kreativität entsteht. Von meinem Atelier in{" "}
                <strong className="text-dark-brown">Ilanz, Graubünden</strong> aus
                kreiere ich Stücke, die Freude machen.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                Jeder Stoff wird mit Bedacht gewählt, jede Naht mit Präzision
                gesetzt. Denn ich glaube: Die schönsten Kleidungsstücke sind die,
                die mit Herz gemacht werden.
              </motion.p>
            </div>

            {/* Stats cards with vivid colors */}
            <div className="grid grid-cols-3 gap-4 mt-10">
              {[
                {
                  number: "100%",
                  label: "Handgemacht",
                  gradient: "from-electric to-electric-light",
                  icon: Heart,
                  iconColor: "text-electric",
                },
                {
                  number: "Ilanz",
                  label: "Graubünden",
                  gradient: "from-hotpink to-hotpink-light",
                  icon: Star,
                  iconColor: "text-hotpink",
                },
                {
                  number: "Unikate",
                  label: "Für dich",
                  gradient: "from-emerald to-emerald-light",
                  icon: Sparkles,
                  iconColor: "text-emerald",
                },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="group relative bg-white rounded-2xl p-4 md:p-5 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                  initial={{ opacity: 0, y: 25 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.9 + i * 0.12 }}
                >
                  {/* Gradient accent top */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-linear-to-r ${stat.gradient}`} />
                  <div className="text-center">
                    <stat.icon className={`w-5 h-5 mx-auto mb-2 ${stat.iconColor}`} />
                    <p className={`font-serif text-lg md:text-xl font-bold text-gradient bg-linear-to-r ${stat.gradient}`}>
                      {stat.number}
                    </p>
                    <p className="text-xs md:text-sm text-dark-brown/50 mt-1">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

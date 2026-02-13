"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Phone,
  Mail,
  Instagram,
  MapPin,
  Send,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { WaveDivider } from "@/components/decorative/wave-divider";
import { ColorBlob } from "@/components/decorative/color-blob";

const contactInfo = [
  {
    icon: Phone,
    label: "Telefon",
    value: "079 870 53 10",
    href: "tel:+41798705310",
    gradient: "from-emerald to-emerald-light",
    iconBg: "bg-emerald",
  },
  {
    icon: Mail,
    label: "E-Mail",
    value: "ivana.f@hotmail.ch",
    href: "mailto:ivana.f@hotmail.ch",
    gradient: "from-terracotta to-coral",
    iconBg: "bg-terracotta",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@nanas__artistry",
    href: "https://www.instagram.com/nanas__artistry",
    gradient: "from-hotpink to-dusty-rose",
    iconBg: "bg-hotpink",
  },
  {
    icon: MapPin,
    label: "Standort",
    value: "Ilanz, Graubünden",
    href: "https://maps.google.com/?q=Ilanz+Graubünden+Schweiz",
    gradient: "from-electric to-ocean",
    iconBg: "bg-electric",
  },
];

export function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section
      id="kontakt"
      className="relative py-24 md:py-40 bg-midnight overflow-hidden"
    >
      {/* Wave top */}
      <WaveDivider position="top" color="#FFFFFF" variant="smooth" />

      {/* Decorative blobs */}
      <ColorBlob
        color="linear-gradient(135deg, #7C3AED, #EC4899)"
        size="w-[400px] h-[400px]"
        className="top-[10%] right-[-10%] opacity-15"
        delay={0.3}
      />
      <ColorBlob
        color="linear-gradient(135deg, #10B981, #0EA5E9)"
        size="w-[300px] h-[300px]"
        className="bottom-[5%] left-[-8%] opacity-10"
        delay={0.5}
      />
      <ColorBlob
        color="linear-gradient(135deg, #F2C14E, #E8432A)"
        size="w-[200px] h-[200px]"
        className="top-[40%] left-[15%] opacity-8"
        delay={0.7}
      />

      <div
        ref={ref}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.span
            className="inline-block font-(family-name:--font-caveat) text-xl text-sunshine mb-2"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            Schreib mir
          </motion.span>
          <motion.h2
            className="font-display text-3xl md:text-5xl lg:text-6xl font-extrabold text-white mb-5 tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="text-gradient bg-linear-to-r from-sunshine via-terracotta to-hotpink">
              Kontakt
            </span>
          </motion.h2>
          <motion.p
            className="text-white/60 text-base md:text-lg max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Hast du eine Idee oder möchtest etwas Besonderes? Ich freue mich auf
            deine Nachricht!
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Contact form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-white/10">
              {isSubmitted ? (
                <motion.div
                  className="flex flex-col items-center justify-center py-16 gap-4"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="w-16 h-16 rounded-full bg-emerald/20 flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-emerald" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-white">
                    Vielen Dank!
                  </h3>
                  <p className="text-white/50 text-center">
                    Deine Nachricht wurde gesendet. Ich melde mich bald bei dir!
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label
                        htmlFor="name"
                        className="text-white/70 font-medium"
                      >
                        Name
                      </Label>
                      <Input
                        id="name"
                        placeholder="Dein Name"
                        required
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-electric focus:ring-electric/30 transition-all duration-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label
                        htmlFor="email"
                        className="text-white/70 font-medium"
                      >
                        E-Mail
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="deine@email.ch"
                        required
                        className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-electric focus:ring-electric/30 transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="subject"
                      className="text-white/70 font-medium"
                    >
                      Betreff
                    </Label>
                    <Input
                      id="subject"
                      placeholder="Was möchtest du nähen lassen?"
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-electric focus:ring-electric/30 transition-all duration-300"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label
                      htmlFor="message"
                      className="text-white/70 font-medium"
                    >
                      Nachricht
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Beschreibe deine Idee, gewünschte Farben, Grösse..."
                      required
                      rows={5}
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-electric focus:ring-electric/30 resize-none transition-all duration-300"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-linear-to-r from-electric to-hotpink hover:from-electric-light hover:to-hotpink-light text-white rounded-xl py-6 text-base font-semibold shadow-lg shadow-electric/20 hover:shadow-xl hover:shadow-electric/30 transition-all duration-300 group"
                  >
                    <Send className="w-4 h-4 mr-2 transition-transform duration-300 group-hover:translate-x-1" />
                    Nachricht senden
                  </Button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Contact info */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={info.label}
                  href={info.href}
                  target={info.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    info.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 border border-white/5 hover:border-white/15"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                >
                  <div
                    className={`w-12 h-12 rounded-xl ${info.iconBg} flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                  >
                    <info.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-white/30 uppercase tracking-wider font-medium">
                      {info.label}
                    </p>
                    <p className="text-white/80 font-medium group-hover:text-white transition-colors duration-300">
                      {info.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Hint box */}
            <motion.div
              className="mt-8 p-6 bg-linear-to-br from-electric/10 to-hotpink/10 rounded-xl border border-white/10"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              <p className="font-(family-name:--font-caveat) text-xl text-sunshine mb-2">
                Gut zu wissen
              </p>
              <p className="text-white/60 text-sm leading-relaxed">
                Ich nähe auf Bestellung — das heisst, jedes Stück wird
                individuell für dich angefertigt. Schreib mir einfach, was du dir
                vorstellst, und wir besprechen gemeinsam die Details!
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { Scissors, Instagram, Phone, Mail, Heart, ArrowUp } from "lucide-react";

const navLinks = [
  { href: "#start", label: "Start" },
  { href: "#ueber-mich", label: "Über mich" },
  { href: "#angebot", label: "Angebot" },
  { href: "#galerie", label: "Galerie" },
  { href: "#kontakt", label: "Kontakt" },
];

export function Footer() {
  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-midnight text-white overflow-hidden">
      {/* Gradient top border */}
      <div className="h-1.5 bg-linear-to-r from-electric via-hotpink via-50% to-sunshine" />

      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {/* Brand column */}
          <div className="space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-linear-to-br from-electric to-hotpink flex items-center justify-center">
                <Scissors className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-display text-lg font-extrabold tracking-wider">
                  NANA&apos;S ARTISTRY
                </span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-gradient bg-linear-to-r from-electric to-hotpink font-semibold">
                  Sewing
                </span>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Handgemachte Kleidungsstücke mit Liebe genäht — jedes Stück ein
              Unikat aus Ilanz, Graubünden.
            </p>
          </div>

          {/* Navigation column */}
          <div>
            <h4 className="font-serif font-bold text-sm uppercase tracking-wider mb-5 text-gradient bg-linear-to-r from-electric to-hotpink inline-block">
              Navigation
            </h4>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="text-left text-white/40 hover:text-white transition-colors duration-300 text-sm"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Contact column */}
          <div>
            <h4 className="font-serif font-bold text-sm uppercase tracking-wider mb-5 text-gradient bg-linear-to-r from-hotpink to-sunshine inline-block">
              Kontakt
            </h4>
            <div className="space-y-3">
              <a
                href="tel:+41798705310"
                className="flex items-center gap-3 text-white/40 hover:text-emerald transition-colors duration-300 text-sm group"
              >
                <Phone className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                079 870 53 10
              </a>
              <a
                href="mailto:ivana.f@hotmail.ch"
                className="flex items-center gap-3 text-white/40 hover:text-terracotta transition-colors duration-300 text-sm group"
              >
                <Mail className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                ivana.f@hotmail.ch
              </a>
              <a
                href="https://www.instagram.com/nanas__artistry"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/40 hover:text-hotpink transition-colors duration-300 text-sm group"
              >
                <Instagram className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                @nanas__artistry
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs">
            &copy; {new Date().getFullYear()} Nana&apos;s Artistry. Alle Rechte
            vorbehalten.
          </p>
          <div className="flex items-center gap-6">
            <p className="text-white/20 text-xs flex items-center gap-1">
              Gemacht mit{" "}
              <Heart className="w-3 h-3 text-hotpink inline fill-hotpink" />{" "}
              in Ilanz
            </p>
            {/* Back to top button */}
            <button
              onClick={() => handleNavClick("#start")}
              className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center transition-all duration-300 hover:border-electric/30 group"
            >
              <ArrowUp className="w-3.5 h-3.5 text-white/40 group-hover:text-electric transition-colors duration-300" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

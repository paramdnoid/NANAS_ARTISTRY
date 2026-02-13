"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Menu, Scissors, BarChart3 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "#start", label: "Start", color: "hover:text-electric" },
  { href: "#ueber-mich", label: "Über mich", color: "hover:text-hotpink" },
  { href: "#angebot", label: "Angebot", color: "hover:text-emerald" },
  { href: "#galerie", label: "Galerie", color: "hover:text-terracotta" },
  { href: "#kontakt", label: "Kontakt", color: "hover:text-sunshine" },
  { href: "/marktwert-analyse", label: "Analyse", color: "hover:text-ocean", isPage: true },
];

const navLinkColors = [
  "group-hover:bg-electric",
  "group-hover:bg-hotpink",
  "group-hover:bg-emerald",
  "group-hover:bg-terracotta",
  "group-hover:bg-sunshine",
  "group-hover:bg-ocean",
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    if (href.startsWith("/")) {
      router.push(href);
      return;
    }
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-midnight/80 backdrop-blur-xl shadow-xl shadow-black/10 border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => handleNavClick("#start")}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-9 h-9 rounded-lg bg-linear-to-br from-electric to-hotpink flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-5deg]">
              <Scissors className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col items-start leading-tight">
              <span
                className={`font-display text-lg md:text-xl font-extrabold tracking-wider transition-colors duration-300 ${
                  isScrolled ? "text-white" : "text-white"
                }`}
              >
                NANA&apos;S ARTISTRY
              </span>
              <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-gradient bg-linear-to-r from-electric to-hotpink font-semibold">
                Sewing
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link, i) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`group relative px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  isScrolled
                    ? `text-white/70 ${link.color}`
                    : `text-white/70 ${link.color}`
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 ${navLinkColors[i]} group-hover:w-3/4 transition-all duration-300 rounded-full`}
                />
              </button>
            ))}
            <Button
              onClick={() => handleNavClick("#kontakt")}
              className="ml-4 bg-linear-to-r from-electric to-hotpink hover:from-electric-light hover:to-hotpink-light text-white rounded-full px-6 transition-all duration-300 hover:shadow-lg hover:shadow-electric/25 hover:scale-105"
            >
              Kontakt
            </Button>
          </nav>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/10"
              >
                <Menu className="w-6 h-6" />
                <span className="sr-only">Menü öffnen</span>
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-80 bg-midnight border-l border-white/10"
            >
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <div className="flex flex-col h-full pt-8">
                {/* Mobile logo */}
                <div className="flex items-center gap-2.5 mb-10 px-2">
                  <div className="w-8 h-8 rounded-lg bg-linear-to-br from-electric to-hotpink flex items-center justify-center">
                    <Scissors className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-display text-lg font-extrabold text-white tracking-wider">
                    NANA&apos;S ARTISTRY
                  </span>
                </div>

                {/* Mobile nav links */}
                <nav className="flex flex-col gap-1">
                  {navLinks.map((link, index) => (
                    <button
                      key={link.href}
                      onClick={() => handleNavClick(link.href)}
                      className={`text-left px-4 py-3 text-lg font-medium text-white/60 ${link.color} hover:bg-white/5 rounded-lg transition-all duration-300`}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      {link.label}
                    </button>
                  ))}
                </nav>

                {/* Mobile CTA */}
                <div className="mt-auto pb-8 px-4">
                  <Button
                    onClick={() => handleNavClick("#kontakt")}
                    className="w-full bg-linear-to-r from-electric to-hotpink hover:from-electric-light hover:to-hotpink-light text-white rounded-full py-6 text-base transition-all duration-300"
                  >
                    Kontakt aufnehmen
                  </Button>
                  <p className="text-center text-white/30 mt-4 font-(family-name:--font-caveat) text-base">
                    Handgemacht mit Liebe in Ilanz
                  </p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Gradient line at bottom when scrolled */}
      <div
        className={`h-0.5 bg-linear-to-r from-electric via-hotpink to-sunshine transition-opacity duration-500 ${
          isScrolled ? "opacity-100" : "opacity-0"
        }`}
      />
    </header>
  );
}

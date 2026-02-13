# Nana's Artistry

Website für **Nana's Artistry** – ein Nähatelier in Ilanz, Graubünden (Schweiz).

Handgemachte Nähkunst: Overalls, Pumphosen, Jacken, Mützen, Pullover und vieles mehr – alles auf Bestellung und ganz nach deiner Wahl.

## Tech-Stack

- **Framework:** Next.js 16 (App Router)
- **Sprache:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI-Komponenten:** shadcn/ui + Radix UI
- **Animationen:** Framer Motion
- **Icons:** Lucide React

## Entwicklung

```bash
# Abhängigkeiten installieren
npm install

# Dev-Server starten
npm run dev

# Produktions-Build
npm run build

# Produktions-Server starten
npm start
```

## Projektstruktur

```
app/           → Seiten & Layout (Next.js App Router)
components/
  ├── decorative/  → Dekorative SVG-Elemente
  ├── layout/      → Header & Footer
  ├── sections/    → Sektionen der Startseite
  └── ui/          → shadcn/ui Basiskomponenten
lib/           → Hilfsfunktionen
public/        → Statische Assets (Bilder, Galerie)
docs/
  ├── debug/       → Debug-Screenshots
  ├── screenshots/ → Website-Screenshots (Playwright)
  ├── scraping/    → Instagram Scraping-Ergebnisse & Rohdaten
  └── scripts/     → Scraping-/Hilfs-Skripte
```

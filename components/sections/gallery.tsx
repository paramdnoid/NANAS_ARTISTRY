"use client";

import {
  motion,
  useInView,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import {
  useRef,
  useState,
  useCallback,
  useMemo,
  useEffect,
  memo,
} from "react";
import Image from "next/image";
import {
  Instagram,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ExternalLink,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ColorBlob } from "@/components/decorative/color-blob";

// ─── Gallery data: 223 images from Instagram (@nanas__artistry) ───

const TOTAL_IMAGES = 223;
const IMAGES_PER_PAGE = 24;

interface GalleryImage {
  id: number;
  src: string;
}

// Generate all gallery images (sorted newest first, gallery-001 = newest)
const allGalleryImages: GalleryImage[] = Array.from(
  { length: TOTAL_IMAGES },
  (_, i) => ({
    id: i + 1,
    src: `/gallery/gallery-${String(i + 1).padStart(3, "0")}.jpg`,
  })
);

// ─── Lightbox directional slide variants ──────────────────────────────────────

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : direction < 0 ? -80 : 0,
    opacity: 0,
    scale: 0.97,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 80 : direction > 0 ? -80 : 0,
    opacity: 0,
    scale: 0.97,
  }),
};

// ─── Aspect ratios for masonry variety (seeded by image id) ───────────────────

// Repeating pattern of aspect ratios to create visual variety in the masonry grid
const ASPECT_RATIOS = [
  "aspect-[3/4]",   // portrait
  "aspect-square",  // square
  "aspect-[4/5]",   // tall-ish
  "aspect-square",  // square
  "aspect-[3/4]",   // portrait
  "aspect-[5/4]",   // landscape-ish
  "aspect-square",  // square
  "aspect-[4/5]",   // tall-ish
  "aspect-[5/4]",   // landscape-ish
  "aspect-square",  // square
  "aspect-[3/4]",   // portrait
  "aspect-square",  // square
];

// ─── Memoised gallery card (masonry) ──────────────────────────────────────────

interface GalleryCardProps {
  image: GalleryImage;
  index: number;
  batchIndex: number; // position within the current loaded batch (0-based)
  shouldReduceMotion: boolean | null;
  onSelect: (index: number) => void;
}

const GalleryCard = memo(function GalleryCard({
  image,
  index,
  batchIndex,
  shouldReduceMotion,
  onSelect,
}: GalleryCardProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const cardRef = useRef(null);
  const isCardInView = useInView(cardRef, { once: true, margin: "-40px" });

  const handleClick = useCallback(() => {
    onSelect(index);
  }, [onSelect, index]);

  const handleImageLoad = useCallback(() => {
    setIsLoaded(true);
  }, []);

  const aspectClass = ASPECT_RATIOS[image.id % ASPECT_RATIOS.length];

  return (
    <motion.div
      ref={cardRef}
      className="break-inside-avoid mb-3 md:mb-4"
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
      animate={
        isCardInView
          ? { opacity: 1, scale: 1 }
          : shouldReduceMotion
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.95 }
      }
      transition={
        shouldReduceMotion
          ? { duration: 0.15 }
          : {
              type: "spring",
              stiffness: 260,
              damping: 25,
              delay: Math.min(0.04 + batchIndex * 0.025, 0.4),
            }
      }
    >
      <button
        onClick={handleClick}
        className={`group relative w-full ${aspectClass} rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-electric/10`}
        aria-label={`Galerie Bild ${image.id}`}
      >
        {/* Shimmer loading skeleton */}
        <div
          className={`absolute inset-0 bg-linear-to-r from-cream-dark via-white/60 to-cream-dark bg-size-[200%_100%] animate-shimmer rounded-2xl transition-opacity duration-500 ${
            isLoaded ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        />

        <Image
          src={image.src}
          alt={`Handgefertigte Kreation ${image.id}`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className={`object-cover transition-all duration-700 group-hover:scale-105 ${
            isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-[1.02]"
          }`}
          loading="lazy"
          quality={75}
          onLoad={handleImageLoad}
        />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-dark-brown/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

        {/* Gradient border animation */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 gradient-border" />
      </button>
    </motion.div>
  );
});

// ─── Lightbox component ───────────────────────────────────────────────────────

interface LightboxProps {
  images: GalleryImage[];
  selectedIndex: number | null;
  direction: number;
  onClose: () => void;
  onNavigate: (direction: "prev" | "next") => void;
}

const SWIPE_THRESHOLD = 50;

const Lightbox = memo(function Lightbox({
  images,
  selectedIndex,
  direction,
  onClose,
  onNavigate,
}: LightboxProps) {
  const shouldReduceMotion = useReducedMotion();

  const currentImage = useMemo(
    () => (selectedIndex !== null ? images[selectedIndex] : null),
    [selectedIndex, images]
  );

  // ── Keyboard navigation ──
  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowLeft":
          e.preventDefault();
          onNavigate("prev");
          break;
        case "ArrowRight":
          e.preventDefault();
          onNavigate("next");
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, onNavigate]);

  // ── Touch / swipe support ──
  const touchStartX = useRef<number | null>(null);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (touchStartX.current === null) return;
      const deltaX = e.changedTouches[0].clientX - touchStartX.current;
      if (Math.abs(deltaX) > SWIPE_THRESHOLD) {
        onNavigate(deltaX > 0 ? "prev" : "next");
      }
      touchStartX.current = null;
    },
    [onNavigate]
  );

  // ── Preload adjacent images ──
  useEffect(() => {
    if (selectedIndex === null || images.length <= 1) return;

    const links: HTMLLinkElement[] = [];

    const preloadIndices = [
      selectedIndex === 0 ? images.length - 1 : selectedIndex - 1,
      selectedIndex === images.length - 1 ? 0 : selectedIndex + 1,
    ];

    preloadIndices.forEach((idx) => {
      const link = document.createElement("link");
      link.rel = "prefetch";
      link.as = "image";
      link.href = images[idx].src;
      document.head.appendChild(link);
      links.push(link);
    });

    return () => {
      links.forEach((link) => {
        if (document.head.contains(link)) {
          document.head.removeChild(link);
        }
      });
    };
  }, [selectedIndex, images]);

  return (
    <Dialog open={selectedIndex !== null} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl bg-midnight/95 backdrop-blur-xl border-white/10 p-2 sm:p-3 md:p-5">
        <DialogTitle className="sr-only">
          Galerie Bild {currentImage?.id ?? ""}
        </DialogTitle>
        <AnimatePresence mode="wait" custom={direction}>
          {currentImage && (
            <motion.div
              key={currentImage.id}
              custom={direction}
              variants={
                shouldReduceMotion
                  ? {
                      enter: { opacity: 0 },
                      center: { opacity: 1 },
                      exit: { opacity: 0 },
                    }
                  : slideVariants
              }
              initial="enter"
              animate="center"
              exit="exit"
              transition={
                shouldReduceMotion
                  ? { duration: 0.1 }
                  : { type: "spring", stiffness: 300, damping: 30 }
              }
              className="relative"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {/* Main image */}
              <div className="relative aspect-auto max-h-[80vh] rounded-xl overflow-hidden bg-black/20 flex items-center justify-center">
                <Image
                  src={currentImage.src}
                  alt={`Handgefertigte Kreation ${currentImage.id}`}
                  width={800}
                  height={800}
                  className="object-contain max-h-[80vh] w-auto rounded-xl"
                  quality={90}
                  priority
                />
              </div>

              {/* Navigation buttons */}
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full text-white w-9 h-9 sm:w-10 sm:h-10"
                onClick={() => onNavigate("prev")}
                aria-label="Vorheriges Bild"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full text-white w-9 h-9 sm:w-10 sm:h-10"
                onClick={() => onNavigate("next")}
                aria-label="Nächstes Bild"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>

              {/* Image counter */}
              <div className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-black/40 backdrop-blur-sm rounded-full px-3 py-1 sm:px-4 sm:py-1.5 text-white/70 text-xs">
                {(selectedIndex ?? 0) + 1} / {images.length}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
});

// ─── Main gallery section ─────────────────────────────────────────────────────

export function GallerySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const shouldReduceMotion = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(IMAGES_PER_PAGE);
  const prevVisibleCount = useRef(0);
  const [[selectedImage, navDirection], setLightboxState] = useState<
    [number | null, number]
  >([null, 0]);

  // Track which index the latest batch starts at
  const batchStartRef = useRef(0);

  // Currently visible images
  const visibleImages = useMemo(
    () => allGalleryImages.slice(0, visibleCount),
    [visibleCount]
  );

  // Update batch start whenever visibleCount changes
  useEffect(() => {
    batchStartRef.current = prevVisibleCount.current;
    prevVisibleCount.current = visibleCount;
  }, [visibleCount]);

  const batchStart = batchStartRef.current;

  const hasMore = visibleCount < TOTAL_IMAGES;
  const remainingCount = TOTAL_IMAGES - visibleCount;

  // Load more handler
  const handleLoadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(prev + IMAGES_PER_PAGE, TOTAL_IMAGES));
  }, []);

  // Lightbox callbacks
  const handleSelectImage = useCallback((index: number) => {
    setLightboxState([index, 0]);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxState([null, 0]);
  }, []);

  const handleNavigate = useCallback(
    (direction: "prev" | "next") => {
      setLightboxState(([prev]) => {
        if (prev === null) return [null, 0];
        const dir = direction === "next" ? 1 : -1;
        const total = allGalleryImages.length;
        const newIndex =
          direction === "prev"
            ? prev === 0
              ? total - 1
              : prev - 1
            : prev === total - 1
              ? 0
              : prev + 1;

        // If navigating beyond visible images, load more
        if (newIndex >= visibleCount) {
          setVisibleCount(
            Math.min(newIndex + IMAGES_PER_PAGE, TOTAL_IMAGES)
          );
        }

        return [newIndex, dir];
      });
    },
    [visibleCount]
  );

  return (
    <section
      id="galerie"
      className="relative py-24 md:py-40 bg-white overflow-hidden"
    >
      {/* Background accents */}
      <ColorBlob
        color="linear-gradient(135deg, #F2C14E, #E8432A)"
        size="w-[300px] h-[300px]"
        className="top-[5%] left-[-5%] opacity-10"
        delay={0.3}
      />
      <ColorBlob
        color="linear-gradient(135deg, #7C3AED, #0EA5E9)"
        size="w-[250px] h-[250px]"
        className="bottom-[10%] right-[-5%] opacity-10"
        delay={0.5}
      />

      <div
        ref={ref}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        {/* Section header */}
        <div className="text-center mb-16 md:mb-20">
          <motion.span
            className="inline-block font-(family-name:--font-caveat) text-xl text-terracotta mb-2"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: shouldReduceMotion ? 0.1 : 0.6 }}
          >
            Meine Werke
          </motion.span>
          <motion.h2
            className="font-display text-3xl md:text-5xl lg:text-6xl font-extrabold text-dark-brown mb-5 tracking-tight"
            initial={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }
            }
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: shouldReduceMotion ? 0.1 : 0.6,
              delay: shouldReduceMotion ? 0 : 0.1,
            }}
          >
            <span className="text-gradient bg-linear-to-r from-terracotta via-hotpink to-electric">
              Galerie
            </span>
          </motion.h2>
          <motion.p
            className="text-dark-brown/60 text-base md:text-lg max-w-xl mx-auto"
            initial={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }
            }
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: shouldReduceMotion ? 0.1 : 0.6,
              delay: shouldReduceMotion ? 0 : 0.2,
            }}
          >
            Ein Einblick in {TOTAL_IMAGES} handgefertigte Kreationen. Jedes
            Stück erzählt seine eigene Geschichte.
          </motion.p>
        </div>

        {/* Masonry gallery — CSS columns, no gaps */}
        <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 md:gap-4">
          {visibleImages.map((image, index) => (
            <GalleryCard
              key={image.id}
              image={image}
              index={index}
              batchIndex={index >= batchStart ? index - batchStart : 0}
              shouldReduceMotion={shouldReduceMotion}
              onSelect={handleSelectImage}
            />
          ))}
        </div>

        {/* Load more button */}
        {hasMore && (
          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
          >
            <button
              onClick={handleLoadMore}
              className="group inline-flex items-center gap-2 bg-linear-to-r from-terracotta/10 via-hotpink/10 to-electric/10 hover:from-terracotta/20 hover:via-hotpink/20 hover:to-electric/20 rounded-full px-8 py-3.5 border border-hotpink/15 hover:border-hotpink/30 transition-all duration-300 cursor-pointer"
            >
              <span className="text-dark-brown/70 text-sm font-medium">
                Mehr laden
              </span>
              <span className="text-xs text-dark-brown/40">
                ({remainingCount} weitere)
              </span>
              <ChevronDown className="w-4 h-4 text-hotpink group-hover:translate-y-0.5 transition-transform duration-300" />
            </button>
          </motion.div>
        )}

        {/* Show count indicator */}
        <motion.p
          className="mt-4 text-center text-xs text-dark-brown/30"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          {Math.min(visibleCount, TOTAL_IMAGES)} von {TOTAL_IMAGES} Bildern
        </motion.p>

        {/* Instagram CTA */}
        <motion.div
          className="mt-12 text-center"
          initial={
            shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }
          }
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: shouldReduceMotion ? 0.1 : 0.6,
            delay: shouldReduceMotion ? 0 : 0.8,
          }}
        >
          <a
            href="https://www.instagram.com/nanas__artistry"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 bg-linear-to-r from-electric/10 via-hotpink/10 to-terracotta/10 hover:from-electric/20 hover:via-hotpink/20 hover:to-terracotta/20 rounded-full px-8 py-4 border border-electric/15 hover:border-electric/30 transition-all duration-300"
          >
            <Instagram className="w-5 h-5 text-hotpink" />
            <span className="text-dark-brown/70 text-sm">
              Folge mir auf Instagram:
            </span>
            <span className="font-medium text-gradient bg-linear-to-r from-electric to-hotpink">
              @nanas__artistry
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-electric opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
        </motion.div>
      </div>

      {/* Lightbox — navigates through ALL images, not just visible ones */}
      <Lightbox
        images={allGalleryImages}
        selectedIndex={selectedImage}
        direction={navDirection}
        onClose={handleCloseLightbox}
        onNavigate={handleNavigate}
      />
    </section>
  );
}

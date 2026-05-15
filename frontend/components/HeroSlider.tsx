"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { HERO_SLIDE_MS, heroSlides, type HeroSlide } from "@/lib/heroSlides";

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const tickRef = useRef<number | null>(null);
  const startRef = useRef<number>(Date.now());

  const count = heroSlides.length;
  const active = heroSlides[index]!;

  const goTo = useCallback(
    (next: number) => {
      setProgress(0);
      startRef.current = Date.now();
      setIndex(((next % count) + count) % count);
    },
    [count],
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    if (paused || reducedMotion) return;

    startRef.current = Date.now();

    const frame = () => {
      const elapsed = Date.now() - startRef.current;
      const pct = Math.min(1, elapsed / HERO_SLIDE_MS);
      setProgress(pct);
      if (pct >= 1) {
        setProgress(0);
        startRef.current = Date.now();
        setIndex((i) => (i + 1) % count);
      }
      tickRef.current = requestAnimationFrame(frame);
    };

    tickRef.current = requestAnimationFrame(frame);
    return () => {
      if (tickRef.current !== null) cancelAnimationFrame(tickRef.current);
    };
  }, [index, paused, reducedMotion, count]);

  return (
    <section
      className="relative isolate min-h-[min(88vh,820px)] w-full overflow-hidden bg-brand-ink"
      aria-roledescription="carousel"
      aria-label="Featured phone repair highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
    >
      <HeroSlideBackground slides={heroSlides} index={index} reducedMotion={reducedMotion} />

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-brand-ink/92 via-brand-ink/55 to-brand-ink/25"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-ink/80 via-transparent to-brand-ink/20"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_15%_50%,rgba(64,138,113,0.22),transparent_60%)]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex min-h-[min(88vh,820px)] max-w-6xl flex-col justify-end px-5 pb-10 pt-28 sm:px-8 sm:pb-14 sm:pt-32">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-brand-mint/90 sm:text-xs">
            Nordic phone repair studio
          </p>
          <h1 className="font-display mt-4 text-[2.35rem] font-semibold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
            Phone repair, <span className="text-brand-mint">refined.</span>
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg">
            Book online, compare services, and browse our gallery — quietly designed so you can focus on
            getting your device back.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-white shadow-lift transition hover:bg-brand-mint hover:text-brand-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-mint"
            >
              Book a repair
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-brand-mint/50 hover:bg-white/15"
            >
              View services
            </Link>
          </div>
        </div>

        <div
          key={active.id}
          className="mt-10 flex items-end justify-between gap-6 border-t border-white/10 pt-6 sm:mt-14"
        >
          <div className="min-w-0 animate-fade-in">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-brand-mint/80">
              {active.tag}
            </p>
            <p className="font-display mt-1 text-lg font-medium tracking-tight text-white/95 sm:text-xl">
              {active.headline}
            </p>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <NavButton label="Previous slide" onClick={prev}>
              <ChevronLeft />
            </NavButton>
            <NavButton label="Next slide" onClick={next}>
              <ChevronRight />
            </NavButton>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-4">
          <div className="h-px flex-1 overflow-hidden rounded-full bg-white/15" aria-hidden>
            <div
              className="h-full origin-left rounded-full bg-brand-mint transition-[transform] duration-100 ease-linear"
              style={{
                transform: `scaleX(${reducedMotion ? (index + 1) / count : progress})`,
              }}
            />
          </div>
          <div className="flex shrink-0 items-center gap-2" role="tablist" aria-label="Slide navigation">
            {heroSlides.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Go to slide ${i + 1}: ${slide.headline}`}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all duration-500 ${
                  i === index ? "w-8 bg-brand-mint" : "w-2 bg-white/35 hover:bg-white/55"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroSlideBackground({
  slides,
  index,
  reducedMotion,
}: {
  slides: HeroSlide[];
  index: number;
  reducedMotion: boolean;
}) {
  return (
    <div className="absolute inset-0" aria-live="polite">
      {slides.map((slide, i) => {
        const isActive = i === index;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
              isActive ? "z-[1] opacity-100" : "z-0 opacity-0"
            }`}
            aria-hidden={!isActive}
          >
            <div
              className={`absolute inset-[-4%] ${isActive && !reducedMotion ? "animate-hero-ken-burns" : ""}`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover object-center"
                quality={90}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function NavButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition hover:border-brand-mint/40 hover:bg-white/20"
    >
      {children}
    </button>
  );
}

function ChevronLeft() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );
}

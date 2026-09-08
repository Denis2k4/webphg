"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("Hero");
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      className="relative min-h-[680px] h-[100svh] w-full overflow-hidden bg-ink"
      id="hero"
    >
      <div
        className="absolute inset-0 transition-transform duration-100"
        style={{ transform: `translateY(${Math.min(scrollY * 0.18, 110)}px)` }}
      >
        <div className="relative h-[120%] w-full">
          <Image
            fill
            preload
            src="https://res.cloudinary.com/dixp7zvtk/image/upload/v1776764104/5O4A1645-copy-2048x1365_ris0gn.jpg"
            alt="La Sinfonía Del Rey Hotel - PHG Group"
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/85" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.34)_100%)]" />
      </div>

      <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
        <div className="animate-fade-in-up w-full max-w-6xl mx-auto">
          <div className="mb-7 md:mb-8 flex items-center justify-center gap-4">
            <div className="w-10 md:w-12 h-px bg-gold/80" />
            <span
              className="text-gold-soft tracking-[0.26em] text-[10px] md:text-xs uppercase"
              style={{ fontFamily: "var(--font-sans)", fontWeight: 400 }}
            >
              {t("founded")}
            </span>
            <div className="w-10 md:w-12 h-px bg-gold/80" />
          </div>

          <h1
            className="text-[clamp(1.75rem,8.5vw,3rem)] md:text-[clamp(4rem,8vw,6.5rem)] text-white mb-6 tracking-[-0.035em]"
            style={{ fontFamily: "var(--font-serif)", fontWeight: 400 }}
          >
            <span className="block whitespace-nowrap leading-none">
              {t("identity")}
            </span>
            <span className="mt-[0.22em] block whitespace-nowrap leading-none italic text-gold-soft">
              {t("legacy")}
            </span>
          </h1>

          <p
            className="text-white/85 text-sm md:text-lg max-w-2xl mx-auto mb-4 leading-relaxed"
            style={{ fontFamily: "var(--font-sans)", fontWeight: 300 }}
          >
            {t("description")}
          </p>
          <p
            className="text-white/55 text-xs md:text-sm max-w-xl mx-auto mb-10 md:mb-12 tracking-[0.08em]"
            style={{ fontFamily: "var(--font-sans)", fontWeight: 300 }}
          >
            {t("values")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#about"
              className="min-w-44 px-9 py-4 bg-white/5 border border-white/55 text-white text-xs tracking-[0.2em] transition-all duration-500 hover:bg-white hover:text-ink hover:border-white"
              style={{ fontFamily: "var(--font-sans)", fontWeight: 500 }}
            >
              {t("explore")}
            </a>
            <a
              href="#dong-hanh"
              className="min-w-44 px-9 py-4 bg-gold border border-gold text-ink text-xs tracking-[0.2em] transition-all duration-500 hover:bg-white hover:border-white"
              style={{ fontFamily: "var(--font-sans)", fontWeight: 500 }}
            >
              {t("partner")}
            </a>
          </div>
        </div>

        <div className="absolute bottom-7 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span
            className="text-white/40 text-[10px] tracking-[0.3em] uppercase"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            {t("scroll")}
          </span>
          <ChevronDown
            className="w-5 h-5 text-gold/70 animate-bounce"
            strokeWidth={1}
          />
        </div>
      </div>
    </section>
  );
}

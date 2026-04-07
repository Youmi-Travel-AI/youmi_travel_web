"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Header from "./Header";

export default function HeroSection() {
  const t = useTranslations("hero");
  const bgRef = useRef<HTMLDivElement>(null);
  const [bgLoaded, setBgLoaded] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.4}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#121317]">
      <div
        ref={bgRef}
        className={`absolute inset-0 will-change-transform transition-opacity duration-1000 ${
          bgLoaded ? "opacity-100" : "opacity-0"
        }`}
      >
        <Image
          src="/assets/images/hero_section_background.jpeg"
          alt="Hero background"
          fill
          className="object-cover"
          priority
          onLoad={() => setBgLoaded(true)}
        />
      </div>
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-b from-transparent to-[#121317]" />

      <Header />

      <div className="relative z-10 flex min-h-screen items-center justify-between w-full px-8 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        {/* Left content */}
        <div className={`flex flex-col gap-6 max-w-xl pt-20 transition-all duration-1000 ease-out ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}>
          <div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl text-white font-light leading-tight">
              {t("title1")}
            </h1>
            <h1 className="text-5xl md:text-6xl lg:text-7xl text-white font-bold leading-tight">
              {t("title2")}
            </h1>
          </div>

          <p className="text-white/80 text-base md:text-lg leading-relaxed whitespace-pre-line">
            {t("subtitle")}
          </p>

          <div className="flex items-center gap-4 mt-4 mb-4">
            <span className="rounded-full bg-white/10 border border-white/20 px-8 py-3 text-sm font-semibold text-white/70 cursor-default">
              {t("comingSoon")}
            </span>
            <button
              onClick={() => {
                const target = document.getElementById("why-youmi");
                if (!target) return;
                const start = window.scrollY;
                const end = target.getBoundingClientRect().top + start;
                const distance = end - start;
                const duration = 800;
                let startTime: number | null = null;
                const easeInOutCubic = (t: number) =>
                  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
                const step = (timestamp: number) => {
                  if (!startTime) startTime = timestamp;
                  const progress = Math.min((timestamp - startTime) / duration, 1);
                  window.scrollTo(0, start + distance * easeInOutCubic(progress));
                  if (progress < 1) requestAnimationFrame(step);
                };
                requestAnimationFrame(step);
              }}
              className="rounded-full border border-white/60 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              {t("exploreMore")}
            </button>
          </div>

          <p className="text-xs tracking-wide text-white/30">
            {t("availableOn")}
          </p>
        </div>

        {/* Right image */}
        <div className={`hidden md:flex items-center justify-center transition-all duration-1000 ease-out ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`} style={{ transitionDelay: "400ms" }}>
          <Image
            src="/assets/images/mobile_app_homepage.png"
            alt="Youmi app screenshot"
            width={300}
            height={600}
            className="h-auto w-auto drop-shadow-2xl"
            loading="eager"
          />
        </div>
      </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => {
          const target = document.getElementById("why-youmi");
          if (!target) return;
          const start = window.scrollY;
          const end = target.getBoundingClientRect().top + start;
          const distance = end - start;
          const duration = 800;
          let startTime: number | null = null;

          const easeInOutCubic = (t: number) =>
            t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

          const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            window.scrollTo(0, start + distance * easeInOutCubic(progress));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce cursor-pointer"
        aria-label="Scroll to next section"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          className="text-white/60"
        >
          <path
            d="M7 10L12 15L17 10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </section>
  );
}

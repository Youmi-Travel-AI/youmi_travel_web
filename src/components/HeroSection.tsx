"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Header from "./Header";

function scrollToNext() {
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
}

export default function HeroSection() {
  const t = useTranslations("hero");
  const bgRef = useRef<HTMLDivElement>(null);
  const [bgLoaded, setBgLoaded] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");

    const handleScroll = () => {
      if (!bgRef.current) return;
      bgRef.current.style.transform = mq.matches
        ? `translateY(${window.scrollY * 0.4}px)`
        : "";
    };

    const handleBreakpointChange = () => {
      if (bgRef.current && !mq.matches) bgRef.current.style.transform = "";
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    mq.addEventListener("change", handleBreakpointChange);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      mq.removeEventListener("change", handleBreakpointChange);
    };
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
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-b from-transparent to-[#121317] z-10" />

      <Header />

      <div className="relative z-10 flex min-h-screen w-full px-8 md:px-16 lg:px-24">

        {/* ===== Desktop: horizontal ===== */}
        <div className="hidden lg:flex flex-1 max-w-7xl mx-auto w-full items-center justify-between gap-16">
          <div className={`flex flex-col gap-6 max-w-xl transition-all duration-1000 ease-out ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            <div>
              <h1 className="text-5xl xl:text-7xl text-white font-light leading-tight">{t("title1")}</h1>
              <h1 className="text-5xl xl:text-7xl text-white font-bold leading-tight">{t("title2")}</h1>
            </div>
            <p className="text-white/80 text-lg leading-relaxed whitespace-pre-line">{t("subtitle")}</p>
            <div className="flex items-center gap-4 mt-2 mb-2">
              <span className="rounded-full bg-white/10 border border-white/20 px-8 py-3 text-sm font-semibold text-white/70 cursor-default">{t("comingSoon")}</span>
              <button onClick={scrollToNext} className="rounded-full border border-white/60 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10">{t("exploreMore")}</button>
            </div>
            <p className="text-xs tracking-wide text-white/30">{t("availableOn")}</p>
          </div>
          <div className={`flex-shrink-0 transition-all duration-1000 ease-out ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`} style={{ transitionDelay: "400ms" }}>
            <div className="relative w-[300px] h-[600px]">
              <Image src="/assets/images/guide.png" alt="Youmi app screenshot" fill className="object-contain drop-shadow-2xl" loading="eager" />
            </div>
          </div>
        </div>

        {/* ===== Mobile: vertical, compact ===== */}
        <div className="flex lg:hidden flex-col items-center justify-center flex-1 max-w-7xl mx-auto w-full pt-20 gap-4">
          <div className={`flex flex-col items-center text-center gap-3 transition-all duration-1000 ease-out ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            <div>
              <h1 className="text-4xl md:text-5xl text-white font-light leading-tight">{t("title1")}</h1>
              <h1 className="text-4xl md:text-5xl text-white font-bold leading-tight">{t("title2")}</h1>
            </div>
            <p className="text-white/80 text-sm md:text-base leading-relaxed whitespace-pre-line">{t("subtitle")}</p>
            <div className="flex items-center gap-3 mt-2">
              <span className="rounded-full bg-white/10 border border-white/20 px-6 py-2.5 text-xs font-semibold text-white/70 cursor-default">{t("comingSoon")}</span>
              <button onClick={scrollToNext} className="rounded-full border border-white/60 px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/10">{t("exploreMore")}</button>
            </div>
            <p className="text-[10px] tracking-wide text-white/30">{t("availableOn")}</p>
          </div>

          {/* Phone image */}
          <div className={`relative w-full flex justify-center transition-all duration-1000 ease-out ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`} style={{ transitionDelay: "400ms" }}>
            <div className="relative w-[220px] h-[500px]">
              <Image src="/assets/images/guide.png" alt="Youmi app screenshot" fill className="object-contain drop-shadow-2xl" loading="eager" />
            </div>
          </div>
        </div>

      </div>

      {/* Scroll indicator — mouse icon */}
      <button
        onClick={scrollToNext}
        className="absolute bottom-8 z-20 cursor-pointer left-1/2 -translate-x-1/2 lg:left-1/2 lg:-translate-x-1/2 max-lg:left-auto max-lg:translate-x-0 max-lg:right-8"
        aria-label="Scroll to next section"
      >
        <div className="w-[26px] h-[46px] rounded-full border-2 border-white/50 relative animate-[scrollBounce_1.8s_ease-in-out_infinite]">
          <div className="absolute left-1/2 -translate-x-1/2 w-[6px] h-[6px] rounded-full bg-white/80 animate-[mouseScroll_1.8s_ease-in-out_infinite]" />
        </div>
      </button>
    </section>
  );
}

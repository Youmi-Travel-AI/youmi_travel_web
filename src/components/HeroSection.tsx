"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import Header from "./Header";

export default function HeroSection() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.4}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <Image
          src="/assets/images/hero_section_background.jpeg"
          alt="Hero background"
          fill
          className="object-cover"
          priority
        />
      </div>
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-b from-transparent to-[#121317]" />

      <Header />

      <div className="relative z-10 flex min-h-screen items-center justify-between px-8 md:px-16 lg:px-24">
        {/* Left content */}
        <div className="flex flex-col gap-6 max-w-xl pt-20">
          <div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl text-white font-light leading-tight">
              Travel,
            </h1>
            <h1 className="text-5xl md:text-6xl lg:text-7xl text-white font-bold leading-tight">
              Refined.
            </h1>
          </div>

          <p className="text-white/80 text-base md:text-lg leading-relaxed">
            Youmi 以簡美學重新詮釋旅遊體驗，
            <br />
            讓每一次探索都成為精心策劃的旅程
          </p>

          <div className="flex items-center gap-4 mt-4">
            <button className="rounded-full bg-white px-8 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90">
              免費下載
            </button>
            <button className="rounded-full border border-white/60 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10">
              探索更多
            </button>
          </div>
        </div>

        {/* Right image */}
        <div className="hidden md:flex items-center justify-center">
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
    </section>
  );
}

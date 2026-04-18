"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

const slides = [
  {
    image: "/assets/images/ca.jpeg",
    city: "Chicago",
    days: 3,
    places: 12,
  },
  {
    image: "/assets/images/la.jpeg",
    city: "Los Angeles",
    days: 5,
    places: 18,
  },
  {
    image: "/assets/images/mi.jpeg",
    city: "Miami",
    days: 4,
    places: 14,
  },
  {
    image: "/assets/images/sa.jpeg",
    city: "San Antonio",
    days: 3,
    places: 10,
  },
  {
    image: "/assets/images/se.jpeg",
    city: "Seattle",
    days: 4,
    places: 15,
  },
  {
    image: "/assets/images/sf.jpeg",
    city: "San Francisco",
    days: 5,
    places: 20,
  },
];

const CYCLE_DURATION = 8000;

export default function HighlightsHero() {
  const t = useTranslations("highlights.hero");
  const [currentIndex, setCurrentIndex] = useState(-1);

  useEffect(() => {
    // Trigger first slide after mount so transition plays
    requestAnimationFrame(() => setCurrentIndex(0));

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, CYCLE_DURATION);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="order-first lg:order-none lg:col-start-2 lg:col-span-2 lg:row-start-2 lg:row-span-2 min-h-[360px] lg:min-h-0 rounded-2xl overflow-hidden relative">
      {/* Background images with Ken Burns zoom */}
      {slides.map((s, i) => (
        <div
          key={s.image}
          className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${
            i === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={s.image}
            alt={s.city}
            fill
            className="object-cover transition-transform ease-out"
            priority={i === 0}
            style={{
              transitionDuration: `${CYCLE_DURATION}ms`,
              transform: i === currentIndex ? "scale(1.08)" : "scale(1)",
            }}
          />
        </div>
      ))}

      {/* Bottom gradient */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.7) 15%, rgba(0,0,0,0.45) 30%, rgba(0,0,0,0.2) 40%, transparent 50%)",
        }}
      />

      {/* Floating badge — crossfade between slides */}
      <div className="absolute top-4 right-4 z-20 rounded-xl bg-black/40 backdrop-blur-md px-4 py-3 border border-white/10 min-w-[160px]">
        <div className="relative">
          {slides.map((s, i) => (
            <div
              key={s.city}
              className={`transition-opacity duration-700 ${
                i === currentIndex ? "opacity-100" : "opacity-0 absolute inset-0"
              }`}
            >
              <p className="text-white font-bold text-sm">
                {s.days} days · {s.city}
              </p>
              <p className="text-primary text-xs mt-1">
                {s.places} places · Optimized route
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom text */}
      <div className="absolute bottom-6 left-6 right-6 z-20">
        <p className="text-primary text-sm tracking-widest uppercase font-medium">
          {t("prefix")}
        </p>
        <p className="text-2xl md:text-3xl font-bold text-white mt-1">
          {t("title")}
        </p>
        <p className="text-white/50 text-sm mt-2">
          {t("subtitle")}
        </p>
      </div>

    </div>
  );
}

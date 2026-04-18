"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

const cardKeys = ["planning", "experience", "worryFree"] as const;
const cardIcons = [
  "/assets/icons/ai.svg",
  "/assets/icons/plan.svg",
  "/assets/icons/travel.svg",
];

export default function WhyYoumiSection() {
  const t = useTranslations("whyYoumi");
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="why-youmi"
      className="min-h-screen bg-[#121317] px-8 md:px-16 lg:px-24 py-20 md:py-28 flex items-center"
    >
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center lg:text-left transition-all duration-700 ease-out ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-primary text-sm tracking-widest uppercase mb-4">
            {t("prefix")}
          </p>
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-light leading-tight">
              {t("title1")}
            </h2>
            <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-bold leading-tight">
              {t("title2")}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {cardKeys.map((key, i) => (
            <div
              key={key}
              className={`flex flex-col items-center text-center lg:items-start lg:text-left gap-4 p-8 transition-all duration-700 ease-out ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${400 + i * 200}ms` }}
            >
              <div className="mb-2 text-primary">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cardIcons[i]}
                  alt={t(`cards.${key}.title`)}
                  width={40}
                  height={40}
                  className="text-primary"
                  style={{ filter: "brightness(0) saturate(100%) invert(62%) sepia(52%) saturate(462%) hue-rotate(127deg) brightness(95%) contrast(92%)" }}
                />
              </div>
              <p className="text-white/40 text-xs tracking-widest uppercase">
                {t(`cards.${key}.prefix`)}
              </p>
              <h3 className="text-xl font-semibold text-white">{t(`cards.${key}.title`)}</h3>
              <p className="text-white/60 text-sm leading-relaxed max-w-md text-pretty">
                {t(`cards.${key}.subtitle`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

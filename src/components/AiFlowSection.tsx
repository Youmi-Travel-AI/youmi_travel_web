"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

export default function AiFlowSection() {
  const t = useTranslations("features.aiFlow");
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="flex flex-col gap-32 md:gap-40">
      {/* Row 1: Two phones left + text right */}
      <div
        className={`flex flex-col xl:flex-row items-center gap-12 xl:gap-20 transition-all duration-700 ease-out ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <div className="flex items-center gap-4 flex-shrink-0">
          <div className="relative w-[240px] xl:w-[260px] h-[480px] xl:h-[520px]">
            <Image
              src="/assets/images/guide.png"
              alt="Guided Input"
              fill
              className="object-contain drop-shadow-2xl"
            />
          </div>
          <div className="relative w-[240px] xl:w-[260px] h-[480px] xl:h-[520px]">
            <Image
              src="/assets/images/ai_prompt.png"
              alt="Ask AI"
              fill
              className="object-contain drop-shadow-2xl"
            />
          </div>
        </div>

        <div className="flex flex-col max-w-lg mx-auto xl:mx-0">
          <p className="text-primary text-sm tracking-widest uppercase font-medium">
            {t("row1.prefix")}
          </p>
          <h3 className="text-3xl md:text-4xl font-bold text-white mt-4">
            {t("row1.title")}
          </h3>
          <p className="text-white/50 text-base leading-relaxed mt-6">
            {t("row1.subtitle")}
          </p>
        </div>
      </div>

      {/* Row 2: Text left + two phones right (reversed) */}
      <div
        className={`flex flex-col md:flex-row-reverse items-center gap-12 md:gap-20 transition-all duration-700 ease-out ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
        style={{ transitionDelay: "200ms" }}
      >
        <div className="flex items-center gap-4 flex-shrink-0">
          <div className="relative w-[240px] xl:w-[260px] h-[480px] xl:h-[520px]">
            <Image
              src="/assets/images/draft.png"
              alt="AI Generated Itinerary"
              fill
              className="object-contain drop-shadow-2xl"
            />
          </div>
          <div className="relative w-[240px] xl:w-[260px] h-[480px] xl:h-[520px]">
            <Image
              src="/assets/images/refine.png"
              alt="AI Chat Refinement"
              fill
              className="object-contain drop-shadow-2xl"
            />
          </div>
        </div>

        <div className="flex flex-col max-w-lg mx-auto xl:mx-0">
          <p className="text-primary text-sm tracking-widest uppercase font-medium">
            {t("row2.prefix")}
          </p>
          <h3 className="text-3xl md:text-4xl font-bold text-white mt-4">
            {t("row2.title")}
          </h3>
          <p className="text-white/50 text-base leading-relaxed mt-6">
            {t("row2.subtitle")}
          </p>
        </div>
      </div>
    </div>
  );
}

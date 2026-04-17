"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import AiFlowSection from "./AiFlowSection";

const featureKeys = ["itinerary", "discovery", "collaboration"] as const;
const featureImages = [
  "/assets/images/manage_itinerary.png",
  "/assets/images/mobile_app_homepage.png",
  "/assets/images/share.png",
];

function FeatureRow({
  featureKey,
  image,
  index,
}: {
  featureKey: string;
  image: string;
  index: number;
}) {
  const t = useTranslations("features");
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const isReversed = index % 2 !== 0;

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
    <div
      ref={ref}
      className={`flex flex-col xl:flex-row items-center gap-12 xl:gap-20 ${
        isReversed ? "xl:flex-row-reverse" : ""
      }`}
    >
      {/* Phone image */}
      <div
        className={`relative w-[280px] xl:w-[300px] h-[560px] xl:h-[600px] flex-shrink-0 transition-all duration-700 ease-out ${
          visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-12"
        }`}
      >
        <Image
          src={image}
          alt={t(`items.${featureKey}.title`)}
          fill
          className="object-contain drop-shadow-2xl"
        />
      </div>

      {/* Text content */}
      <div
        className={`flex flex-col max-w-lg mx-auto xl:mx-0 transition-all duration-700 ease-out ${
          visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-12"
        }`}
        style={{ transitionDelay: "200ms" }}
      >
        <p className="text-primary text-sm tracking-widest uppercase font-medium">
          {t(`items.${featureKey}.prefix`)}
        </p>
        <h3 className="text-3xl md:text-4xl font-bold text-white mt-4">
          {t(`items.${featureKey}.title`)}
        </h3>
        <p className="text-white/50 text-base leading-relaxed mt-6">
          {t(`items.${featureKey}.subtitle`)}
        </p>
      </div>
    </div>
  );
}

export default function AppFeaturesSection() {
  const t = useTranslations("features");
  return (
    <section id="features" className="bg-[#121317] px-8 md:px-16 lg:px-24 py-20 md:py-28">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-32 md:mb-40">
          <p className="text-primary text-sm tracking-widest uppercase mb-4">
            {t("prefix")}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-white leading-tight">
            {t("title1")}<span className="font-bold">{t("title2")}</span>
          </h2>
        </div>

        <div className="flex flex-col gap-32 md:gap-40">
        <AiFlowSection />
        {featureKeys.map((key, i) => (
          <FeatureRow key={key} featureKey={key} image={featureImages[i]} index={i} />
        ))}
        </div>
      </div>
    </section>
  );
}

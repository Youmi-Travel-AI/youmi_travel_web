"use client";

import HighlightsHero from "./HighlightsHero";
import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import { useTranslations } from "next-intl";

export default function HighlightsSection() {
  const { ref, visible } = useScrollFadeIn();
  const t = useTranslations("highlights");

  return (
    <section ref={ref} id="highlights" className="bg-[#121317] px-8 md:px-16 lg:px-24 py-20 md:py-28">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className={`mb-16 text-center lg:text-left transition-all duration-700 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-primary text-sm tracking-widest uppercase mb-4">
            {t("prefix")}
          </p>
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-light leading-tight">
              {t("title1")}
            </h2>
            <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-bold leading-tight">
              {t("title2")}
            </h2>
          </div>
        </div>

        {/* Bento grid — 4 cols x 4 rows */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-4 gap-4 max-w-2xl lg:max-w-none mx-auto lg:mx-0 lg:[grid-template-rows:180px_180px_180px_180px] transition-all duration-700 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "300ms" }}
        >

          {/* ===== 1. Curated Places (row 1-2, col 1) ===== */}
          <div className="lg:col-start-1 lg:row-start-1 lg:row-span-2 min-h-[180px] rounded-2xl border border-white/10 bg-[hsl(220,14%,11%)] p-6 flex flex-col justify-between gap-6">
            <p className="text-white/50 text-xs tracking-wider uppercase">{t("cards.curated.prefix")}</p>
            <div>
              <p className="text-xl font-bold text-white">{t("cards.curated.title")}</p>
              <p className="text-white/40 text-sm mt-2">{t("cards.curated.subtitle")}</p>
            </div>
          </div>

          {/* ===== 2. From Idea to Itinerary (row 1, col 2) ===== */}
          <div className="lg:col-start-2 lg:row-start-1 min-h-[180px] rounded-2xl border border-white/10 bg-[hsl(220,14%,11%)] p-5 flex flex-col justify-between gap-6">
            <p className="text-white/50 text-xs tracking-wider uppercase">{t("cards.idea.prefix")}</p>
            <div>
              <p className="text-white font-bold">{t("cards.idea.title")}</p>
              <p className="text-white/40 text-xs mt-2">{t("cards.idea.subtitle")}</p>
            </div>
          </div>

          {/* ===== 3. Day-by-Day Planning (row 1, col 3) ===== */}
          <div className="lg:col-start-3 lg:row-start-1 min-h-[180px] rounded-2xl border border-white/10 bg-[hsl(220,14%,11%)] p-5 flex flex-col justify-between gap-6">
            <p className="text-white/50 text-xs tracking-wider uppercase">{t("cards.dayByDay.prefix")}</p>
            <div>
              <p className="text-white font-bold">{t("cards.dayByDay.title")}</p>
              <p className="text-white/40 text-xs mt-2">{t("cards.dayByDay.subtitle")}</p>
            </div>
          </div>

          {/* ===== 4. Real-time Edit (row 1-2, col 4) ===== */}
          <div className="lg:col-start-4 lg:row-start-1 lg:row-span-2 min-h-[180px] rounded-2xl border border-white/10 bg-[hsl(220,14%,11%)] p-6 flex flex-col justify-between gap-6">
            <p className="text-white/50 text-xs tracking-wider uppercase">{t("cards.realtime.prefix")}</p>
            <div>
              <p className="text-xl font-bold text-white">{t("cards.realtime.title")}</p>
              <p className="text-white/40 text-sm mt-2">{t("cards.realtime.subtitle")}</p>
            </div>
          </div>

          {/* ===== Hero 中央大圖 (row 2-3, col 2-3) ===== */}
          <HighlightsHero />

          {/* ===== 5. Collaboration (row 3-4, col 1) ===== */}
          <div className="lg:col-start-1 lg:row-start-3 lg:row-span-2 min-h-[180px] rounded-2xl border border-white/10 bg-[hsl(220,14%,11%)] p-6 flex flex-col justify-between gap-6">
            <div>
              <p className="text-white/50 text-xs tracking-wider uppercase">{t("cards.collaboration.prefix")}</p>
              <p className="text-white font-bold mt-3">{t("cards.collaboration.title")}</p>
              <p className="text-white/40 text-sm mt-2">{t("cards.collaboration.subtitle")}</p>
            </div>
            <div>
              <div className="flex items-center">
                {[1, 2, 3, 4, 5].map((n, i) => (
                  <img
                    key={n}
                    src={`/assets/images/user_${n}.png`}
                    alt={`User ${n}`}
                    className="-ml-3 first:ml-0 w-9 h-9 rounded-full border-[3px] border-[hsl(220,14%,11%)] object-cover relative"
                    style={{ zIndex: 5 - i }}
                  />
                ))}
                <div className="relative z-0 -ml-2 w-8 h-8 rounded-full border-2 border-[hsl(220,14%,11%)] bg-white/10 flex items-center justify-center">
                  <span className="text-white/60 text-xs">{t("cards.avatarLabel")}</span>
                </div>
              </div>
              <p className="text-white/30 text-xs mt-2">{t("cards.collaborationDetail")}</p>
            </div>
          </div>

          {/* ===== 6. Trip Workflow (row 3, col 4) ===== */}
          <div className="lg:col-start-4 lg:row-start-3 min-h-[180px] rounded-2xl border border-white/10 bg-[hsl(220,14%,11%)] p-5 flex flex-col justify-between gap-6">
            <p className="text-white/50 text-xs tracking-wider uppercase">{t("cards.workflow.prefix")}</p>
            <div>
              <p className="text-white font-bold">{t("cards.workflow.title")}</p>
              <p className="text-white/40 text-xs mt-1">{t("cards.workflow.subtitle")}</p>
            </div>
          </div>

          {/* ===== 7. Route Optimization (row 4, col 2) ===== */}
          <div className="lg:col-start-2 lg:row-start-4 min-h-[180px] rounded-2xl border border-white/10 bg-[hsl(220,14%,11%)] p-5 flex flex-col justify-between gap-6">
            <p className="text-white/50 text-xs tracking-wider uppercase">{t("cards.route.prefix")}</p>
            <div>
              <p className="text-white font-bold text-sm">{t("cards.route.title")}</p>
              <p className="text-white/40 text-xs mt-1">{t("cards.route.subtitle")}</p>
            </div>
          </div>

          {/* ===== 8. Smart Reminders (row 4, col 3-4) ===== */}
          <div className="lg:col-start-3 lg:col-span-2 lg:row-start-4 min-h-[180px] rounded-2xl border border-white/10 bg-[hsl(220,14%,11%)] p-5 flex flex-col justify-between gap-6">
            <p className="text-white/50 text-xs tracking-wider uppercase">{t("cards.reminders.prefix")}</p>
            <div>
              <p className="text-white font-bold text-sm">{t("cards.reminders.title")}</p>
              <p className="text-white/40 text-xs mt-1">{t("cards.reminders.subtitle")}</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

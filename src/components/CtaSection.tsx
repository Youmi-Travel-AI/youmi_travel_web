"use client";

import Image from "next/image";
import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import { useTranslations } from "next-intl";

export default function CtaSection() {
  const { ref, visible } = useScrollFadeIn();
  const t = useTranslations("cta");

  return (
    <section ref={ref} id="download" className="bg-[#121317] px-8 md:px-16 lg:px-24 py-20 md:py-28">
      <div className="max-w-7xl mx-auto">
        <div className={`rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2 min-h-[480px] transition-all duration-700 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {/* Left — text */}
          <div className="bg-white p-10 md:p-16 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-black/5 flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-black/40">
                  <rect x="7" y="2" width="10" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M11 18h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>
              <p className="text-black/40 text-xs tracking-widest uppercase">
                {t("availableNow")}
              </p>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl text-black leading-tight">
              {t("title1")}
              <br />
              <span className="font-bold">{t("title2")}</span>
            </h2>

            <p className="text-black/50 text-base leading-relaxed mt-6 max-w-md">
              {t("subtitle")}
            </p>

            <div className="flex flex-row md:flex-col xl:flex-row md:items-start items-center gap-4 mt-10">
              <span className="flex items-center gap-2 bg-black/20 text-black/40 rounded-full px-6 py-3 text-sm font-medium cursor-not-allowed">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                App Store
              </span>
              <span className="flex items-center gap-2 border border-black/10 text-black/30 rounded-full px-6 py-3 text-sm font-medium cursor-not-allowed">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.302 2.302a1 1 0 010 1.38l-2.302 2.302L15.5 12l2.198-2.492zM5.864 2.658L16.8 9.49l-2.302 2.303-8.635-8.635z" />
                </svg>
                Google Play
              </span>
            </div>
            <p className="text-black/30 text-xs mt-3">{t("comingSoon")}</p>
          </div>

          {/* Right — image */}
          <div className="relative min-h-[300px] md:min-h-0">
            <Image
              src="/assets/images/landing_page_footer.jpeg"
              alt="Start your refined journey"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

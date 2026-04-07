"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";

export default function Header() {
  const t = useTranslations("header");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { label: t("nav.whyYoumi"), href: "#why-youmi" },
    { label: t("nav.highlights"), href: "#highlights" },
    { label: t("nav.features"), href: "#features" },
    { label: t("nav.testimonials"), href: "#testimonials" },
    { label: t("nav.download"), href: "#download" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 py-5 transition-all duration-300 ${
        scrolled
          ? "bg-[#121317]/80 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="px-8 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
      <Image
        src="/assets/icons/logo_white.svg"
        alt="Youmi logo"
        width={120}
        height={40}
        className="h-auto w-auto"
        priority
      />

      <nav className="hidden md:flex items-center gap-8">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={(e) => {
              e.preventDefault();
              const target = document.querySelector(item.href);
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
            className="text-white/80 hover:text-white text-sm font-medium transition-colors"
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="w-[120px] flex justify-end">
        <button
          onClick={() => {
            const newLocale = locale === "zh" ? "en" : "zh";
            router.replace(pathname, { locale: newLocale });
          }}
          className="text-white/80 hover:text-white text-sm font-medium transition-colors border border-white/20 rounded-full px-4 py-1.5"
        >
          {locale === "zh" ? "EN" : "中"}
        </button>
      </div>
      </div>
      </div>
    </header>
  );
}

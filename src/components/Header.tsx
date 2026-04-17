"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";

function smoothScrollTo(href: string) {
  const target = document.querySelector(href);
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

export default function Header() {
  const t = useTranslations("header");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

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

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const switchLocale = () => {
    const newLocale = locale === "zh" ? "en" : "zh";
    router.replace(pathname, { locale: newLocale });
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 py-5 transition-all duration-300 ${
          menuOpen
            ? "bg-transparent"
            : scrolled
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
              className="h-auto w-auto relative z-50"
              priority
            />

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    smoothScrollTo(item.href);
                  }}
                  className="text-white/80 hover:text-white text-sm font-medium transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              {/* Desktop language switcher */}
              <button
                onClick={switchLocale}
                className="hidden lg:block text-white/80 hover:text-white text-sm font-medium transition-colors border border-white/20 rounded-full px-4 py-1.5"
              >
                {locale === "zh" ? "EN" : "中"}
              </button>

              {/* Hamburger / Close button */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="relative z-50 lg:hidden w-8 h-8"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
              >
                <span
                  className={`absolute left-1/2 top-1/2 -translate-x-1/2 block w-6 h-[1.5px] bg-white rounded-full transition-all duration-300 ease-out ${
                    menuOpen
                      ? "rotate-45 -translate-y-1/2"
                      : "-translate-y-[5px]"
                  }`}
                />
                <span
                  className={`absolute left-1/2 top-1/2 -translate-x-1/2 block w-6 h-[1.5px] bg-white rounded-full transition-all duration-300 ease-out ${
                    menuOpen
                      ? "-rotate-45 -translate-y-1/2"
                      : "translate-y-[3.5px]"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Fullscreen mobile menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#121317]/95 backdrop-blur-xl transition-all duration-500 ease-out lg:hidden ${
          menuOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-full pointer-events-none"
        }`}
      >
        <div className="flex flex-col justify-between h-full pt-28 pb-12 px-12 md:px-20">
          {/* Nav items — top left aligned */}
          <nav className="flex flex-col gap-6">
            {navItems.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  setMenuOpen(false);
                  setTimeout(() => smoothScrollTo(item.href), 500);
                }}
                className={`text-white/90 hover:text-primary text-2xl font-light tracking-tight leading-8 transition-all duration-500 ease-out ${
                  menuOpen
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-6"
                }`}
                style={{ transitionDelay: menuOpen ? `${150 + i * 75}ms` : "0ms" }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Bottom bar — language switcher */}
          <div
            className={`flex items-center justify-start gap-4 border-t border-white/10 pt-6 transition-all duration-500 ease-out ${
              menuOpen
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: menuOpen ? `${150 + navItems.length * 75}ms` : "0ms" }}
          >
            <p className="text-white/30 text-xs tracking-widest uppercase">
              Language
            </p>
            <button
              onClick={switchLocale}
              className="text-white/60 hover:text-white text-sm tracking-wider transition-colors"
            >
              {locale === "zh" ? "English" : "中文"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

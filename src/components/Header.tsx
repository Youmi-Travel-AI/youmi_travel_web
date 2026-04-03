"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const navItems = ["優勢", "特色", "體驗", "下載"];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 px-8 py-5 flex items-center justify-between transition-all duration-300 ${
        scrolled
          ? "bg-[#121317]/80 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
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
            key={item}
            href={`#${item}`}
            className="text-white/80 hover:text-white text-sm font-medium transition-colors"
          >
            {item}
          </a>
        ))}
      </nav>

      <div className="w-[120px]">
        {/* 立即下載 button placeholder */}
      </div>
    </header>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

const testimonialKeys = ["chen", "li", "wang", "zhang", "lin"] as const;

const CARD_WIDTH_MOBILE = 360;
const CARD_WIDTH_DESKTOP = 400;
const GAP = 24;
const TOTAL = testimonialKeys.length;

export default function TestimonialsSection() {
  const t = useTranslations("testimonials");

  const testimonials = testimonialKeys.map((key) => ({
    key,
    quote: t(`items.${key}.quote`),
    name: t(`items.${key}.name`),
    location: t(`items.${key}.location`),
  }));

  // We prepend and append clones for infinite loop
  // Layout: [clone last 2] [real 0..4] [clone first 2]
  const CLONES = 2;
  const extendedItems = [
    ...testimonials.slice(-CLONES),
    ...testimonials,
    ...testimonials.slice(0, CLONES),
  ];

  const [index, setIndex] = useState(CLONES + Math.floor(TOTAL / 2));
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [sectionVisible, setSectionVisible] = useState(false);
  const [cardWidth, setCardWidth] = useState(CARD_WIDTH_DESKTOP);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () =>
      setCardWidth(mq.matches ? CARD_WIDTH_DESKTOP : CARD_WIDTH_MOBILE);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const sectionRef = useRef<HTMLElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const dragDeltaRef = useRef(0);
  const hasDraggedRef = useRef(false);
  const [dragOffset, setDragOffset] = useState(0);

  // Get real index (0..TOTAL-1) from extended index
  const getRealIndex = (i: number) => ((i - CLONES) % TOTAL + TOTAL) % TOTAL;

  const goTo = useCallback((newIndex: number) => {
    setIsTransitioning(true);
    setIndex(newIndex);
  }, []);

  // After transition ends, silently jump if we're in clone territory
  const handleTransitionEnd = () => {
    if (index < CLONES) {
      setIsTransitioning(false);
      setIndex(index + TOTAL);
    } else if (index >= CLONES + TOTAL) {
      setIsTransitioning(false);
      setIndex(index - TOTAL);
    }
  };

  // Drag handlers
  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    startX.current = e.clientX;
    dragDeltaRef.current = 0;
    hasDraggedRef.current = false;
    setDragOffset(0);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    const delta = e.clientX - startX.current;
    if (Math.abs(delta) > 5) hasDraggedRef.current = true;
    dragDeltaRef.current = delta;
    setDragOffset(delta);
  };

  const handlePointerUp = () => {
    if (!isDragging.current) return;
    isDragging.current = false;
    const delta = dragDeltaRef.current;
    dragDeltaRef.current = 0;
    setDragOffset(0);
    if (delta > 60) {
      goTo(index - 1);
    } else if (delta < -60) {
      goTo(index + 1);
    }
  };

  // Keyboard
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goTo(index - 1);
      if (e.key === "ArrowRight") goTo(index + 1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [index, goTo]);

  // Scroll fade in
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setSectionVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const realIndex = getRealIndex(index);

  return (
    <section ref={sectionRef} id="testimonials" className="min-h-screen bg-[#121317] py-20 md:py-28 overflow-hidden flex flex-col justify-center">
      <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
        {/* Section header */}
        <div className={`text-center mb-16 transition-all duration-700 ease-out ${sectionVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-primary text-sm tracking-widest uppercase mb-4">
            {t("prefix")}
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            {t("title")}
          </h2>
        </div>
      </div>

      {/* Carousel */}
      <div
        className={`relative cursor-grab active:cursor-grabbing select-none transition-all duration-700 ease-out ${sectionVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        style={{ transitionDelay: "300ms" }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div className="overflow-x-clip">
          <div
            className={`flex items-center gap-6 ${isTransitioning && dragOffset === 0 ? "transition-transform duration-500 ease-out" : ""}`}
            style={{
              transform: `translateX(calc(50% - ${cardWidth / 2}px - ${index * (cardWidth + GAP)}px + ${dragOffset}px))`,
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {extendedItems.map((item, i) => {
              const isActive = i === index;
              return (
                <div
                  key={`${item.name}-${i}`}
                  className={`flex-shrink-0 w-[360px] md:w-[400px] rounded-2xl border p-8 flex flex-col justify-between ${
                    isTransitioning && dragOffset === 0 ? "transition-all duration-500" : ""
                  } ${
                    isActive
                      ? "scale-105 border-white/20 bg-[hsl(220,14%,13%)] opacity-100"
                      : "scale-95 border-white/5 bg-[hsl(220,14%,11%)] opacity-40"
                  }`}
                  onClick={() => {
                    if (hasDraggedRef.current) return;
                    goTo(i);
                  }}
                >
                  <div>
                    {/* Stars */}
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, j) => (
                        <svg
                          key={j}
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="text-primary"
                        >
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-white/80 text-base leading-relaxed">
                      「{item.quote}」
                    </p>
                  </div>

                  {/* Author */}
                  <div className="mt-8">
                    <p className="text-white font-medium text-sm">{item.name}</p>
                    <p className="text-white/40 text-xs mt-1">{item.location}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Navigation: arrows + dots */}
        <div className="flex justify-center items-center gap-4 mt-10">
          <button
            onClick={() => goTo(index - 1)}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-colors"
            aria-label="Previous"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Dots */}
          <div className="flex items-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i + CLONES)}
                className={`rounded-full transition-all duration-300 ${
                  i === realIndex
                    ? "w-6 h-2 bg-primary"
                    : "w-2 h-2 bg-white/20 hover:bg-white/40"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => goTo(index + 1)}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-colors"
            aria-label="Next"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

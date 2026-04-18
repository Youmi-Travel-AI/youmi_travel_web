"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface Phone {
  src: string;
  alt: string;
}

interface PhoneSliderProps {
  phones: Phone[];
  size?: "default" | "large";
}

const GAP = 16;
const SWIPE_THRESHOLD = 60;

export default function PhoneSlider({ phones, size = "default" }: PhoneSliderProps) {
  const [index, setIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isLg, setIsLg] = useState(false);

  const dragStateRef = useRef<{
    startX: number;
    startIndex: number;
    pointerId: number;
  } | null>(null);
  const dragDeltaRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsLg(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const cardWidth = isLg
    ? size === "large"
      ? 300
      : 260
    : size === "large"
      ? 280
      : 240;
  const stride = cardWidth + GAP;
  const canDrag = phones.length > 1;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canDrag) return;
    e.preventDefault();
    dragStateRef.current = {
      startX: e.clientX,
      startIndex: index,
      pointerId: e.pointerId,
    };
    dragDeltaRef.current = 0;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state) return;
    const delta = e.clientX - state.startX;
    dragDeltaRef.current = delta;
    setDragOffset(delta);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state) return;
    e.currentTarget.releasePointerCapture(state.pointerId);
    const delta = dragDeltaRef.current;
    dragStateRef.current = null;
    dragDeltaRef.current = 0;
    setDragOffset(0);
    setIsDragging(false);

    if (delta < -SWIPE_THRESHOLD && state.startIndex < phones.length - 1) {
      setIndex(state.startIndex + 1);
    } else if (delta > SWIPE_THRESHOLD && state.startIndex > 0) {
      setIndex(state.startIndex - 1);
    }
  };

  const phoneClasses =
    size === "large"
      ? "w-[280px] lg:w-[300px] h-[560px] lg:h-[600px]"
      : "w-[240px] lg:w-[260px] h-[480px] lg:h-[520px]";

  const viewportWidthClass =
    size === "large"
      ? "w-[280px] lg:w-[300px]"
      : "w-[240px] lg:w-[260px]";

  const showDots = phones.length > 1;

  return (
    <div className="flex flex-col items-center gap-4 shrink-0">
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        className={`relative overflow-x-clip ${viewportWidthClass} max-md:w-screen ${canDrag ? "cursor-grab active:cursor-grabbing" : ""} touch-pan-y select-none`}
      >
        <div
          className={`flex gap-4 ${isDragging ? "" : "transition-transform duration-300 ease-out"}`}
          style={{
            transform: `translateX(calc(50% - ${cardWidth / 2}px - ${index * stride}px + ${dragOffset}px))`,
          }}
        >
          {phones.map((phone) => (
            <div
              key={phone.src}
              className={`relative shrink-0 ${phoneClasses}`}
            >
              <Image
                src={phone.src}
                alt={phone.alt}
                fill
                draggable={false}
                className="object-contain drop-shadow-2xl pointer-events-none"
              />
            </div>
          ))}
        </div>
      </div>

      {showDots && (
        <div className="flex gap-2 mt-2">
          {phones.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                i === index ? "w-6 bg-white" : "w-2 bg-white/30"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

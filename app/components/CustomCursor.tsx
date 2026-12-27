"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const clickRipplesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");
    if (!mediaQuery.matches) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isHovered = false;
    let animationFrameId: number;

    const onPointerMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Direct zero-delay hardware 1:1 mouse tracking for core dot
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const onPointerDown = () => {
      if (dotRef.current) dotRef.current.classList.add("cursor-clicking");
      if (ringRef.current) ringRef.current.classList.add("ring-clicking");

      // Spawn golden energy click ripple
      if (clickRipplesRef.current) {
        const ripple = document.createElement("div");
        ripple.className = "cursor-click-ripple";
        ripple.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
        clickRipplesRef.current.appendChild(ripple);

        setTimeout(() => {
          ripple.remove();
        }, 500);
      }
    };

    const onPointerUp = () => {
      if (dotRef.current) dotRef.current.classList.remove("cursor-clicking");
      if (ringRef.current) ringRef.current.classList.remove("ring-clicking");
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const hoverTarget = target.closest(
        "a, button, input, textarea, select, [role='button'], .glass-card, .glass-card-hover, .interactive-hover"
      );
      const nowHovered = Boolean(hoverTarget);
      if (nowHovered !== isHovered) {
        isHovered = nowHovered;
        if (ringRef.current) {
          if (isHovered) {
            ringRef.current.classList.add("cursor-hovered");
          } else {
            ringRef.current.classList.remove("cursor-hovered");
          }
        }
        if (dotRef.current) {
          if (isHovered) {
            dotRef.current.classList.add("dot-hovered");
          } else {
            dotRef.current.classList.remove("dot-hovered");
          }
        }
      }
    };

    // Ultra-fast smooth LERP loop for ring
    const render = () => {
      ringX += (mouseX - ringX) * 0.38;
      ringY += (mouseY - ringY) * 0.38;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) ${
          isHovered ? "scale(1.6)" : "scale(1)"
        }`;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("mouseover", onMouseOver, { passive: true });

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("mouseover", onMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[999999] overflow-hidden">
      {/* Expanding Outer Ring */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 -ml-5 -mt-5 h-10 w-10 rounded-full border border-amber-400/50 bg-amber-400/[0.03] backdrop-blur-[0.5px] shadow-[0_0_15px_rgba(243,198,73,0.25)] transition-colors duration-200 pointer-events-none will-change-transform"
      />

      {/* Precision Yellow Center Dot (Zero Lag 1:1 Tracking) */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 -ml-1.5 -mt-1.5 h-3 w-3 rounded-full bg-amber-400 custom-cursor-dot-elem shadow-[0_0_10px_rgba(243,198,73,1),0_0_20px_rgba(245,158,11,0.7)] pointer-events-none will-change-transform"
      />

      {/* Container for Dynamic Click Energy Shockwaves */}
      <div ref={clickRipplesRef} className="fixed inset-0 pointer-events-none z-[1000002]" />
    </div>
  );
}


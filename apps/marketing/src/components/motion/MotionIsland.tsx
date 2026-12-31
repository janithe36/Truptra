"use client";

import * as React from "react";
import { LazyMotion, MotionConfig } from "motion/react";

const loadDomAnimation = () => import("motion/react").then((m) => m.domAnimation);
const loadDomMax = () => import("motion/react").then((m) => m.domMax);

/**
 * Scoped LazyMotion + MotionConfig leaf wrapper.
 * NEVER imported in root layout.tsx — only mounted inside small interactive islands.
 */
export function MotionIsland({
  children,
  mode = "animation",
}: {
  children: React.ReactNode;
  mode?: "animation" | "max";
}) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={mode === "max" ? loadDomMax : loadDomAnimation} strict>
        {children}
      </LazyMotion>
    </MotionConfig>
  );
}

/**
 * Below-fold scroll reveal using IntersectionObserver (once: true, amount: 0.15).
 * GPU compositor-only transform + opacity (320ms desktop, opacity-only 180ms mobile).
 * Immediately visible under prefers-reduced-motion.
 */
export function SectionReveal({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileMq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mobileMq.matches);

    if (reducedMq.matches) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: isMobile
          ? "none"
          : visible
            ? "translate3d(0, 0, 0)"
            : "translate3d(0, 14px, 0)",
        transition: isMobile
          ? "opacity 180ms cubic-bezier(0.22, 1, 0.36, 1)"
          : "opacity 320ms cubic-bezier(0.22, 1, 0.36, 1), transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={className}
    >
      {children}
    </div>
  );
}

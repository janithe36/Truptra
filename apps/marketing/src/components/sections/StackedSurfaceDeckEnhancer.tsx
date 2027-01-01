"use client";

import * as React from "react";

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

/**
 * Tiny client-only scroll enhancer for StackedSurfaceDeck (Server Component).
 * Defers scroll/resize depth-scale calculations until near-viewport via IntersectionObserver
 * to eliminate forced reflows and TBT overhead on initial page load.
 * No-ops completely on mobile (<768px) and prefers-reduced-motion: reduce.
 */
export function StackedSurfaceDeckEnhancer({
  rootId,
  count,
}: {
  rootId: string;
  count: number;
}) {
  React.useEffect(() => {
    const root = document.getElementById(rootId);
    if (!root) return;

    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopMq = window.matchMedia("(min-width: 768px)");

    if (reducedMq.matches || !desktopMq.matches) return;

    let activeCleanup: (() => void) | null = null;

    const startDeck = () => {
      if (activeCleanup) return;

      const wrappers = Array.from(root.querySelectorAll<HTMLElement>("[data-stack-wrapper]"));
      const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-stack-card]"));
      const veils = Array.from(root.querySelectorAll<HTMLElement>("[data-stack-veil]"));

      const clearStyles = () => {
        cards.forEach((el) => {
          el.style.transform = "";
        });
        veils.forEach((el) => {
          el.style.opacity = "0";
        });
      };

      let rafId = 0;
      const updateDeck = () => {
        if (reducedMq.matches || !desktopMq.matches) {
          clearStyles();
          return;
        }

        for (let i = 0; i < count; i++) {
          const card = cards[i];
          const veil = veils[i];
          if (!card) continue;

          let covered = 0;
          for (let j = i + 1; j < count; j++) {
            const nextWrapper = wrappers[j];
            if (!nextWrapper) continue;
            const nextRect = nextWrapper.getBoundingClientRect();
            const nextStickyTop = 86 + j * 14;
            const distance = nextRect.top - nextStickyTop;
            const slideSpan = Math.max(260, nextRect.height * 0.9);
            const progress = clamp01(1 - distance / slideSpan);
            if (progress > 0) covered += progress;
          }

          const depth = Math.min(covered, 3.2);
          const scale = 1 - depth * 0.028;
          const shiftY = -depth * 6;
          card.style.transform = `translate3d(0, ${shiftY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
          if (veil) {
            veil.style.opacity = `${Math.min(depth * 0.09, 0.24).toFixed(3)}`;
          }
        }
      };

      const onScroll = () => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(updateDeck);
      };

      updateDeck();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      reducedMq.addEventListener("change", onScroll);
      desktopMq.addEventListener("change", onScroll);

      activeCleanup = () => {
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        reducedMq.removeEventListener("change", onScroll);
        desktopMq.removeEventListener("change", onScroll);
        clearStyles();
      };
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startDeck();
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );

    observer.observe(root);

    return () => {
      observer.disconnect();
      activeCleanup?.();
    };
  }, [rootId, count]);

  return null;
}

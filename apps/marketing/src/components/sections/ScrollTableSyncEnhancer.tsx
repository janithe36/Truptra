"use client";

import * as React from "react";

interface BowlMeta {
  id: string;
  fromX: number;
  fromY: number;
  threshold: number;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeOutBack(x: number): number {
  const c1 = 1.35;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
}

/**
 * Tiny client-only scroll enhancer for ScrollTableSyncThali (Server Component).
 * Defers scroll/resize listener registration until near-viewport via IntersectionObserver
 * and mutates GPU compositor transform/opacity directly via refs — zero React re-renders.
 * No-ops completely on mobile (<1024px) and prefers-reduced-motion: reduce.
 */
export function ScrollTableSyncEnhancer({
  sectionId,
  bowls,
}: {
  sectionId: string;
  bowls: readonly BowlMeta[];
}) {
  React.useEffect(() => {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopMq = window.matchMedia("(min-width: 1024px)");

    // Fast path: mobile or reduced-motion keeps static SSR completed state with zero listeners.
    if (reducedMq.matches || !desktopMq.matches) return;

    let activeCleanup: (() => void) | null = null;

    const applyCompleted = () => {
      const heading = section.querySelector<HTMLElement>("[data-thali-heading]");
      const subtitle = section.querySelector<HTMLElement>("[data-thali-subtitle]");
      const progressBar = section.querySelector<HTMLElement>("[data-thali-progress]");
      const pocket = section.querySelector<HTMLElement>("[data-thali-pocket]");
      const pills = section.querySelectorAll<HTMLElement>("[data-thali-pill]");
      const bowlEls = section.querySelectorAll<HTMLElement>("[data-thali-bowl]");

      if (heading) {
        heading.innerHTML = 'Table 05 <span class="text-[#F5B841]">taiyaar hai.</span>';
      }
      if (subtitle) {
        subtitle.textContent =
          "One order, 7 synced surfaces — try all 8 modules interactively in the sandbox below.";
      }
      if (progressBar) {
        progressBar.setAttribute("aria-valuenow", "7");
        progressBar.setAttribute("aria-label", "7 of 7 OS steps revealed");
      }
      if (pocket) {
        pocket.style.opacity = "0";
        pocket.style.transform = "translate3d(-50%, 32px, 0)";
      }
      pills.forEach((pill) => {
        pill.classList.add("bg-[#F5B841]");
        pill.classList.remove("bg-white/25", "w-9");
      });
      bowlEls.forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "translate3d(-50%, -50%, 0) scale(1)";
      });
    };

    const startScrollLoop = () => {
      if (activeCleanup) return;

      const heading = section.querySelector<HTMLElement>("[data-thali-heading]");
      const subtitle = section.querySelector<HTMLElement>("[data-thali-subtitle]");
      const progressBar = section.querySelector<HTMLElement>("[data-thali-progress]");
      const pocket = section.querySelector<HTMLElement>("[data-thali-pocket]");
      const pills = Array.from(section.querySelectorAll<HTMLElement>("[data-thali-pill]"));
      const bowlMap = new Map<string, HTMLElement>();
      section.querySelectorAll<HTMLElement>("[data-thali-bowl]").forEach((el) => {
        const id = el.dataset.thaliBowl;
        if (id) bowlMap.set(id, el);
      });

      let rafId = 0;
      let lastHeadingMode: "idle" | "mid" | "done" = "done";
      let lastLanded = 7;

      const renderFrame = () => {
        if (reducedMq.matches || !desktopMq.matches) {
          applyCompleted();
          return;
        }
        const rect = section.getBoundingClientRect();
        const scrollable = Math.max(1, rect.height - window.innerHeight);
        const progress = clamp01(-rect.top / scrollable);

        let landedCount = 0;
        for (const b of bowls) {
          if (progress >= b.threshold) landedCount++;
        }
        const isComplete = progress >= 0.9;
        const pocketFade = clamp01(1 - progress / 0.2);

        if (pocket) {
          pocket.style.opacity = pocketFade > 0.01 ? pocketFade.toFixed(3) : "0";
          pocket.style.transform = `translate3d(-50%, ${((1 - pocketFade) * 32).toFixed(1)}px, 0)`;
        }

        for (const b of bowls) {
          const el = bowlMap.get(b.id);
          if (!el) continue;
          const local = clamp01((progress - (b.threshold - 0.11)) / 0.11);
          const eased = easeOutBack(local);
          const tx = (1 - local) * b.fromX;
          const ty = (1 - local) * b.fromY;
          const scale = 0.45 + 0.55 * eased;
          const opacity = clamp01(local * 1.35);
          el.style.opacity = opacity.toFixed(3);
          el.style.transform = `translate3d(calc(-50% + ${tx.toFixed(1)}px), calc(-50% + ${ty.toFixed(1)}px), 0) scale(${scale.toFixed(4)})`;
        }

        const nextMode: "idle" | "mid" | "done" = isComplete
          ? "done"
          : progress < 0.14
            ? "idle"
            : "mid";

        if (heading && nextMode !== lastHeadingMode) {
          lastHeadingMode = nextMode;
          if (nextMode === "done") {
            heading.innerHTML = 'Table 05 <span class="text-[#F5B841]">taiyaar hai.</span>';
          } else if (nextMode === "idle") {
            heading.textContent = "Scroll to serve Table 05.";
          } else {
            heading.innerHTML = 'Synced from <span class="text-[#F5B841]">kitchen to bill.</span>';
          }
        }

        if (subtitle && (landedCount !== lastLanded || nextMode === "done")) {
          subtitle.textContent = isComplete
            ? "One order, 7 synced surfaces — try all 8 modules interactively in the sandbox below."
            : `${landedCount} of 7 live OS steps fired — keep scrolling to watch Sample Table 05 sync.`;
        }

        if (landedCount !== lastLanded) {
          lastLanded = landedCount;
          if (progressBar) {
            progressBar.setAttribute("aria-valuenow", String(landedCount));
            progressBar.setAttribute("aria-label", `${landedCount} of 7 OS steps revealed`);
          }
          pills.forEach((pill, idx) => {
            const active = idx < landedCount;
            pill.classList.toggle("bg-[#F5B841]", active);
            pill.classList.toggle("bg-white/25", !active);
            pill.classList.toggle("w-9", idx === landedCount - 1 && !isComplete);
          });
        }
      };

      const onScroll = () => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(renderFrame);
      };

      renderFrame();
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
        applyCompleted();
      };
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startScrollLoop();
          observer.disconnect();
        }
      },
      { rootMargin: "250px 0px" },
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      activeCleanup?.();
    };
  }, [sectionId, bowls]);

  return null;
}

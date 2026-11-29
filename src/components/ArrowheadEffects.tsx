"use client";

import { useEffect, useRef } from "react";

const interactive = "a[href], button:not(:disabled), summary";
const text = "p, h1, h2, h3, time, pre, code";
const petalCount = 5;

function getPointerSurface(target: EventTarget | null) {
  if (!(target instanceof Element) || !target.closest(".portfolio")) return null;
  if (target.closest(interactive)) return "interactive";
  return target.closest(text) ? null : "surface";
}

export default function ArrowheadEffects() {
  const trackerRef = useRef<HTMLSpanElement>(null);
  const bloomRef = useRef<HTMLSpanElement>(null);
  const trailRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const tracker = trackerRef.current;
    const bloom = bloomRef.current;
    const trail = trailRef.current;
    if (!tracker || !bloom || !trail) return;

    const motion = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const petals = [...trail.querySelectorAll<HTMLElement>(".arrow-falling-petal")];
    const petalAnimations: Animation[] = [];
    let lastPetal: { x: number; y: number; time: number } | undefined;
    let nextPetal = 0;
    let frame = 0;
    let bloomAnimation: Animation | undefined;

    const clearTracker = () => {
      window.cancelAnimationFrame(frame);
      lastPetal = undefined;
      tracker.removeAttribute("data-hovering");
    };

    const dropPetal = (x: number, y: number, dx: number) => {
      const petal = petals[nextPetal];
      const turn = nextPetal % 2 === 0 ? 1 : -1;
      const drift = dx > 0 ? -1 : 1;
      petalAnimations[nextPetal]?.cancel();
      petal.style.left = `${x}px`;
      petal.style.top = `${y}px`;
      petalAnimations[nextPetal] = petal.animate(
        [
          { opacity: 0, transform: `translate(1px, 4px) rotate(${turn * 25}deg) scale(.55)` },
          { opacity: .87, transform: `translate(${drift * 7}px, 8px) rotate(${turn * 70}deg) scale(1)`, offset: .2 },
          { opacity: 0, transform: `translate(${drift * 27}px, 34px) rotate(${turn * 170}deg) scale(.56)` },
        ],
        { duration: 560, easing: "ease-out" },
      );
      nextPetal = (nextPetal + 1) % petals.length;
    };

    const move = (event: PointerEvent) => {
      if (!motion.matches || event.pointerType !== "mouse") return;
      const surface = getPointerSurface(event.target);
      if (!surface) {
        clearTracker();
        return;
      }

      const x = event.clientX;
      const y = event.clientY;
      const time = event.timeStamp;
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        tracker.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        tracker.toggleAttribute("data-hovering", surface === "interactive");
        if (!lastPetal) {
          lastPetal = { x, y, time };
          return;
        }

        const dx = x - lastPetal.x;
        const dy = y - lastPetal.y;
        if (time - lastPetal.time < 90 || Math.hypot(dx, dy) < 28) return;
        dropPetal(x, y, dx);
        lastPetal = { x, y, time };
      });
    };

    const leave = (event: PointerEvent) => {
      if (!event.relatedTarget) clearTracker();
    };

    const openBlossom = (event: PointerEvent) => {
      if (!motion.matches || event.pointerType !== "mouse" || event.button !== 0 || !getPointerSurface(event.target)) return;

      bloomAnimation?.cancel();
      bloom.style.left = `${event.clientX}px`;
      bloom.style.top = `${event.clientY}px`;
      bloomAnimation = bloom.animate(
        [
          { opacity: 0, transform: "translate(-50%, -50%) rotate(-30deg) scale(.14)", easing: "cubic-bezier(.18, .8, .38, 1)" },
          { opacity: .94, transform: "translate(-50%, -50%) rotate(9deg) scale(.96)", offset: .33 },
          { opacity: .68, transform: "translate(-50%, -56%) rotate(15deg) scale(1.02)", offset: .6 },
          { opacity: 0, transform: "translate(-50%, -68%) rotate(27deg) scale(1.13)" },
        ],
        { duration: 620 },
      );
    };

    const reset = () => {
      clearTracker();
      petalAnimations.forEach((animation) => animation.cancel());
      bloomAnimation?.cancel();
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerout", leave, { passive: true });
    window.addEventListener("pointerdown", openBlossom, { passive: true });
    window.addEventListener("blur", reset);
    motion.addEventListener("change", reset);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("pointerdown", openBlossom);
      window.removeEventListener("blur", reset);
      motion.removeEventListener("change", reset);
      reset();
    };
  }, []);

  return (
    <div className="arrow-effects" aria-hidden="true">
      <span ref={trackerRef} className="arrow-tracker">
        <span className="arrow-hover-petal" />
      </span>
      <span ref={trailRef}>
        {Array.from({ length: petalCount }, (_, index) => <span key={index} className="arrow-falling-petal" />)}
      </span>
      <span ref={bloomRef} className="arrow-blossom" />
    </div>
  );
}

"use client";

import { useEffect } from "react";

export default function PortfolioMotion() {
  useEffect(() => {
    const portfolio = document.querySelector<HTMLElement>(".portfolio");
    const hero = portfolio?.querySelector<HTMLElement>(".ink-hero");
    const stage = hero?.querySelector<HTMLElement>(".ink-stage");
    const header = portfolio?.querySelector<HTMLElement>(".portfolio-header");
    if (!portfolio || !hero || !stage || !header) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const revealItems = [...portfolio.querySelectorAll<HTMLElement>(".ink-reveal")];
    const illustratedSections = [...portfolio.querySelectorAll<HTMLElement>(".ink-section")];
    let observer: IntersectionObserver | undefined;
    let frame = 0;

    const updateScene = () => {
      frame = 0;
      const bounds = hero.getBoundingClientRect();
      const scrollDistance = Math.max(1, bounds.height - stage.offsetHeight);
      const progress = Math.min(1, Math.max(0, (header.offsetHeight - bounds.top) / scrollDistance));
      const viewport = window.innerHeight;
      const sectionOffsets = illustratedSections.map((section) => {
        const { top, height } = section.getBoundingClientRect();
        const progress = (viewport - top) / (viewport + height);
        return (Math.min(1, Math.max(0, progress)) - 0.5) * 12;
      });

      hero.style.setProperty("--scene-progress", progress.toFixed(3));
      illustratedSections.forEach((section, index) => {
        section.style.setProperty("--section-offset", `${sectionOffsets[index].toFixed(2)}%`);
      });
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScene);
    };

    const stop = () => {
      observer?.disconnect();
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      window.cancelAnimationFrame(frame);
      frame = 0;
      hero.style.removeProperty("--scene-progress");
      illustratedSections.forEach((section) => section.style.removeProperty("--section-offset"));
      portfolio.removeAttribute("data-motion");
    };

    const configure = () => {
      stop();
      if (motionPreference.matches) return;

      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-visible", "");
          observer?.unobserve(entry.target);
        }
      }, { threshold: 0.12 });

      for (const item of revealItems) {
        if (item.getBoundingClientRect().top < window.innerHeight) {
          item.dataset.visible = "";
        } else {
          observer.observe(item);
        }
      }

      portfolio.dataset.motion = "";
      updateScene();
      window.addEventListener("scroll", requestUpdate, { passive: true });
      window.addEventListener("resize", requestUpdate);
    };

    motionPreference.addEventListener("change", configure);
    configure();
    return () => {
      stop();
      motionPreference.removeEventListener("change", configure);
    };
  }, []);

  return null;
}

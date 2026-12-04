"use client";

import { useEffect } from "react";

/**
 * Home page sections marked [data-stack] stick as you scroll, and the next one
 * slides over them like a stack of cards. A card taller than the screen sticks
 * only once its bottom reaches the bottom of the screen, so nothing is hidden.
 * Sets --cover (0 → 1) on the card being covered; globals.css turns that into
 * a slight shrink and dim (off when the visitor prefers reduced motion).
 */
export default function StackEffect() {
  useEffect(() => {
    const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-stack]"));
    let tops: number[] = [];
    let frame = 0;

    const paint = () => {
      frame = 0;
      const vh = window.innerHeight;
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const travel = vh - tops[i + 1];
        const cover = Math.min(1, Math.max(0, (vh - next.getBoundingClientRect().top) / travel));
        card.style.setProperty("--cover", cover.toFixed(3));
      });
    };
    const layout = () => {
      const header = document.querySelector("header")?.offsetHeight ?? 0;
      tops = cards.map((card) => Math.min(header, window.innerHeight - card.offsetHeight));
      cards.forEach((card, i) => (card.style.top = `${tops[i]}px`));
      paint();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const resize = new ResizeObserver(layout);
    cards.forEach((card) => resize.observe(card));
    window.addEventListener("resize", layout);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      resize.disconnect();
      window.removeEventListener("resize", layout);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}

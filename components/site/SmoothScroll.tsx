"use client";

import { useEffect } from "react";

/* Mouse-wheel scrolling that eases to its target instead of stepping.
   Left alone: touch screens, reduced motion, pinch zoom, and anything that scrolls on its own
   (menus, sheets, dialogs, text boxes). Keyboard, scrollbar and in-page jumps stay native. */
const SPEED = 1; /* how far one wheel notch travels, relative to the browser's own */
const EASE = 8; /* higher is snappier; the glide takes roughly 3 / EASE seconds */

function scrollsByItself(el: Element | null) {
  for (; el && el !== document.documentElement; el = el.parentElement) {
    if (el.closest("[data-native-scroll]")) return true;
    const style = getComputedStyle(el);
    if (/(auto|scroll)/.test(style.overflowY) && el.scrollHeight > el.clientHeight + 1) return true;
  }
  return false;
}

export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const root = document.documentElement;
    let target = scrollY, current = scrollY, mine = scrollY, raf = 0, last = 0;
    const limit = () => Math.max(0, root.scrollHeight - innerHeight);

    const step = (time: number) => {
      const dt = last ? Math.min(0.05, (time - last) / 1000) : 0.016;
      last = time;
      current += (target - current) * (1 - Math.exp(-dt * EASE));
      if (Math.abs(target - current) < 0.4) current = target;
      mine = current;
      scrollTo({ top: current, behavior: "instant" });
      raf = current === target ? 0 : requestAnimationFrame(step);
      if (!raf) last = 0;
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(step); };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.defaultPrevented || e.deltaY === 0 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (document.querySelector(":popover-open, dialog[open]") || !(e.target instanceof Element) || scrollsByItself(e.target)) return;
      e.preventDefault();
      const px = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1;
      target = Math.max(0, Math.min(limit(), target + e.deltaY * px * SPEED));
      wake();
    };
    /* something else moved the page (keyboard, scrollbar, a link, another script): follow it */
    const onScroll = () => {
      if (Math.abs(scrollY - mine) < 2) return;
      cancelAnimationFrame(raf); raf = 0; last = 0;
      target = current = mine = scrollY;
    };

    addEventListener("wheel", onWheel, { passive: false });
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("wheel", onWheel);
      removeEventListener("scroll", onScroll);
    };
  }, []);
  return null;
}

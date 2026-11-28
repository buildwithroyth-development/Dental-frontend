/* Keeps the row nearest the middle of the screen active, and hands the hero over on scroll. */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { all, createCleanup, hasFinePointer, prefersReducedMotion } from "@/components/motion/dom";

export function startIndex(page: HTMLElement) {
  const cleanup = createCleanup();
  const reduce = prefersReducedMotion();
  const list = page.querySelector<HTMLElement>(".tr-list")!;
  const rows = all(".tr-row", list);
  const shots = all(".tr-shot", page);
  const number = page.querySelector<HTMLElement>(".tr-num b")!;
  const bar = page.querySelector<HTMLElement>(".tr-bar i")!;
  let current = 0, hover = -1, request = 0;

  const setActive = (i: number) => {
    if (i === current && list.classList.contains("has-active")) return;
    list.classList.add("has-active");
    rows.forEach((row, k) => row.classList.toggle("active", k === i));
    shots.forEach((shot, k) => {
      shot.classList.toggle("was", k === current && k !== i);
      shot.classList.toggle("on", k === i);
    });
    current = i;
    number.textContent = String(i + 1).padStart(2, "0");
    bar.style.transform = `scaleX(${((i + 1) / rows.length).toFixed(3)})`;
  };

  /* the row whose middle is nearest the middle of the screen */
  const pick = () => {
    request = 0;
    if (hover > -1) return;
    const middle = innerHeight / 2;
    let best = -1, distance = Infinity;
    rows.forEach((row, k) => {
      const r = row.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const d = Math.abs(r.top + r.height / 2 - middle);
      if (d < distance) {
        distance = d;
        best = k;
      }
    });
    if (best > -1) setActive(best);
  };
  const kick = () => {
    if (!request) request = requestAnimationFrame(pick);
  };
  cleanup.listen(window, "scroll", kick, { passive: true });
  cleanup.listen(window, "resize", kick);
  cleanup.add(() => {
    cancelAnimationFrame(request);
    request = 0;
  });

  /* hover and keyboard focus make a row active too */
  const fine = hasFinePointer();
  rows.forEach((row, k) => {
    if (fine) {
      cleanup.listen(row, "mouseenter", () => {
        hover = k;
        setActive(k);
      });
      cleanup.listen(row, "mouseleave", () => {
        hover = -1;
        kick();
      });
    }
    cleanup.listen(row.querySelector("a")!, "focus", () => setActive(k));
  });

  /* rows rise and draw their rules as they arrive */
  if (reduce) {
    rows.forEach((row) => row.classList.add("in"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          target.classList.add("in");
          observer.unobserve(target);
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    rows.forEach((row) => observer.observe(row));
    cleanup.add(() => observer.disconnect());
  }
  pick();

  /* the hero settles back and fades as the index rises over it */
  if (!reduce) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.clearScrollMemory();
    const media = gsap.matchMedia();
    media.add("all", () => {
      gsap.to(page.querySelector(".tr-hero-in"), {
        scale: 0.95, yPercent: -6, opacity: 0.2, ease: "none", transformOrigin: "50% 100%",
        scrollTrigger: { trigger: page.querySelector(".tr-hero"), start: "top top", end: "bottom top", scrub: true },
      });
    });
    cleanup.add(() => media.revert());
  }

  return cleanup.run;
}

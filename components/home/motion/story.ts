/* The scroll story: intro curtain, desktop cursor and the GSAP scenes.
   With reduced motion every section stays a normal, fully visible section. */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { all, createCleanup, prefersReducedMotion, type Cleanup } from "@/components/motion/dom";

const MARK =
  '<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="12" fill="#14264A"/><path d="M14 9c-3.3 0-5.5 2.5-5.5 6 0 3.3 1.4 5.2 1.9 9 .7 4.1 1.4 8.2 3.6 8.2 2 0 1.8-6.8 4.1-6.8h3.8c2.3 0 2.1 6.8 4.1 6.8 2.2 0 2.9-4.1 3.6-8.2.5-3.8 1.9-5.7 1.9-9 0-3.5-2.2-6-5.5-6-1.9 0-2.9 1.1-5.5 1.1S15.9 9 14 9z" fill="#FFFBF2"/><path d="M27.5 5.5l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9z" fill="#C9A45C"/></svg>';

export function startStory() {
  if (prefersReducedMotion()) return () => {};
  const cleanup = createCleanup();
  intro(cleanup);
  scenes(cleanup);
  return cleanup.run;
}

/* Intro curtain: first visit in a session only */
function intro(cleanup: Cleanup) {
  try {
    if (sessionStorage.getItem("bt-intro") === "1") return;
    sessionStorage.setItem("bt-intro", "1");
  } catch {
    /* storage unavailable: show the intro */
  }
  document.documentElement.classList.add("has-intro");
  const curtain = document.createElement("div");
  curtain.className = "curtain";
  curtain.setAttribute("aria-hidden", "true");
  curtain.innerHTML = MARK;
  document.body.appendChild(curtain);
  curtain.addEventListener("animationend", (e) => {
    if (e.animationName === "curtain-up") curtain.remove();
  });
  /* never stays, even if animations are off */
  const timer = setTimeout(() => curtain.remove(), 2500);
  cleanup.add(() => {
    /* under React's development double-mount the curtain is dropped right away, so allow it to play again */
    if (curtain.isConnected) {
      clearTimeout(timer);
      curtain.remove();
      try {
        sessionStorage.removeItem("bt-intro");
      } catch {}
    }
  });
}

function scenes(cleanup: Cleanup) {
  gsap.registerPlugin(ScrollTrigger);
  /* forget the scroll position remembered from another page, or the first refresh would jump to it */
  ScrollTrigger.clearScrollMemory();
  const media = gsap.matchMedia();

  media.add("all", () => {
    const undo: (() => void)[] = [];

    /* Pre-wedding: the card grows from inset to full width */
    const wedding = document.querySelector<HTMLElement>(".wed");
    if (wedding) {
      wedding.removeAttribute("data-reveal");
      wedding.classList.add("grow");
      gsap.fromTo(wedding, { scale: 0.9, borderRadius: 48 }, {
        scale: 1, borderRadius: 24, ease: "none",
        scrollTrigger: {
          trigger: wedding, start: "top bottom", end: "top 30%", scrub: 0.4, refreshPriority: 8,
          onEnter: () => wedding.classList.add("in"),
        },
      });
      undo.push(() => {
        wedding.classList.remove("grow");
        wedding.setAttribute("data-reveal", "");
      });
    }

    /* Gallery: each photograph settles out of a slight zoom inside its frame */
    all("#gallery .result .ph > img").forEach((img) => {
      gsap.fromTo(img, { scale: 1.22 }, {
        scale: 1, ease: "none",
        scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom 35%", scrub: true, refreshPriority: 5 },
      });
    });

    /* Closing section: opens out from an inset rounded panel to full width */
    const final = document.querySelector<HTMLElement>(".final");
    if (final) {
      final.classList.add("open");
      gsap.fromTo(final, { clipPath: "inset(0% 4% 0% 4% round 40px)" }, {
        clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none",
        scrollTrigger: { trigger: final, start: "top bottom", end: "top 20%", scrub: 0.4, refreshPriority: 4 },
      });
      undo.push(() => final.classList.remove("open"));
    }

    return () => undo.forEach((task) => task());
  });

  /* each trigger has a refreshPriority in page order, so the triggers are measured from the top down */
  const refresh = () => ScrollTrigger.refresh();
  refresh();
  cleanup.listen(window, "load", refresh);
  let active = true;
  document.fonts?.ready.then(() => active && refresh());
  cleanup.add(() => {
    active = false;
    media.revert();
  });
}

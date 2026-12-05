/* The scroll story: the opening's departure and the GSAP scenes.
   With reduced motion every section stays a normal, fully visible section. */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cinema } from "./cinema";
import { all, createCleanup, prefersReducedMotion, type Cleanup } from "@/components/motion/dom";

export function startStory() {
  if (prefersReducedMotion()) return () => {};
  const cleanup = createCleanup();
  cinema(cleanup);
  scenes(cleanup);
  return cleanup.run;
}

function scenes(cleanup: Cleanup) {
  gsap.registerPlugin(ScrollTrigger);
  /* forget the scroll position remembered from another page, or the first refresh would jump to it */
  ScrollTrigger.clearScrollMemory();
  const media = gsap.matchMedia();

  media.add("all", () => {
    const undo: (() => void)[] = [];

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

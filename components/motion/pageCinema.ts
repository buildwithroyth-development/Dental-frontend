/* The homepage's film language on every other page: gold sheets uncover the top photograph, cards are dealt in,
   photographs wipe open, a gold line cuts between sections and the page's name travels behind some of them.
   All added from here, so without script or with reduced motion the pages are simply complete. */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { all, createCleanup, prefersReducedMotion } from "./dom";

const HERO_PHOTOS = ".tp-hero .ph, .page-hero .hero-2 .ph, .dp-photo, .group-pic";
const DEALT = ".docs > li, .rel-grid .rc, .tech-card, article.cpanel, .quick .qc, .why4 > div";
const WIPED = ".results .result";

/** `word` is what travels behind the sections; leave it out on a page with scroll scenes of its own. */
export function startPageCinema(root: HTMLElement, word?: string) {
  if (prefersReducedMotion()) return () => {};
  const cleanup = createCleanup();

  all(HERO_PHOTOS, root).forEach((photo) => {
    const masked = photo.hasAttribute("data-mask");
    photo.removeAttribute("data-mask");
    photo.classList.add("film-hero");
    const sheet = document.createElement("i");
    sheet.className = "film-sheet";
    sheet.setAttribute("aria-hidden", "true");
    photo.appendChild(sheet);
    cleanup.add(() => {
      sheet.remove();
      photo.classList.remove("film-hero");
      if (masked) photo.setAttribute("data-mask", "");
    });
  });

  /* arrivals: each waits until it is on screen, plays once, and then leaves no trace behind */
  const arrive = (selector: string, kind: "film-deal" | "film-wipe") => {
    const items = all(selector, root);
    if (!items.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.filter((e) => e.isIntersecting).forEach((e, k) => {
          const el = e.target as HTMLElement;
          observer.unobserve(el);
          el.style.setProperty("--k", String(Math.min(k, 6)));
          el.classList.replace("film-wait", kind);
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    items.forEach((el) => {
      const revealed = el.getAttribute("data-reveal");
      el.removeAttribute("data-reveal");
      el.classList.add("film-wait");
      const done = (e: AnimationEvent) => {
        if (e.target === el && e.animationName.startsWith("film-")) el.classList.remove(kind);
      };
      el.addEventListener("animationend", done);
      observer.observe(el);
      cleanup.add(() => {
        el.removeEventListener("animationend", done);
        el.classList.remove("film-wait", kind);
        if (revealed !== null) el.setAttribute("data-reveal", revealed);
      });
    });
    cleanup.add(() => observer.disconnect());
  };
  arrive(DEALT, "film-deal");
  arrive(WIPED, "film-wipe");

  if (word) {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("all", () => {
      const added: Element[] = [];
      const marked: Element[] = [];
      all(":scope > section, :scope > div.wrap", root).slice(1).forEach((section, i) => {
        const rule = document.createElement("span");
        rule.className = "scene-rule";
        rule.setAttribute("aria-hidden", "true");
        section.classList.add("film-sec");
        section.prepend(rule);
        added.push(rule);
        marked.push(section);
        gsap.fromTo(rule, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "top 40%", scrub: 0.4 } });
        if (i % 2 || section.querySelector(".explorer")) return;
        const title = document.createElement("p");
        title.className = "scene-word";
        title.setAttribute("aria-hidden", "true");
        title.textContent = `${word} · ${word} · ${word}`;
        section.classList.add("scene");
        section.prepend(title);
        added.push(title);
        gsap.fromTo(title, { xPercent: i % 4 ? 4 : -34 }, { xPercent: i % 4 ? -34 : 4, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 0.5 } });
      });
      return () => {
        added.forEach((el) => el.remove());
        marked.forEach((el) => el.classList.remove("film-sec", "scene"));
      };
    });
    cleanup.add(() => media.revert());
  }

  return cleanup.run;
}

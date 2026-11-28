/* The About page's scroll story. Without it, or with reduced motion, every section is simply visible. */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { all, createCleanup, prefersReducedMotion, type Cleanup } from "@/components/motion/dom";

const TONES: Record<string, string> = { cream: "#FFFDFB", linen: "#F8F3EF" };

export function startAbout(page: HTMLElement) {
  const cleanup = createCleanup();
  const reduce = prefersReducedMotion();
  rows(page, cleanup, reduce);
  tone(page, cleanup);
  const count = galleryCount(page, cleanup);
  if (!reduce) scenes(page, cleanup, count);
  return cleanup.run;
}

/* Qualification and team rows draw their rules as they arrive */
function rows(page: HTMLElement, cleanup: Cleanup, reduce: boolean) {
  const items = all(".ab-quals li, .ab-people li", page);
  if (reduce) {
    items.forEach((el) => el.classList.add("in"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.classList.add("in");
        observer.unobserve(target);
      });
    },
    { rootMargin: "0px 0px -10% 0px" },
  );
  items.forEach((el) => observer.observe(el));
  cleanup.add(() => observer.disconnect());
}

/* Cream and linen alternate as each section takes the middle of the screen */
function tone(page: HTMLElement, cleanup: Cleanup) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (isIntersecting) page.style.setProperty("--tone", TONES[(target as HTMLElement).dataset.tone!] ?? TONES.cream);
      });
    },
    { rootMargin: "-45% 0px -45% 0px" },
  );
  all("[data-tone]", page).forEach((s) => observer.observe(s));
  cleanup.add(() => observer.disconnect());
}

/* The "01 / 10" counter, following the native swipe on phones */
function galleryCount(page: HTMLElement, cleanup: Cleanup) {
  const track = page.querySelector<HTMLElement>(".ab-track")!;
  const label = page.querySelector<HTMLElement>(".ab-count b")!;
  const set = (i: number) => {
    label.textContent = String(Math.max(1, Math.min(track.children.length, i))).padStart(2, "0");
  };
  cleanup.listen(track, "scroll", () => {
    const width = track.children[0].getBoundingClientRect().width + 16;
    set(Math.round(track.scrollLeft / width) + 1);
  }, { passive: true });
  return set;
}

function scenes(page: HTMLElement, cleanup: Cleanup, setCount: (i: number) => void) {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.clearScrollMemory();
  const one = <T extends Element = HTMLElement>(selector: string) => page.querySelector<T>(selector)!;
  const media = gsap.matchMedia();

  media.add("all", () => {
    /* the hero settles back and fades while the next section rises over it */
    gsap.to(one(".ab-hero-in"), {
      scale: 0.94, yPercent: -6, opacity: 0.2, ease: "none", transformOrigin: "50% 100%",
      scrollTrigger: { trigger: one(".ab-hero"), start: "top top", end: "bottom top", scrub: true, refreshPriority: 10 },
    });

    /* philosophy: each word goes from faint to full as the sentence passes */
    const statement = one(".ab-statement");
    const words = all(".sw", statement);
    gsap.set(words, { opacity: 0.14 });
    gsap.to(words, {
      opacity: 1, ease: "none", stagger: 0.1,
      scrollTrigger: { trigger: statement, start: "top 78%", end: "bottom 42%", scrub: 0.5, refreshPriority: 9 },
    });

    /* founder: the name rises line by line out of its mask */
    gsap.from(all(".ab-name .ln > span", page), {
      yPercent: 105, duration: 1.2, ease: "expo.out", stagger: 0.12,
      scrollTrigger: { trigger: one(".ab-name"), start: "top 82%", once: true, refreshPriority: 8 },
    });

    /* approach: the five words glide sideways as the section passes */
    const glide = one(".ab-glide-row");
    gsap.fromTo(glide, { x: 0 }, {
      x: () => -(glide.scrollWidth - innerWidth * 0.9), ease: "none",
      scrollTrigger: { trigger: one(".ab-glide"), start: "top bottom", end: "bottom top", scrub: 0.6, invalidateOnRefresh: true, refreshPriority: 7 },
    });
  });

  /* gallery: on wide screens the section holds while the photographs slide past */
  media.add("(min-width: 1024px) and (min-height: 640px)", () => {
    const section = one(".ab-gallery");
    const track = one(".ab-track");
    const bar = one(".ab-progress i");
    const items = Array.from(track.children);
    section.classList.add("is-pinned");
    const distance = () => Math.max(0, track.scrollWidth - innerWidth + 40);
    const reveal = () => {
      items.forEach((item, i) => {
        const left = item.getBoundingClientRect().left;
        if (left < innerWidth * 0.92) item.classList.add("on");
        if (left < innerWidth * 0.5) setCount(i + 1);
      });
    };
    gsap.to(track, {
      x: () => -distance(), ease: "none",
      scrollTrigger: {
        trigger: section, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.6,
        anticipatePin: 1, invalidateOnRefresh: true, refreshPriority: 6,
        onUpdate: (self) => {
          bar.style.transform = `scaleX(${self.progress.toFixed(3)})`;
          reveal();
        },
        onEnter: reveal,
        onRefresh: reveal,
      },
    });
    reveal();
    return () => {
      section.classList.remove("is-pinned");
      gsap.set(track, { clearProps: "transform" });
      items.forEach((item) => item.classList.add("on"));
    };
  });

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

/* The landing page as a film: giant titles travelling behind each scene, scenes that open like a frame,
   the wedding scene, the gold line of care, and a reel at the side that shows where you are.
   Everything is added from here, so without script or with reduced motion the page is simply complete. */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { all, type Cleanup } from "@/components/motion/dom";

/* in page order: section, the word travelling behind it, its name on the reel */
const SCENES: [string, string, string][] = [
  [".lp", "", "Opening"],
  ["#treatments", "Treatments", "Treatments"],
  ["#wedding", "", "Your wedding"],
  ["#doctors", "Doctors", "Doctors"],
  ["#safety", "Care", "Care"],
  ["#gallery", "Smiles", "Smiles"],
  ["#reviews", "Stories", "Reviews"],
  ["#locations", "Visit", "Clinics"],
  ["#final", "", "Book"],
];

export function cinema(cleanup: Cleanup) {
  const page = document.querySelector<HTMLElement>('main[data-page="home"]');
  if (!page) return;
  gsap.registerPlugin(ScrollTrigger);
  const media = gsap.matchMedia();
  /* refreshPriority falls down the page, so the page is measured from the top down */
  const order = (i: number) => 40 - i * 2;

  media.add("all", () => {
    const added: Element[] = [];
    const restore: (() => void)[] = [];
    const find = <T extends Element = HTMLElement>(s: string) => page.querySelector<T>(s);

    const reel = document.createElement("div");
    reel.className = "reel";
    reel.setAttribute("aria-hidden", "true");
    reel.innerHTML = SCENES.map(([, , name]) => `<span><b>${name}</b><i></i></span>`).join("");
    page.appendChild(reel);
    added.push(reel);
    const marks = Array.from(reel.children);

    SCENES.forEach(([selector, word], i) => {
      const scene = find(selector);
      if (!scene) return;
      ScrollTrigger.create({
        trigger: scene, start: "top 55%", end: "bottom 55%", refreshPriority: order(i) - 1,
        onToggle: (self) => marks[i].classList.toggle("on", self.isActive),
      });
      if (!word) return;
      scene.classList.add("scene");
      const title = document.createElement("p");
      title.className = "scene-word";
      title.setAttribute("aria-hidden", "true");
      title.textContent = `${word} · ${word} · ${word}`;
      const rule = document.createElement("span");
      rule.className = "scene-rule";
      rule.setAttribute("aria-hidden", "true");
      scene.prepend(title, rule);
      added.push(title, rule);
      restore.push(() => scene.classList.remove("scene"));
      gsap.fromTo(title, { xPercent: i % 2 ? 4 : -34 }, {
        xPercent: i % 2 ? -34 : 4, ease: "none",
        scrollTrigger: { trigger: scene, start: "top bottom", end: "bottom top", scrub: 0.5, refreshPriority: order(i) },
      });
      /* the cut between scenes: a gold line crosses and the new one widens to the full frame */
      const arrive = { trigger: scene, start: "top bottom", end: "top 35%", scrub: 0.4, refreshPriority: order(i) };
      gsap.fromTo(rule, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: arrive });
      gsap.fromTo(scene, { clipPath: "inset(0% 7% 0% 7% round 36px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: arrive });
    });

    /* results: each photograph is wiped open behind a travelling edge */
    all("#gallery .result", page).forEach((figure, i) => {
      figure.removeAttribute("data-reveal");
      restore.push(() => figure.setAttribute("data-reveal", "left"));
      gsap.fromTo(figure, { clipPath: "inset(0% 100% 0% 0%)" }, {
        clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, delay: i * 0.18, ease: "power4.inOut",
        scrollTrigger: { trigger: figure.parentElement, start: "top 78%", once: true, refreshPriority: order(5) },
      });
    });

    /* doctors are dealt in one after another; reviews swing in from the sides */
    const deal = (selector: string, from: (i: number) => gsap.TweenVars, priority: number) => {
      const cards = all(selector, page);
      if (!cards.length) return;
      cards.forEach((c) => c.removeAttribute("data-reveal"));
      restore.push(() => cards.forEach((c) => c.setAttribute("data-reveal", "")));
      cards.forEach((card, i) => gsap.fromTo(card, { autoAlpha: 0, ...from(i) }, {
        autoAlpha: 1, x: 0, y: 0, rotation: 0, rotationY: 0, duration: 1.1, delay: i * 0.09, ease: "expo.out",
        scrollTrigger: { trigger: cards[0].parentElement, start: "top 82%", once: true, refreshPriority: priority },
      }));
    };
    deal("#doctors .docs > li", () => ({ y: 120, rotationY: -55, transformPerspective: 900 }), order(3));
    deal("#reviews .rv", (i) => ({ x: (i - 1) * 160, y: 90, rotation: (i - 1) * 7 }), order(6));

    return () => {
      added.forEach((el) => el.remove());
      restore.forEach((task) => task());
    };
  });

  /* the wedding scene: it plays with the scroll as the section comes up, without holding the screen */
  const wedding = (wide: boolean) => () => {
    const scene = page.querySelector<HTMLElement>("#wedding");
    if (!scene) return;
    const q = (s: string) => all(s, scene);
    const items = q(".wd-side li");
    if (!wide) {
      const frame = scene.querySelector(".wd-frame");
      const once = { trigger: frame, start: "top 80%", once: true, refreshPriority: order(2) };
      gsap.fromTo(q(".wd-photo"), { clipPath: "inset(0% 48% 0% 48%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power3.inOut", scrollTrigger: once });
      gsap.fromTo(q(".wd-corners"), { scale: 1.25, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.8, delay: 0.3, ease: "expo.out", scrollTrigger: once });
      gsap.fromTo(items, { x: 24, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.4, stagger: 0.07, ease: "power3.out", scrollTrigger: { trigger: scene.querySelector(".wd-side ol"), start: "top 85%", once: true, refreshPriority: order(2) } });
      return;
    }
    const film = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: scene, start: "top 80%", end: "top 5%", scrub: 0.5, refreshPriority: order(2) } })
      .fromTo(q(".wd-photo"), { clipPath: "inset(0% 38% 0% 38%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 3, ease: "power1.inOut" }, 0)
      .fromTo(q(".wd-photo img"), { scale: 1.3 }, { scale: 1, duration: 5 }, 0)
      .fromTo(q(".wd-corners"), { scale: 1.35, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 2.4, ease: "power3.out" }, 0.8)
      .fromTo(q(".wd-copy > *"), { x: -70, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 1.4, stagger: 0.3, ease: "power2.out" }, 0.8)
      .fromTo(q(".wd-side > :not(ol)"), { x: 70, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 1.4, stagger: 0.3, ease: "power2.out" }, 1.2);
    items.forEach((item, i) => {
      const at = 1.6 + i * 0.65;
      film.fromTo(item, { x: 40, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.6, ease: "power3.out" }, at)
        .set(items, { className: "" }, at)
        .set(item, { className: "lit" }, at + 0.01);
    });
    return () => items.forEach((item) => item.classList.remove("lit"));
  };
  media.add("(min-width: 1024px) and (min-height: 600px)", wedding(true));
  media.add("(max-width: 1023px), (max-height: 599px)", wedding(false));

  /* the line of care: across on wide screens, downward on phones */
  const care = (across: boolean) => () => {
    const track = page.querySelector<HTMLElement>("#safety .cc-track");
    if (!track) return;
    const steps = all("li", track);
    steps.forEach((s) => s.classList.add("wait"));
    gsap.fromTo(track.querySelector(".cc-line i"), across ? { scaleX: 0 } : { scaleY: 0 }, {
      ...(across ? { scaleX: 1 } : { scaleY: 1 }), ease: "none",
      scrollTrigger: {
        trigger: track, start: "top 82%", end: across ? "top 35%" : "bottom 60%", scrub: 0.4, refreshPriority: order(4) - 1,
        onUpdate: (self) => steps.forEach((s, i) => s.classList.toggle("wait", self.progress < (i + 0.35) / steps.length)),
        onRefresh: (self) => steps.forEach((s, i) => s.classList.toggle("wait", self.progress < (i + 0.35) / steps.length)),
      },
    });
    return () => steps.forEach((s) => s.classList.remove("wait"));
  };
  media.add("(min-width: 900px)", care(true));
  media.add("(max-width: 899px)", care(false));

  cleanup.add(() => media.revert());
}

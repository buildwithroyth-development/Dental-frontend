/* The scroll story: intro curtain, desktop cursor and the GSAP scenes.
   With reduced motion every section stays a normal, fully visible section. */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { all, createCleanup, hasFinePointer, prefersReducedMotion, type Cleanup } from "@/components/motion/dom";

const MARK =
  '<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="12" fill="#572E54"/><path d="M14 9c-3.3 0-5.5 2.5-5.5 6 0 3.3 1.4 5.2 1.9 9 .7 4.1 1.4 8.2 3.6 8.2 2 0 1.8-6.8 4.1-6.8h3.8c2.3 0 2.1 6.8 4.1 6.8 2.2 0 2.9-4.1 3.6-8.2.5-3.8 1.9-5.7 1.9-9 0-3.5-2.2-6-5.5-6-1.9 0-2.9 1.1-5.5 1.1S15.9 9 14 9z" fill="#FFFDFB"/><path d="M27.5 5.5l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9z" fill="#CEB2BD"/></svg>';

export function startStory() {
  if (prefersReducedMotion()) return () => {};
  const cleanup = createCleanup();
  intro(cleanup);
  if (hasFinePointer()) cursor(cleanup);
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

/* Desktop cursor ring */
function cursor(cleanup: Cleanup) {
  const ring = document.createElement("div");
  ring.className = "cursor";
  ring.setAttribute("aria-hidden", "true");
  ring.innerHTML = "<i></i><b>View</b>";
  document.body.appendChild(ring);
  let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, request = 0;

  const loop = () => {
    request = 0;
    x += (tx - x) * 0.2; /* eased follow, so it trails like a spring */
    y += (ty - y) * 0.2;
    ring.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
    if (Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1) request = requestAnimationFrame(loop);
  };

  cleanup.listen<PointerEvent>(window, "pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    tx = e.clientX;
    ty = e.clientY;
    ring.classList.add("on");
    const target = e.target as Element;
    const view = target.closest?.(".t, .marquee a");
    const link = !view && target.closest?.("a, button, summary, [role=button]");
    ring.classList.toggle("view", !!view);
    ring.classList.toggle("link", !!link);
    if (!request) request = requestAnimationFrame(loop);
  }, { passive: true });
  cleanup.listen(document, "pointerleave", () => ring.classList.remove("on"));
  cleanup.listen(window, "pointerdown", () => ring.classList.add("down"));
  cleanup.listen(window, "pointerup", () => ring.classList.remove("down"));
  cleanup.add(() => {
    cancelAnimationFrame(request);
    ring.remove();
  });
}

function scenes(cleanup: Cleanup) {
  gsap.registerPlugin(ScrollTrigger);
  /* forget the scroll position remembered from another page, or the first refresh would jump to it */
  ScrollTrigger.clearScrollMemory();
  const media = gsap.matchMedia();

  /* Hero: one pinned screen, two beats. The photograph pushes in while a cream gradient rises behind
     the words; the headline gives way to the 30+ years and the first paragraph. */
  media.add("(min-width: 800px) and (min-height: 600px)", () => {
    const hero = document.querySelector<HTMLElement>(".hero.story");
    if (!hero) return;
    hero.classList.add("is-story");
    const stick = hero.querySelector<HTMLElement>(".hs-stick")!;
    const beats = all(".hs-beat", hero);
    const num = document.getElementById("hsN")!;
    const ticks = all(".hs-rail li", hero);
    const fill = hero.querySelector<HTMLElement>(".hs-rail .bar i")!;
    const picture = hero.querySelector<HTMLElement>(".hs-photo img")!;
    const wash = hero.querySelector(".hs-g-wash"), warm = hero.querySelector(".hs-g-warm");

    gsap.set(beats.slice(1), { autoAlpha: 0, y: 46, filter: "blur(10px)" });
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: hero, start: "top top", end: "+=200%", pin: stick, scrub: 0.6, anticipatePin: 1, refreshPriority: 11,
          onUpdate: (self) => {
            const p = self.progress * 2;
            const c = Math.max(0, Math.min(1, (p - 0.7) / 0.6));
            num.textContent = String(Math.round(30 * (1 - Math.pow(1 - c, 3))));
            const second = p >= 0.6;
            ticks[0].classList.toggle("on", !second);
            ticks[2].classList.toggle("on", second);
            fill.style.transform = `scaleY(${self.progress.toFixed(3)})`;
          },
        },
      })
      .to(picture, { scale: 1.05, duration: 2 }, 0)
      .to(wash, { opacity: 1, duration: 1.2 }, 0.3)
      .to(warm, { opacity: 0.6, duration: 2 }, 0)
      .to(beats[0], { autoAlpha: 0, y: -50, filter: "blur(10px)", duration: 0.35, ease: "power2.in" }, 0.5)
      .to(beats[1], { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.45, ease: "power2.out" }, 0.65);

    return () => {
      hero.classList.remove("is-story");
      num.textContent = "30";
      gsap.set([...beats, picture, wash, warm], { clearProps: "all" });
    };
  });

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

    /* Locations: each clinic photograph drifts inside its card */
    all("#locations .loc .ph > img").forEach((img) => {
      gsap.fromTo(img, { yPercent: -7, scale: 1.18 }, {
        yPercent: 7, ease: "none",
        scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true, refreshPriority: 3 },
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

  /* Wide screens: two pinned scenes */
  media.add("(min-width: 1024px) and (min-height: 640px)", () => {
    const undo: (() => void)[] = [];

    /* Treatments slide sideways while the section holds still */
    const section = document.getElementById("treatments");
    const track = section?.querySelector<HTMLElement>(".t-grid");
    if (section && track) {
      section.classList.add("hscroll");
      const bar = document.createElement("div");
      bar.className = "h-progress";
      bar.setAttribute("aria-hidden", "true");
      bar.innerHTML = "<i></i>";
      track.after(bar);
      const distance = () => Math.max(0, track.scrollWidth - track.parentElement!.clientWidth);
      const tween = gsap.to(track, {
        x: () => -distance(), ease: "none",
        scrollTrigger: {
          trigger: section, start: "top top", end: () => `+=${distance()}`, pin: true, scrub: 0.6, refreshPriority: 7,
          invalidateOnRefresh: true, anticipatePin: 1,
          onUpdate: (self) => {
            (bar.firstChild as HTMLElement).style.transform = `scaleX(${self.progress.toFixed(3)})`;
          },
        },
      });
      /* keyboard: tabbing to a card off to the side scrolls the page to where that card is in view */
      const onFocus = (e: FocusEvent) => {
        const card = (e.target as Element).closest<HTMLElement>(".t");
        const trigger = tween.scrollTrigger, d = distance();
        if (!card || !trigger || !d) return;
        const want = Math.max(0, Math.min(d, card.offsetLeft - 40));
        scrollTo({ top: trigger.start + (want / d) * (trigger.end - trigger.start), behavior: "instant" });
      };
      track.addEventListener("focusin", onFocus);
      undo.push(() => {
        section.classList.remove("hscroll");
        bar.remove();
        track.removeEventListener("focusin", onFocus);
        gsap.set(track, { clearProps: "transform" });
      });
    }

    /* Why choose us: the five cards slide up into a stack while the section holds still */
    const why = document.getElementById("why");
    const cards = why ? all(".wcard", why) : [];
    if (why && cards.length > 1) {
      why.classList.add("why-stack");
      cards.forEach((card) => card.classList.add("in"));
      const counter = document.createElement("span");
      counter.className = "why-count";
      counter.setAttribute("aria-hidden", "true");
      counter.innerHTML = `<b>01</b> / 0${cards.length}`;
      why.querySelector(".why-grid")!.appendChild(counter);
      gsap.set(cards.slice(1), { yPercent: 118 });
      const timeline = gsap.timeline({
        defaults: { ease: "power2.inOut", duration: 1 },
        scrollTrigger: {
          trigger: why, start: "top top", end: `+=${(cards.length - 1) * 55}%`, pin: true, scrub: 0.6, anticipatePin: 1, refreshPriority: 6,
          onUpdate: (self) => {
            const n = Math.min(cards.length, 1 + Math.round(self.progress * (cards.length - 1)));
            counter.firstChild!.textContent = `0${n}`;
          },
        },
      });
      cards.forEach((card, i) => {
        if (!i) return;
        timeline.to(card, { yPercent: 0 }, i - 1);
        for (let k = 0; k < i; k++) timeline.to(cards[k], { scale: 1 - (i - k) * 0.05, y: -(i - k) * 18 }, i - 1);
      });
      undo.push(() => {
        why.classList.remove("why-stack");
        counter.remove();
        gsap.set(cards, { clearProps: "transform" });
      });
    }

    return () => undo.forEach((task) => task());
  });

  /* each trigger has a refreshPriority in page order, so triggers below a pin are measured after it */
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

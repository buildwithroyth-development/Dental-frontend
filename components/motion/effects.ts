/* Reveals, parallax and pointer effects. Everything here is an enhancement:
   the sections are complete and readable without it. */
import { all, createCleanup, hasFinePointer, prefersReducedMotion, type Cleanup } from "./dom";

/** `root` is the page's own <main>: a page left behind can stay in the document, hidden. */
export function startEffects(root: HTMLElement) {
  const cleanup = createCleanup();
  const reduce = prefersReducedMotion();
  const fine = hasFinePointer();

  stagger(root);
  icons(root);
  reveals(root, cleanup, reduce);
  countUp(root, cleanup, reduce);
  shapes(root, cleanup, reduce, fine);
  if (!reduce) {
    layers(root, cleanup);
    arcs(root, cleanup);
  }
  if (fine) spotlight(root, cleanup);
  if (fine && !reduce) {
    magnetic(root, cleanup);
    tilt(cleanup);
  }

  return cleanup.run;
}

/* Per-item delays used by the stylesheet's staggered entrances */
function stagger(root: HTMLElement) {
  all(".wed .chip", root).forEach((chip, i) => chip.style.setProperty("--i", String(i)));
  all(".team-grid .dcard", root).forEach((card, i) => card.style.setProperty("--d", `${(i % 3) * 90}ms`));
}

/* Line icons draw themselves in */
function icons(root: HTMLElement) {
  all<SVGSVGElement>(".key-ic svg, .wcard .badge svg, .safety-line svg", root).forEach((svg) => {
    svg.classList.add("draw-ic");
    all("path, rect, circle, line, polyline, ellipse", svg).forEach((shape) => shape.setAttribute("pathLength", "1"));
  });
}

function reveals(root: HTMLElement, cleanup: Cleanup, reduce: boolean) {
  const items = all("[data-reveal]:not(.in)", root);
  const photos = all("[data-uncover]:not(.in)", root);
  if (reduce) {
    [...items, ...photos].forEach((el) => el.classList.add("in"));
    return;
  }

  const itemObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        const el = target as HTMLElement;
        /* non-uniform stagger for siblings revealed together */
        const siblings = Array.from(el.parentElement!.children).filter((c) => c.hasAttribute("data-reveal"));
        const i = siblings.indexOf(el);
        if (i > 0) el.style.setProperty("--d", `${Math.round(Math.min(i, 6) * 70 * (1 - i * 0.04))}ms`);
        el.classList.add("in");
        itemObserver.unobserve(el);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );

  /* photos start fully clipped, so they are triggered as soon as their box arrives */
  const photoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        target.classList.add("in");
        photoObserver.unobserve(target);
      });
    },
    { rootMargin: "0px 0px -10% 0px" },
  );

  items.forEach((el) => itemObserver.observe(el));
  photos.forEach((el) => photoObserver.observe(el));
  cleanup.add(() => {
    itemObserver.disconnect();
    photoObserver.disconnect();
  });
}

/* "30+" counts up once when it comes into view (the final value is already in the HTML) */
function countUp(root: HTMLElement, cleanup: Cleanup, reduce: boolean) {
  const el = root.querySelector<HTMLElement>("#yrs");
  if (!el || reduce) return;
  let frame = 0;
  el.textContent = "0";
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.max(0, Math.min(1, (now - start) / 1400));
        el.textContent = String(Math.round(30 * (1 - Math.pow(1 - p, 3))));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    },
    { threshold: 0.6 },
  );
  observer.observe(el);
  cleanup.add(() => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    el.textContent = "30";
  });
}

/* Background shapes drift with the scroll and toward the pointer */
function shapes(root: HTMLElement, cleanup: Cleanup, reduce: boolean, fine: boolean) {
  const scale = reduce ? 0.4 : 1;
  const items = all(".shp .sh", root).map((el, i) => ({
    el,
    section: el.closest("section")!,
    speed: [0.08, -0.1, 0.14, -0.06][i % 4] * scale,
    drift: [14, -18, 10][i % 3] * scale,
  }));
  let tx = 0, ty = 0, x = 0, y = 0, request = 0;

  const frame = () => {
    request = 0;
    x += (tx - x) * 0.07;
    y += (ty - y) * 0.07;
    const vh = innerHeight;
    items.forEach(({ el, section, speed, drift }) => {
      const r = section.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const offset = r.top + r.height / 2 - vh / 2;
      el.style.transform = `translate3d(${(x * drift).toFixed(1)}px,${(offset * speed + y * drift).toFixed(1)}px,0)`;
    });
    if (Math.abs(tx - x) > 0.002 || Math.abs(ty - y) > 0.002) kick();
  };
  const kick = () => {
    if (!request) request = requestAnimationFrame(frame);
  };

  cleanup.listen(window, "scroll", kick, { passive: true });
  cleanup.listen(window, "resize", kick);
  if (fine) {
    cleanup.listen<PointerEvent>(document, "pointermove", (e) => {
      tx = e.clientX / innerWidth - 0.5;
      ty = e.clientY / innerHeight - 0.5;
      kick();
    }, { passive: true });
  }
  cleanup.add(() => cancelAnimationFrame(request));
  kick();
}

/* Layered parallax: each [data-depth] layer is offset as its [data-layers] container passes the screen.
   Positive depths run ahead of the scroll, negative ones lag. Only `translate` is used, so it never
   fights a layer's own transform or clip-path entrance. */
function layers(root: HTMLElement, cleanup: Cleanup) {
  const groups = all("[data-layers]", root).map((el) => ({
    el,
    range: parseFloat(el.dataset.range ?? "") || 60,
    items: all("[data-depth]", el).map((layer) => {
      layer.style.willChange = "translate";
      return { layer, depth: parseFloat(layer.dataset.depth ?? "") || 0, y: 0 };
    }),
  }));
  if (!groups.length) return;
  let request = 0;

  const frame = () => {
    request = 0;
    let moving = false;
    const vh = innerHeight, k = innerWidth < 800 ? 0.5 : 1;
    groups.forEach(({ el, range, items }) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -300 || r.top > vh + 300) return;
      const offset = (r.top + r.height / 2 - vh / 2) / vh;
      items.forEach((item) => {
        const target = offset * item.depth * range * k;
        item.y += (target - item.y) * 0.09;
        if (Math.abs(target - item.y) > 0.05) moving = true;
        item.layer.style.translate = `0px ${item.y.toFixed(2)}px`;
      });
    });
    if (moving) kick();
  };
  const kick = () => {
    if (!request) request = requestAnimationFrame(frame);
  };

  cleanup.listen(window, "scroll", kick, { passive: true });
  cleanup.listen(window, "resize", kick);
  cleanup.add(() => cancelAnimationFrame(request));
  kick();
}

/* A soft light follows the pointer across cards */
function spotlight(root: HTMLElement, cleanup: Cleanup) {
  all(".t, .wcard, .key, .loc, .result", root).forEach((card) => {
    card.classList.add("spot");
    cleanup.listen<PointerEvent>(card, "pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

function magnetic(root: HTMLElement, cleanup: Cleanup) {
  all(".btn:not(.btn-sm)", root).forEach((button) => {
    button.classList.add("mag");
    cleanup.listen<PointerEvent>(button, "pointermove", (e) => {
      const r = button.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) / (r.width / 2);
      const y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
      button.style.setProperty("--tx", `${(x * 6).toFixed(1)}px`);
      button.style.setProperty("--ty", `${(y * 4).toFixed(1)}px`);
    });
    cleanup.listen(button, "pointerleave", () => {
      button.style.setProperty("--tx", "0px");
      button.style.setProperty("--ty", "0px");
    });
  });
}

function tilt(cleanup: Cleanup) {
  let current: HTMLElement | null = null;
  const reset = () => {
    if (!current) return;
    current.style.transform = "";
    current.removeAttribute("data-tilting");
    current = null;
  };
  cleanup.listen<PointerEvent>(document, "pointermove", (e) => {
    const el = (e.target as Element).closest?.<HTMLElement>(".t, .dcard, .key") ?? null;
    if (current !== el) reset();
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.setAttribute("data-tilting", "");
    current = el;
    el.style.transform = `perspective(900px) rotateY(${(px * 6).toFixed(2)}deg) rotateX(${(-py * 6).toFixed(2)}deg) translateY(-3px)`;
  }, { passive: true });
  cleanup.add(reset);
}

/* Smile arcs draw with the scroll position */
function arcs(root: HTMLElement, cleanup: Cleanup) {
  const paths = all<SVGPathElement>(".smile.draw path", root).map((path) => {
    const length = path.getTotalLength();
    path.style.strokeDasharray = String(length);
    return { path, length };
  });
  if (!paths.length) return;
  let request = 0;
  const frame = () => {
    request = 0;
    const vh = innerHeight;
    paths.forEach(({ path, length }) => {
      const top = path.ownerSVGElement!.getBoundingClientRect().top;
      const t = Math.min(1, Math.max(0, (vh * 0.95 - top) / (vh * 0.45)));
      path.style.strokeDashoffset = String(length * (1 - t));
    });
  };
  const kick = () => {
    if (!request) request = requestAnimationFrame(frame);
  };
  cleanup.listen(window, "scroll", kick, { passive: true });
  cleanup.listen(window, "resize", kick);
  cleanup.add(() => cancelAnimationFrame(request));
  frame();
}

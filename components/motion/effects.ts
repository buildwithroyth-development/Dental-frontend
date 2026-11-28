/* Reveals, parallax and pointer effects. Everything here is an enhancement:
   the sections are complete and readable without it. */
import { all, createCleanup, hasFinePointer, prefersReducedMotion, type Cleanup } from "./dom";

/** `root` is the page's own <main>: a page left behind can stay in the document, hidden. */
export function startEffects(root: HTMLElement) {
  const cleanup = createCleanup();
  const reduce = prefersReducedMotion();
  const fine = hasFinePointer();

  headlines(root, cleanup);
  ambience(root, cleanup);
  pageShapes(root, cleanup);
  stagger(root);
  icons(root);
  reveals(root, cleanup, reduce);
  countUp(root, cleanup, reduce);
  groupPhoto(root, cleanup, reduce, fine);
  shapes(root, cleanup, reduce, fine);
  if (!reduce) {
    layers(root, cleanup);
    arcs(root, cleanup);
    stepRails(root, cleanup);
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
  all<SVGSVGElement>(".key-ic svg, .wcard .badge svg, .safety-line svg, .tech-card .ico svg", root).forEach((svg) => {
    svg.classList.add("draw-ic");
    all("path, rect, circle, line, polyline, ellipse", svg).forEach((shape) => shape.setAttribute("pathLength", "1"));
  });
}

function reveals(root: HTMLElement, cleanup: Cleanup, reduce: boolean) {
  const items = all("[data-reveal]:not(.in)", root);
  const photos = all("[data-uncover]:not(.in), [data-mask]:not(.in)", root);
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

/* Figures such as "30+" count up once when they come into view (the final value is already in the HTML) */
function countUp(root: HTMLElement, cleanup: Cleanup, reduce: boolean) {
  if (reduce) return;
  all("#yrs, [data-count]", root).forEach((el) => {
    const final = el.textContent ?? "";
    const target = Number(el.dataset.count ?? final);
    let frame = 0;
    el.textContent = "0";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const began = performance.now();
        const tick = (now: number) => {
          const p = Math.max(0, Math.min(1, (now - began) / 1400));
          el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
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
      el.textContent = final;
    });
  });
}

/* Background shapes drift with the scroll and toward the pointer */
function shapes(root: HTMLElement, cleanup: Cleanup, reduce: boolean, fine: boolean) {
  const scale = reduce ? 0.4 : 1;
  const items = all(".shp .sh", root).map((el, i) => ({
    el,
    /* null for the page-wide layer, whose shapes are measured one by one */
    section: el.closest(".shp.pg") ? null : el.closest("section")!,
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
      let offset: number;
      if (section) {
        const r = section.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        offset = r.top + r.height / 2 - vh / 2;
      } else {
        const middle = el.parentElement!.getBoundingClientRect().top + el.offsetTop + el.offsetHeight / 2;
        if (middle < -300 || middle > vh + 300) return;
        offset = middle - vh / 2;
      }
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
  all(".t, .wcard, .key, .loc, .result, .tech-card", root).forEach((card) => {
    card.classList.add("spot");
    cleanup.listen<PointerEvent>(card, "pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

function magnetic(root: HTMLElement, cleanup: Cleanup) {
  /* the form's button is left alone: it can hydrate after this runs, and React would see the change */
  all(".btn:not(.btn-sm):not([type=submit])", root).forEach((button) => {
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

/* Page titles rise word by word */
function headlines(root: HTMLElement, cleanup: Cleanup) {
  let frame = requestAnimationFrame(() => {
    frame = requestAnimationFrame(() => all("h1.split", root).forEach((h) => h.classList.add("go")));
  });
  cleanup.add(() => cancelAnimationFrame(frame));
}

/* Slow colour glows behind inner-page heroes */
function ambience(root: HTMLElement, cleanup: Cleanup) {
  all(".page-hero, .tp-hero", root).forEach((hero) => {
    const glow = document.createElement("div");
    glow.className = "amb";
    glow.setAttribute("aria-hidden", "true");
    glow.innerHTML = "<i></i><i></i><i></i>";
    hero.prepend(glow);
    cleanup.add(() => glow.remove());
  });
}

/* Pages without hand-placed shapes get one layer of them behind the whole page */
function pageShapes(root: HTMLElement, cleanup: Cleanup) {
  if (root.querySelector(".shp")) return;
  const forms = ["dia", "sq", "band", "tri", "dia", "bowl", "sq", "band"];
  const tones = ["soft", "rose", "deep", "rose", ""];
  const drifts = ["", "b", "c"];
  const count = Math.max(3, Math.min(12, Math.round(root.scrollHeight / 640)));
  const layer = document.createElement("div");
  layer.className = "shp pg";
  layer.setAttribute("aria-hidden", "true");
  for (let i = 0; i < count; i++) {
    const form = forms[i % forms.length];
    const size = [15, 11, 24, 9, 13, 20, 10, 26][i % 8];
    let style = `top:${(((i + 0.35) / count) * 100).toFixed(1)}%;${i % 2 === 0 ? "left" : "right"}:${-3 - (i % 3) * 2.5}%;--t:${17 + ((i * 3) % 11)}s;--dl:-${(i * 5) % 13}s;`;
    if (form === "band") style += `width:clamp(180px,${size}vw,420px);height:clamp(26px,${(size / 6).toFixed(1)}vw,56px);`;
    else if (form === "bowl") style += `width:clamp(150px,${size * 0.8}vw,360px);height:clamp(60px,${(size * 0.35).toFixed(1)}vw,150px);`;
    else style += `width:clamp(70px,${size * 0.8}vw,300px);aspect-ratio:1;`;
    const shape = document.createElement("span");
    shape.className = `sh ${form} ${tones[i % tones.length]} ${drifts[i % 3]}`;
    shape.style.cssText = style;
    shape.appendChild(document.createElement("i"));
    layer.appendChild(shape);
  }
  root.prepend(layer);
  root.classList.add("has-shapes");
  cleanup.add(() => {
    layer.remove();
    root.classList.remove("has-shapes");
  });
}

/* The doctors' group photograph rises into place and drifts toward the pointer */
function groupPhoto(root: HTMLElement, cleanup: Cleanup, reduce: boolean, fine: boolean) {
  const stage = root.querySelector<HTMLElement>(".group-pic");
  const image = stage?.querySelector("img");
  if (!stage || !image) return;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      stage.classList.add("in");
      observer.disconnect();
    },
    { threshold: 0.2 },
  );
  observer.observe(stage);
  cleanup.add(() => observer.disconnect());
  if (!fine || reduce) return;
  cleanup.listen<PointerEvent>(stage, "pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    image.style.translate = `${(px * -22).toFixed(1)}px ${(py * -10).toFixed(1)}px`;
  });
  cleanup.listen(stage, "pointerleave", () => {
    image.style.translate = "0 0";
  });
}

/* The rail beside numbered steps fills with the scroll position */
function stepRails(root: HTMLElement, cleanup: Cleanup) {
  const lists = all("[data-steps]", root);
  if (!lists.length) return;
  let request = 0;
  const frame = () => {
    request = 0;
    lists.forEach((list) => {
      const r = list.getBoundingClientRect();
      if (!r.height) return;
      const t = Math.min(1, Math.max(0, (innerHeight * 0.7 - r.top) / r.height));
      list.querySelector<HTMLElement>(".rail")!.style.transform = `scaleY(${t.toFixed(3)})`;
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

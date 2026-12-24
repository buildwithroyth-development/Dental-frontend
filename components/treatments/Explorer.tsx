"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { images } from "@/lib/images";
import { clinics } from "@/lib/site";

export type ExplorerItem = { id: string; name: string; short: string; signs?: { heading: string; items: string[] } };
type Mouth = { show: (id: string) => void; dispose: () => void };

const pad = (n: number) => String(n).padStart(2, "0");
const wide = () => matchMedia("(min-width: 960px)").matches;

/* Choose a treatment (or, on the full version, scroll through them) and the 3D mouth shows it.
   The brief version lists names and links only. Without scripts everything it holds is visible. */
export function Explorer({ items, full }: { items: ExplorerItem[]; full: boolean }) {
  const [current, setCurrent] = useState(0);
  const [clinic, setClinic] = useState(clinics[0].id);
  const [live, setLive] = useState(false);
  const [model, setModel] = useState(false);
  const [ready, setReady] = useState(false);
  const uid = useId();
  const box = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const modelBox = useRef<HTMLDivElement>(null);
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const mouth = useRef<Mouth | null>(null);
  const chosen = useRef(0);
  /* while a chosen treatment is being brought into view, scrolling does not choose */
  const travelling = useRef<ReturnType<typeof setTimeout>>(undefined);

  /* where the reading line is: the treatment crossing it is the one the mouth shows */
  const readingLine = useCallback(() => {
    if (wide()) return innerHeight * 0.45;
    const m = modelBox.current;
    const under = m?.offsetHeight ? Math.max(m.getBoundingClientRect().bottom, 0) : 80;
    return under + (innerHeight - under) * 0.3;
  }, []);

  const choose = useCallback((i: number) => {
    setCurrent(i);
    /* after the list has taken its new shape */
    requestAnimationFrame(() => {
      const li = rows.current[i];
      if (!li) return;
      const rect = li.getBoundingClientRect();
      const clear = wide() ? 110 : readingLine() - 60;
      /* the one-screen list only moves when the chosen name is out of sight; a name you can see (or just clicked) never makes the page jump */
      if (!full && rect.bottom > 0 && rect.top < innerHeight) return;
      const by = full ? rect.top - readingLine() + 60 : rect.top - clear;
      if (Math.abs(by) < 4) return;
      clearTimeout(travelling.current);
      travelling.current = setTimeout(() => (travelling.current = undefined), 1400);
      scrollBy({ top: by, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    });
  }, [full, readingLine]);

  /* the model is built only when the treatments come near */
  useEffect(() => {
    const probe = document.createElement("canvas");
    const webgl = Boolean(probe.getContext("webgl") || probe.getContext("experimental-webgl"));
    const request = requestAnimationFrame(() => {
      setLive(true);
      setModel(webgl);
    });
    if (!webgl) return () => cancelAnimationFrame(request);
    let gone = false, idle = 0, idleTimer: ReturnType<typeof setTimeout> | undefined;
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        near.disconnect();
        /* wait for the browser to be idle, so the page paints and answers a touch before the model is built */
        const start = () => import("./model")
          .then(({ createMouth }) => {
            if (gone) return;
            mouth.current = createMouth({
              stage: stage.current!,
              names: Object.fromEntries(items.map((t) => [t.id, t.name])),
              onPick: (id) => {
                const i = items.findIndex((t) => t.id === id);
                if (i > -1) choose(i);
              },
            });
            mouth.current.show(items[chosen.current].id);
            setReady(true);
          })
          .catch(() => setModel(false));
        if ("requestIdleCallback" in window) idle = requestIdleCallback(start, { timeout: 1500 });
        else idleTimer = setTimeout(start, 300);
      },
      { rootMargin: "900px 0px" },
    );
    near.observe(box.current!);
    return () => {
      gone = true;
      cancelAnimationFrame(request);
      if (idle) cancelIdleCallback(idle);
      clearTimeout(idleTimer);
      near.disconnect();
      mouth.current?.dispose();
      mouth.current = null;
      setReady(false);
    };
  }, [items, choose]);

  useEffect(() => {
    chosen.current = current;
    mouth.current?.show(items[current].id);
  }, [current, items]);

  /* the block changes height as it comes alive, so pinned scenes further down are measured again */
  useEffect(() => {
    if (!live) return;
    const request = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(request);
  }, [live, model]);

  /* full version: scrolling chooses */
  useEffect(() => {
    if (!full) return;
    let request = 0;
    const pick = () => {
      request = 0;
      if (travelling.current) return;
      /* the page can be put away between the scroll and this frame */
      const frame = box.current?.getBoundingClientRect();
      if (!frame || frame.top > innerHeight || frame.bottom < 0) return;
      const at = readingLine();
      let found = 0;
      rows.current.forEach((li, i) => {
        if (li && li.getBoundingClientRect().top <= at) found = i;
      });
      setCurrent(found);
    };
    const onScroll = () => {
      if (!request) request = requestAnimationFrame(pick);
    };
    const arrive = () => {
      clearTimeout(travelling.current);
      travelling.current = undefined;
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("scrollend", arrive);
    addEventListener("wheel", arrive, { passive: true });
    addEventListener("touchstart", arrive, { passive: true });
    return () => {
      cancelAnimationFrame(request);
      arrive();
      removeEventListener("scroll", onScroll);
      removeEventListener("scrollend", arrive);
      removeEventListener("wheel", arrive);
      removeEventListener("touchstart", arrive);
    };
  }, [full, readingLine]);

  const classes = ["explorer", !full && "brief", live && "is-live", model && "has-model"].filter(Boolean).join(" ");

  const step = (d: number) => choose((current + d + items.length) % items.length);

  const list = (
      <ol className="picker">
        {items.map((t, i) => (
          <li className={live && i === current ? "is-sel" : undefined} ref={(el) => { rows.current[i] = el; }} key={t.id}>
            <h3>
              <button type="button" aria-expanded={live ? i === current : undefined} aria-controls={`${uid}${t.id}`} onClick={() => choose(i)}>
                {t.name}
              </button>
            </h3>
            <div className="detail" id={`${uid}${t.id}`}>
              {full && <p>{t.short}</p>}
              {t.signs && (
                <>
                  <h4>{t.signs.heading}</h4>
                  <ul className="signs">{t.signs.items.map((s) => <li key={s}>{s}</li>)}</ul>
                </>
              )}
              <p><Link className="link" href={`/treatments/${t.id}`}>Read about {t.name} →</Link></p>
            </div>
          </li>
        ))}
      </ol>
  );

  return (
    <div className={classes} ref={box}>
      {full ? list : (
        <div className="side">
          {/* with scripts: one treatment at a time. Without: the whole list. */}
          {!live && list}
          {live && (
            <div className="now">
              <p className="count"><strong>{pad(current + 1)}</strong> / {pad(items.length)}</p>
              <h3 aria-live="polite">{items[current].name}</h3>
              <p className="lede">{items[current].short}</p>
              <Link className="btn btn-sm btn-ghost" href={`/treatments/${items[current].id}`}>Read about it <span className="arrow" aria-hidden="true">→</span></Link>
              <div className="steps">
                <button type="button" aria-label="Previous treatment" onClick={() => step(-1)}>←</button>
                <button type="button" aria-label="Next treatment" onClick={() => step(1)}>→</button>
              </div>
            </div>
          )}
        </div>
      )}
      <div className="viewer">
        <div className="model" ref={modelBox}>
          <ol className="rail" aria-label="Jump to a treatment">
            {items.map((t, i) => (
              <li key={t.id}>
                <button type="button" aria-label={t.name} aria-current={i === current ? "step" : undefined} className={i <= current ? "done" : undefined} onClick={() => choose(i)}>
                  {pad(i + 1)}
                </button>
              </li>
            ))}
          </ol>
          {/* model.js adds the canvas to the stage */}
          <div className={ready ? "stage is-ready" : "stage"} ref={stage}>
            <span className="tip" aria-hidden="true" />
            <div className="shots" aria-hidden="true">
              {items.map((t, i) => (
                <Image className={i === current ? "on" : undefined} src={images[`treat-${t.id}`]} alt="" sizes="200px" loading={i === current ? "eager" : "lazy"} key={t.id} />
              ))}
            </div>
            <p className="hint">Drag to turn. Tap a tooth or the gums to explore.</p>
          </div>
        </div>
        <div className="pass">
          <p className="pass-what"><span>Your consultation</span><strong aria-live="polite">{items[current].name}</strong></p>
          <div className="pass-where" role="group" aria-label="Choose a clinic">
            {clinics.map((c) => (
              <button type="button" aria-pressed={clinic === c.id} onClick={() => setClinic(c.id)} key={c.id}>
                {c.id === "magrath" ? "Magrath Road" : c.name}
              </button>
            ))}
          </div>
          <Link className="btn btn-sand" href={`/contact?treatment=${items[current].id}&clinic=${clinic}`}>Book this consultation <span className="arrow" aria-hidden="true">→</span></Link>
          <p className="note">An illustration to help you explore, not a diagnosis. Your dentist will advise after an examination.</p>
        </div>
      </div>
    </div>
  );
}

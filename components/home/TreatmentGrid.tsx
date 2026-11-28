"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { treatments } from "@/lib/site";
import { Photo } from "@/components/shared/Photo";

type Filter = "all" | "everyday" | "restore" | "smile";

const category: Record<string, Filter> = {
  "general-dentistry": "everyday", "teeth-cleaning": "everyday", "gum-periodontal": "everyday", "pediatric-dentistry": "everyday",
  "root-canal": "restore", "dental-implants": "restore", "crowns-bridges": "restore", "tmj-facial-pain": "restore",
  "cosmetic-dentistry": "smile", orthodontics: "smile", "dentofacial-care": "smile",
};

const tabs: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "everyday", label: "Everyday care" },
  { id: "restore", label: "Restore" },
  { id: "smile", label: "Smile design" },
];

const count = (f: Filter) =>
  f === "all" ? treatments.length : treatments.filter((t) => category[t.id] === f).length;

const EASE = "cubic-bezier(0.23, 1, 0.32, 1)";

export function TreatmentGrid() {
  const [filter, setFilter] = useState<Filter>("all");
  const tabsRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  /* card positions measured just before a filter change, for the FLIP animation */
  const before = useRef<Map<Element, DOMRect> | null>(null);

  /* sliding tab indicator */
  useLayoutEffect(() => {
    const place = () => {
      const button = tabsRef.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
      const indicator = indicatorRef.current;
      if (!button || !indicator) return;
      indicator.style.width = `${button.offsetWidth}px`;
      indicator.style.transform = `translateX(${button.offsetLeft - 4}px)`;
    };
    place();
    document.fonts?.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [filter]);

  useLayoutEffect(() => {
    const first = before.current;
    const grid = gridRef.current;
    before.current = null;
    if (!first || !grid) return;
    const cards = Array.from(grid.children) as HTMLElement[];
    cards.forEach((c) => c.classList.add("in"));
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cards.forEach((card) => {
        if (card.hidden) return;
        const last = card.getBoundingClientRect();
        const was = first.get(card);
        if (!was) {
          card.animate([{ opacity: 0, transform: "scale(.96)" }, { opacity: 1, transform: "none" }], { duration: 280, easing: EASE });
          return;
        }
        const dx = was.left - last.left, dy = was.top - last.top;
        const sx = was.width / last.width, sy = was.height / last.height;
        if (dx || dy || sx !== 1 || sy !== 1) {
          card.animate(
            [
              { transformOrigin: "0 0", transform: `translate(${dx}px,${dy}px) scale(${sx},${sy})` },
              { transformOrigin: "0 0", transform: "none" },
            ],
            { duration: 320, easing: EASE },
          );
        }
      });
    }
    /* the section's height changed, so the sections below need re-measuring */
    ScrollTrigger.refresh();
  }, [filter]);

  const choose = (next: Filter) => {
    if (next === filter || !gridRef.current) return;
    const rects = new Map<Element, DOMRect>();
    (Array.from(gridRef.current.children) as HTMLElement[]).forEach((card) => {
      card.getAnimations().forEach((a) => a.cancel());
      if (!card.hidden) rects.set(card, card.getBoundingClientRect());
    });
    before.current = rects;
    setFilter(next);
  };

  return (
    <>
      <div className="tabs" role="group" aria-label="Filter treatments" ref={tabsRef}>
        <span className="tab-ind" aria-hidden="true" ref={indicatorRef} />
        {tabs.map((t) => (
          <button type="button" key={t.id} aria-pressed={filter === t.id} onClick={() => choose(t.id)}>
            {t.label} <small>{count(t.id)}</small>
          </button>
        ))}
      </div>
      <div className={filter === "all" ? "t-grid" : "t-grid filtered"} aria-live="polite" ref={gridRef}>
        {treatments.map((t) => (
          <Link
            className="t"
            href={`/treatments/${t.id}`}
            data-reveal=""
            key={t.id}
            hidden={filter !== "all" && category[t.id] !== filter}
          >
            <Photo name={`treat-${t.id}`} alt="" sizes="(max-width: 639px) 100vw, 50vw" />
            <div className="txt">
              <h3>{t.name}<span className="arr" aria-hidden="true">→</span></h3>
              <p>{t.short}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

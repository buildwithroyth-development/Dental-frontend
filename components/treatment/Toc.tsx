"use client";

import { useEffect, useRef } from "react";

/** "On this page" index: the section being read is highlighted and a marker slides to it. */
export function Toc({ entries }: { entries: { id: string; label: string }[] }) {
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = nav.current!.closest("main")!;
    const links = Array.from(nav.current!.querySelectorAll("a"));
    const mark = nav.current!.querySelector<HTMLElement>(".toc-mark")!;
    let current = "";
    const setActive = (id: string) => {
      if (id === current) return;
      current = id;
      links.forEach((a) => {
        const on = a.hash === `#${id}`;
        a.setAttribute("aria-current", String(on));
        if (!on) return;
        mark.style.height = `${a.offsetHeight}px`;
        mark.style.transform = `translateY(${a.parentElement!.offsetTop}px)`;
      });
    };
    const observer = new IntersectionObserver(
      (list) => list.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    const sections = Array.from(root.querySelectorAll(".tp-sec"));
    sections.forEach((s) => observer.observe(s));
    if (sections[0]) setActive(sections[0].id);
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="toc" aria-label="On this page" ref={nav}>
      <p>On this page</p>
      <ol>
        <span className="toc-mark" aria-hidden="true" />
        {entries.map((e) => <li key={e.id}><a href={`#${e.id}`}>{e.label}</a></li>)}
      </ol>
    </nav>
  );
}

"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Steps } from "@/components/shared/Steps";
import type { Technology } from "@/lib/content";

const icon = (children: ReactNode) => (
  <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
    {children}
  </svg>
);

const icons: Record<string, ReactNode> = {
  laser: icon(<><path d="M4 22L18 8" /><path d="M18 8l3-3M20 12h3M14 6V3" /><circle cx="18" cy="8" r="2" /></>),
  scan: icon(<path d="M4 8V5a1 1 0 0 1 1-1h3M18 4h3a1 1 0 0 1 1 1v3M22 18v3a1 1 0 0 1-1 1h-3M8 22H5a1 1 0 0 1-1-1v-3M4 13h18" />),
  scano: icon(<><rect x="7" y="3" width="12" height="20" rx="3" /><path d="M11 19h4" /><path d="M10 10c1.5 2 4.5 2 6 0" /></>),
  microscope: icon(<><path d="M10 3l4 2-4 8-4-2z" /><path d="M12 9a7 7 0 0 1 4 12M5 23h16M9 19h6" /></>),
};

type Props = {
  clinic: { id: string; word: string };
  technologies: (Technology & { key: string })[];
};

/** The clinic's technology cards, each opening a detail dialog. */
export function TechCards({ clinic, technologies }: Props) {
  const [open, setOpen] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const active = technologies.find((t) => t.key === open);

  useEffect(() => {
    const el = dialog.current!;
    if (open && !el.open) {
      el.showModal();
      body.current!.scrollTop = 0;
    }
    if (!open && el.open) el.close();
    /* never leave a modal open behind a page change */
    return () => el.close();
  }, [open]);

  return (
    <>
      <div className="tech-grid">
        {technologies.map((t, i) => (
          <button type="button" className="card tech-card" data-reveal="" aria-haspopup="dialog" onClick={() => setOpen(t.key)} key={t.key}>
            <span className="ico">{icons[t.key]}</span>
            <span className="num">Technology {i + 1}</span>
            <h3 style={{ margin: 0 }}>{t.name}</h3>
            {t.tag && <span className="tag">{t.tag}</span>}
            <p>{t.card}</p>
            <span className="go">Learn more <span aria-hidden="true">→</span></span>
          </button>
        ))}
      </div>

      <dialog
        className="sheet"
        aria-labelledby={`${clinic.id}-tech-title`}
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
      >
        <div className="sheet-inner" ref={body}>
          {active && (
            <>
              <button className="sheet-close" type="button" aria-label="Close" onClick={() => setOpen(null)}>×</button>
              <span className="eyebrow">{active.name}</span>
              <h2 id={`${clinic.id}-tech-title`}>{active.heading}</h2>
              {active.p.map((text) => <p className="muted" key={text}>{text.replace("{clinic}", clinic.word)}</p>)}
              {active.steps && (
                <>
                  <h3>{active.steps[0]}</h3>
                  <Steps items={active.steps[1]} shown />
                </>
              )}
              {active.lists?.map(([heading, items]) => (
                <div key={heading}>
                  <h3>{heading}</h3>
                  <ul className="checklist">{items.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              ))}
              {active.disclaimer && (
                <p className="disclaimer"><b>Important disclaimer:</b> {active.disclaimer}</p>
              )}
              <div style={{ marginTop: "2rem" }}>
                <Link className="btn" href={`/contact?clinic=${clinic.id}`}>Book a consultation <span className="arrow" aria-hidden="true">→</span></Link>
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { treatments } from "@/lib/site";

export function Marquee() {
  const [paused, setPaused] = useState(false);

  /* two identical rows make the loop seamless; the second is hidden from assistive tech */
  const row = (copy: boolean) => (
    <div className="marquee-row" aria-hidden={copy || undefined}>
      {treatments.map((t) => (
        <Link href={`/treatments/${t.id}`} tabIndex={copy ? -1 : undefined} key={t.id}>
          {t.name}
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path fill="currentColor" d="M10 0c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10C5.2 9.4 9.4 5.2 10 0z" />
          </svg>
        </Link>
      ))}
    </div>
  );

  return (
    <section className={paused ? "marquee paused" : "marquee"} aria-label="Our treatments">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
      <button
        className="marquee-pause"
        type="button"
        aria-label={paused ? "Play scrolling treatments" : "Pause scrolling treatments"}
        aria-pressed={paused}
        onClick={() => setPaused(!paused)}
      >
        <svg viewBox="0 0 14 14" aria-hidden="true">
          <path fill="currentColor" d={paused ? "M3 1.5l9 5.5-9 5.5z" : "M3 2h3v10H3zM8 2h3v10H8z"} />
        </svg>
      </button>
    </section>
  );
}
